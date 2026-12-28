# Week 03 – Employees, Skills, Availability and Leave Management

[Root README](../../../README.md) | [Master Implementation Plan](../README.md) | Prev: [Week 02](../week-02/README.md) | Next: [Week 04](../week-04/README.md)

## 1. Weekly Information & Objective
- **Week Number:** Week 03
- **Development Month:** Month 01 – Foundation and Workforce
- **Required Modules:** Employee Profiles (Manager-created accounts), Employee Skills & Qualifications by Service Category, Employee Availability Submission, Leave Requests and Manager Approval / Rejection
- **Saturday Review Date:** 16 January 2027 (originally 26 December 2026)
- **Estimated Effort:** 17 h remaining (UI 2 h · DB 4 h · Backend 7 h · Testing 4 h)
- **Development Status:** In Progress – screens built with mock data; backend not started (checked 23 December 2026)
- **Weekly Objective:** Give each verified organization a workforce. Managers register employees and record their skills. Employees declare when they are available and request leave. Managers approve or reject leave. This data is the input to conflict detection (Week 04) and automated allocation (Week 08).

## 2. Four-Day Development Plan

> **Key:** `[x]` done · 🟡 partly done · `[ ]` not started. A ticked screen is built with mock data; connecting it to the API is a Day 04 task.

### Day 01 – UI Development
- [ ] 🟡 `pages/manager/Employees.jsx`: table with search, skill filter and status, plus an Add/Edit Employee modal. Adding an employee creates the login account with a temporary password.
  - *Partly done:* `pages/org/EmployeesPage.jsx` has the table, search (including skills), status filter and Add form. **Left:** Edit form and temporary password.
- [ ] 🟡 `pages/manager/EmployeeDetail.jsx`: profile and a skills editor (category, proficiency 1–5, years of experience, qualification note).
  - *Partly done:* `pages/org/EmployeeDetailPage.jsx` shows the profile and skills. **Left:** the skills editor with proficiency, years and qualification.
- [ ] 🟡 `pages/manager/Leave.jsx`: pending leave queue with Approve / Reject (reason) and a calendar view of approved leave.
  - *Partly done:* `pages/org/LeavePage.jsx` has the queue, Approve/Reject and a warning about clashing jobs. **Left:** the rejection reason and the calendar view.
- [ ] 🟡 `pages/employee/Profile.jsx` (read-only profile and skills), `pages/employee/Availability.jsx` (weekly recurring availability grid Mon–Sun with start/end times), `pages/employee/LeaveRequests.jsx` (request form + history with status).
  - *Partly done:* `EmployeeLeavePage.jsx` covers weekly availability, the leave form and history. `ProfileSettingsPage.jsx` is the shared profile. **Left:** show the employee's skills, and make employment details read-only.

### Day 02 – Database Development
- [ ] 🟡 **employees**: `id, user_id (UNIQUE FK users), organization_id (FK), employee_code (UNIQUE per org), job_title, hourly_rate DECIMAL(10,2), employment_status (ACTIVE|INACTIVE), joined_on, timestamps`
  - *Partly done:* In the SQL schema. No Django model or migration yet. It has no `hourly_rate`, which the screens and employee payments use.
- [ ] 🟡 **employee_skills**: `id, employee_id (FK), category_id (FK service_categories), proficiency_level TINYINT (1–5), years_experience, qualification, UNIQUE(employee_id, category_id)`
  - *Partly done:* In the SQL schema. No Django model or migration yet. It uses three proficiency levels; this plan uses 1–5.
- [ ] 🟡 **employee_availability**: `id, employee_id (FK), day_of_week TINYINT (0–6), start_time, end_time, CHECK(end_time > start_time)`. Allow several slots per day as long as they don't overlap.
  - *Partly done:* In the SQL schema. No Django model or migration yet. It numbers days 1–7; this plan uses 0–6.
- [ ] 🟡 **leave_requests**: `id, employee_id (FK), leave_type (ANNUAL|SICK|CASUAL|OTHER), start_date, end_date, reason, status (PENDING|APPROVED|REJECTED|CANCELLED), decided_by (FK users, null), decided_at, decision_note, timestamps, CHECK(end_date >= start_date)`
  - *Partly done:* In the SQL schema. No Django model or migration yet. The names differ (`reviewed_by`, `medical`). The date check is included.
- [ ] 🟡 Add a composite index `(employee_id, start_date, end_date)` on leave_requests for overlap queries.
  - *Partly done:* Already in the SQL schema as `ix_leave_employee_dates`. Carry it into the Django model.
- [ ] Extend `seed_demo`: 8–10 employees per approved organization with mixed skills, availability and some approved/pending leave.

