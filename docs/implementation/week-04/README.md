# Week 04 – Manual Shift Scheduling, Conflict Detection and Attendance

[Root README](../../../README.md) | [Master Implementation Plan](../README.md) | Prev: [Week 03](../week-03/README.md) | Next: [Week 05](../week-05/README.md)

## 1. Weekly Information & Objective
- **Week Number:** Week 04
- **Development Month:** Month 01 – Foundation and Workforce
- **Required Modules:** Manual Shift Creation, Scheduling-Conflict Detection (leave / overlapping shift / outside availability), Employee Schedule View, Attendance Recording (clock-in / clock-out) and Working Hours
- **Saturday Review Date:** 23 January 2027 (originally 02 January 2027)
- **Estimated Effort:** 19 h remaining (UI 3 h · DB 3 h · Backend 8 h · Testing 5 h)
- **Development Status:** In Progress – screens built with mock data; backend not started (checked 23 December 2026)
- **Weekly Objective:** Build the shared conflict-checking module `business_rules/availability.py`, which is the foundation of Business Logic 1. Use it to let Managers create manual shifts safely and to let Employees record attendance against their shifts.

## 2. Four-Day Development Plan

> **Key:** `[x]` done · 🟡 partly done · `[ ]` not started. A ticked screen is built with mock data; connecting it to the API is a Day 04 task.

### Day 01 – UI Development
- [ ] 🟡 `components/CalendarGrid.jsx`: a weekly grid (employees × days) that shows shifts, approved leave (grey) and unavailable time (hatched).
  - *Partly done:* `features/employees/components/WeekSchedule.jsx` shows shifts, days off and leave. **Left:** unavailable time (hatched).
- [ ] 🟡 `pages/manager/Shifts.jsx`: week navigator, Add/Edit Shift modal (employee, date, start, end, note), and inline **conflict warnings** returned by the API ("On approved leave", "Overlaps shift 09:00–13:00", "Outside declared availability").
  - *Partly done:* `pages/org/SchedulePage.jsx` changes a preset shift by clicking a cell and warns about understaffed days. **Left:** working week buttons, custom times, notes, and the leave, overlap and availability warnings.
- [ ] 🟡 `pages/manager/Attendance.jsx`: daily and weekly attendance table (scheduled vs actual hours, late or missing flags).
  - *Partly done:* `pages/org/AttendancePage.jsx` has the daily table, late/absent counts and weekly hours. **Left:** scheduled vs actual hours.
- [x] `pages/employee/MySchedule.jsx`: own upcoming shifts. `pages/employee/Attendance.jsx`: Clock In / Clock Out buttons and own history.
  - *Done:* `EmployeeSchedulePage.jsx` shows shifts and attendance history. Check-in/out is on `EmployeeDashboardPage.jsx`. All on mock data.

### Day 02 – Database Development
- [ ] 🟡 **shifts**: `id, employee_id (FK), organization_id (FK), shift_date, start_time, end_time, source (MANUAL|AUTO), status (SCHEDULED|COMPLETED|CANCELLED), booking_id (nullable FK, added Week 07/08), created_by (FK users), notes, timestamps, CHECK(end_time > start_time)`, plus an index on `(employee_id, shift_date)`
  - *Partly done:* In the SQL schema. No Django model or migration yet. It lacks `organization_id`, `booking_id` and `notes`.
- [ ] 🟡 **attendance_records**: `id, employee_id (FK), shift_id (nullable FK), work_date, clock_in_at DATETIME, clock_out_at DATETIME (null until clock-out), worked_minutes INT UNSIGNED (computed), status (PRESENT|LATE|ABSENT|PARTIAL), recorded_by (FK users), notes, timestamps`, plus `UNIQUE(employee_id, shift_id)`
  - *Partly done:* In the SQL schema. No Django model or migration yet. It allows one record per employee per **day**; this plan needs one per **shift**. It also lacks `recorded_by` and `notes`.
- [ ] Seed one week of manual shifts and attendance for the demo organizations, including one deliberate conflict scenario to demonstrate.

### Day 03 – Backend Development
- [ ] **`business_rules/availability.py`** (pure functions + ORM queries, no request objects):
  - `find_conflicts(employee, start_dt, end_dt, exclude_shift_id=None) -> list[Conflict]` checks:
    1. APPROVED leave covering the date
    2. Overlapping SCHEDULED shift (`start < other_end AND end > other_start`)
    3. Overlapping active job assignment (stub returns [] until Week 08)
    4. No declared availability slot that fully covers the period
  - `is_available(employee, start_dt, end_dt) -> bool`