### Day 03 – Backend Development
- [ ] `apps/workforce/views.py` (all Manager querysets are scoped to `request.user.organization`):
  - Manager: employee CRUD (`POST /workforce/employees/` creates the User with role=EMPLOYEE and the Employee in one transaction), skill CRUD, `GET /workforce/leave/?status=PENDING`, `POST /workforce/leave/{id}/approve|reject/`
  - Employee: `GET /workforce/me/`, availability CRUD on own rows only, `POST/GET /workforce/me/leave/`, `POST /workforce/me/leave/{id}/cancel/` (only while PENDING)
- [ ] Validation in serializers plus model `clean()`:
  - A leave request may not overlap the same employee's PENDING or APPROVED leave.
  - Availability slots for the same day may not overlap.
  - Leave start date may not be in the past (except SICK, which allows up to 3 days back).
- [ ] Approving leave uses `select_for_update()` and must find status PENDING, which prevents double decisions.

### Day 04 – Integration and Testing
- [ ] Wire all screens and show the leave outcome on the Employee dashboard.
- [ ] Write `apps/workforce/tests/test_employees.py`, `test_leave.py` and `test_availability.py`.
- [ ] Test: Manager of Org A approving leave of an Org B employee, an Employee editing another employee's availability, and overlapping leave.
- [ ] Update the ER diagram and this README.

## 3. Suggested File Names & Complete Paths
```
backend/apps/workforce/(models.py, serializers.py, views.py, urls.py, tests/)
frontend/src/pages/manager/(Employees.jsx, EmployeeDetail.jsx, Leave.jsx)
frontend/src/pages/employee/(Profile.jsx, Availability.jsx, LeaveRequests.jsx)
frontend/src/api/workforce.js
```

## 4. File-to-File Execution Flow (Employee Requests Leave → Manager Approves)
```
employee/LeaveRequests.jsx -> api/workforce.js (POST /workforce/me/leave/ + CSRF)
  -> LeaveRequestSerializer.validate(): date order, past-date rule, overlap with PENDING/APPROVED leave
  -> MySQL leave_requests (PENDING)
manager/Leave.jsx -> POST /workforce/leave/{id}/approve/
  -> IsVerifiedOrganizationManager + org-scoped lookup -> atomic + select_for_update -> APPROVED, decided_by/at
  -> JSON -> both pages refresh status badges
```

## 5. Business Rules
- **Organization isolation:** a Manager sees and acts only on employees of their own organization.
- **Employees act only on their own records.** They cannot change skills or approve anything.
- **No overlapping leave** for the same employee. A decision can be made only once.
- **Approved leave and declared availability are authoritative inputs** for Weeks 04 and 08.

## 6. Testing Requirements
| Test ID | Scenario | Expected Outcome | Actual Result |
|---|---|---|---|
| W3-T01 | Manager adds employee with 2 skills | User(EMPLOYEE) + Employee + 2 skills created atomically | |
| W3-T02 | Employee submits overlapping leave | 422 validation error | |
| W3-T03 | Manager approves then re-approves same leave | First succeeds; second 409/422 | |
| W3-T04 | Manager (Org A) approves Org B employee leave | 404/403 | |
| W3-T05 | Employee edits another employee's availability | 404/403 | |
| W3-T06 | Duplicate skill category for same employee | Rejected by UNIQUE constraint without raw SQL error | |

## 7. Saturday – Mentor Review Demonstration (16 January 2027)
1. As Manager, add an employee with skills and log in as that employee.
2. As Employee, submit weekly availability and a leave request. Show an overlapping request being rejected.
3. As Manager, approve one leave and reject another with a note. As Employee, show both outcomes.
4. Show the scoped 403/404 for cross-organization access.
5. Run `python manage.py test apps.workforce`.

## 8. Actual Progress & Mentor Feedback
- **Completed Tasks:** None fully complete. 9 of 17 tasks are partly done. See the notes in section 2.
- **Incomplete Tasks:** Everything not ticked in section 2, including all backend, API connection and test tasks
- **Actual Files Created:** Listed beside each task in section 2 (paths are inside `frontend/src/`)
- **Migrations:** None
- **Commit References:** `7bb7f64` and `1b6e1ff` (17 Dec 2026), branch `design-ui`
- **Test Results:** No project tests exist yet. On 23 Dec 2026 the frontend build and lint passed (after `npm install`), and the SQL schema loaded cleanly in a MariaDB test database with 21 tables. It has not been tested on MySQL 8.
- **Screenshots / Evidence:** (To be added)
- **Actual Hours Spent:** (To be recorded by the student)
- **Blockers:** (None)

**Mentor Feedback (16 January 2027):** (To be completed after Saturday review)

**Next Week's Actions:** Proceed to Week 04 – Manual Shifts, Conflict Detection and Attendance.