- [ ] `apps/workforce/views.py` shifts:
  - `POST /workforce/shifts/` runs `find_conflicts()` inside `transaction.atomic()` with `select_for_update()` on the employee row (to serialize concurrent creation). If there are conflicts, it returns **409** with a conflict list. The Manager can resend with `override_availability=true` for availability-only warnings, but **leave and overlap conflicts are never overridable**.
  - `GET /workforce/shifts/?week=2027-W03`, `GET /workforce/shifts/conflicts/?week=` (conflict report).
- [ ] Attendance:
  - `POST /workforce/me/attendance/clock-in/` (once per shift; the server sets the timestamp, never the client), `POST …/clock-out/` (computes `worked_minutes`; LATE if more than 10 min after shift start).
  - Manager: `GET /workforce/attendance/?date=`, plus manual corrections with a note.

### Day 04 – Integration and Testing
- [ ] **Unit tests** `tests/unit/test_availability.py`, written table-driven: on leave, exact boundary touch (10–12 and 12–14 is NOT a conflict), partial overlap, fully inside, and outside availability.
- [ ] API tests for the 409 conflict response, double clock-in and clock-out before clock-in.
- [ ] Wire the calendar so that conflicts render visually.
- [ ] Update the ER diagram, the state notes and this README. **Month 01 retrospective:** record actual vs estimated hours.

## 3. Suggested File Names & Complete Paths
```
backend/business_rules/(__init__.py, availability.py)
backend/apps/workforce/(models.py: Shift, AttendanceRecord; views_shifts.py; views_attendance.py)
backend/tests/unit/test_availability.py
frontend/src/components/CalendarGrid.jsx
frontend/src/pages/manager/(Shifts.jsx, Attendance.jsx)
frontend/src/pages/employee/(MySchedule.jsx, Attendance.jsx)
```

## 4. File-to-File Execution Flow (Manager Creates a Shift)
```
manager/Shifts.jsx -> api/workforce.js createShift() (POST + CSRF)
  -> apps/workforce/views_shifts.py (IsVerifiedOrganizationManager, employee scoped to org)
  -> transaction.atomic() + select_for_update(employee)
  -> business_rules/availability.find_conflicts()
       -> leave_requests (APPROVED) / shifts (SCHEDULED) / employee_availability
  -> conflicts? 409 { conflicts: [...] } : INSERT shifts -> 201
  -> CalendarGrid re-renders with new shift or red conflict banner
```

## 5. Business Rules
- **Hard conflicts are never overridable:** a shift cannot be placed on approved leave or overlap another shift.
- **Soft conflicts can be overridden by the Manager, with a recorded reason:** this covers a shift outside declared availability.
- **Attendance timestamps are server-generated.** Working hours are computed, never typed.
- **All conflict logic lives in one module** and is reused by automated allocation and scheduling in Week 08.

## 6. Testing Requirements
| Test ID | Scenario | Expected Outcome | Actual Result |
|---|---|---|---|
| W4-T01 | Shift on employee's approved leave date | 409 with "on approved leave"; no row saved | |
| W4-T02 | Shift 10:00–12:00 and another 11:00–13:00 | Second blocked (overlap) | |
| W4-T03 | Shift 10:00–12:00 and another 12:00–14:00 | Both allowed (boundary touch) | |
| W4-T04 | Shift outside availability, with override | Saved with override note | |
| W4-T05 | Employee clock-in twice for same shift | Second rejected | |
| W4-T06 | Clock-in 25 min late then clock-out | status LATE; worked_minutes computed correctly | |

## 7. Saturday – Mentor Review Demonstration (23 January 2027)
1. Show the weekly calendar with seeded shifts and leave.
2. Try a shift on a leave day and an overlapping shift, and show the 409 conflict messages.
3. Create a valid shift, log in as that Employee, and clock in and out. Show worked minutes as the Manager.
4. Run `pytest tests/unit/test_availability.py apps/workforce`.
5. Review Month 01 hours against the estimate.

## 8. Actual Progress & Mentor Feedback
- **Completed Tasks:** 1 of 14 tasks, all screens on mock data. Another 5 are partly done. See the notes in section 2.
- **Incomplete Tasks:** Everything not ticked in section 2, including all backend, API connection and test tasks
- **Actual Files Created:** Listed beside each task in section 2 (paths are inside `frontend/src/`)
- **Migrations:** None
- **Commit References:** `7bb7f64` and `1b6e1ff` (17 Dec 2026), branch `design-ui`
- **Test Results:** No project tests exist yet. On 23 Dec 2026 the frontend build and lint passed (after `npm install`), and the SQL schema loaded cleanly in a MariaDB test database with 21 tables. It has not been tested on MySQL 8.
- **Screenshots / Evidence:** (To be added)
- **Actual Hours Spent:** (To be recorded by the student)
- **Blockers:** (None)

**Mentor Feedback (23 January 2027):** (To be completed after Saturday review)

**Next Week's Actions:** Proceed to Week 05 – Service Discovery and Customer Job Posting.
