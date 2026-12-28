# Week 08 – Business Logic 1: Skilled Employee Allocation and Shift Scheduling

[Root README](../../../README.md) | [Master Implementation Plan](../README.md) | Prev: [Week 07](../week-07/README.md) | Next: [Week 09](../week-09/README.md)

## 1. Weekly Information & Objective
- **Week Number:** Week 08
- **Development Month:** Month 02 – Marketplace and Allocation
- **Required Modules:** Automated Skilled-Employee Allocation (proposal §6.3 Rule 1 a–f), Manager Allocation Panel & Override, Job Assignments, Linked Shift Creation, Insufficient-Staff Alerts, Automated Period Schedule Generation
- **Saturday Review Date:** 20 February 2027 (originally 30 January 2027)
- **Estimated Effort:** 24 h remaining (UI 3 h · DB 3 h · Backend 12 h · Testing 6 h). **This is the heaviest coding week. Start the algorithm on Day 01 if possible.**
- **Development Status:** In Progress – screens built with mock data; backend not started (checked 23 December 2026)
- **Weekly Objective:** When a job is accepted, the system automatically selects, validates, ranks and assigns the required number of skilled, available, least-loaded employees, creates their shifts, and moves the job to ASSIGNED. The Manager can review and override. The same constraints generate an automated schedule for a period.

## 2. Four-Day Development Plan

> **Key:** `[x]` done · 🟡 partly done · `[ ]` not started. A ticked screen is built with mock data; connecting it to the API is a Day 04 task.

### Day 01 – UI Development
- [ ] 🟡 `pages/manager/Allocation.jsx` (opened from "Accepted – needs allocation"):
  - *Partly done:* Built into `pages/org/OrgJobDetailPage.jsx`: job summary, ranked candidates with scores and reasons, Auto-assign, and override that blocks ineligible staff. **Left:** the red shortage alert, and swap with a reason.
  - Job summary (required category, date and time, crew size).
  - **Ranked candidate table** with employee, skill level, current workload (hours this week), score, and an eligibility reason or exclusion reason (on leave, overlapping shift, already assigned, not available).
  - **Auto-allocate** button, which returns the proposed team, and **Confirm** to create the assignments.
  - **Override** lets the Manager swap or add an employee. Override candidates still go through hard-conflict checks, and the panel shows a warning for soft conflicts.
  - A red alert when eligible employees are fewer than the crew size.
- [ ] `pages/manager/AutoSchedule.jsx`: choose a date range and options, click **Generate preview**, review proposed shifts in `CalendarGrid`, then **Publish**.
  - *Status:* Not started. `SchedulePage.jsx` has an "Auto-generate next week" button, but it only shows a message.
- [x] `pages/employee/MyJobs.jsx` v1: assigned jobs with date, address, team members and job reference.
  - *Done:* `pages/employee/EmployeeJobsPage.jsx` shows date, address, team and reference, on mock data.

### Day 02 – Database Development
- [ ] 🟡 **job_assignments**: `id, booking_id (FK), employee_id (FK), shift_id (UNIQUE FK shifts), assigned_by (FK users, null when SYSTEM), assignment_method (AUTO|MANUAL|OVERRIDE), score DECIMAL(6,3), status (ASSIGNED|REMOVED|COMPLETED), override_reason, timestamps, UNIQUE(booking_id, employee_id)`
  - *Partly done:* In the SQL schema. No Django model or migration yet. It lacks `score` and `override_reason`, and points to a booking **or** a job posting.
- [ ] Link `shifts.booking_id` (from Week 04) so assignment shifts are identifiable. Job shifts are created with `source=AUTO` or `MANUAL`.
- [ ] Optional settings table or `organizations.allocation_settings` JSON: weights `w_skill=0.6`, `w_workload=0.4`, `max_weekly_hours=48`. Defaults live in code. **Agree weights and thresholds with the supervisor,** as the proposal says they are fixed during design.
- [ ] Write `database/fixtures/allocation_scenarios.json`: 6 prepared scenarios with **expected allocations**, for evaluation in Week 11.

### Day 03 – Backend Development
- [ ] **`business_rules/allocation.py`**:
  - *Status:* Not started in Python. `features/employees/lib/allocateEmployees.js` is a working screen prototype. **It scores differently from this plan** (it also uses customer rating), does not check other jobs or declared availability, and allows work outside shift hours. Follow the plan's formula, not the prototype's.
  ```python
  def rank_candidates(booking) -> list[Candidate]:
      # a) skill filter: employees of booking.organization, ACTIVE, with EmployeeSkill(category = job category)
      # b) availability: exclude approved leave, overlapping shifts, overlapping active assignments,
      #    no declared availability covering [start, end]  -> reuse availability.find_conflicts()
      # c) rank: score = w_skill * (proficiency/5) + w_workload * (1 - weekly_hours/max_weekly_hours)
      #    tie-break: fewer jobs this week, then employee_id (deterministic for tests)
      # returns eligible list + excluded list with reasons

  def allocate(booking, actor=None, method='AUTO') -> AllocationResult:
      # d) required = booking.crew_size (from proposal) or service.required_employees
      # transaction.atomic(); select_for_update() on booking + candidate employee rows
      # re-run conflict checks under lock (concurrency safety)
      # if len(eligible) < required -> NO partial commit; notify manager (e); return shortage result
      # else create Shift(source=AUTO, booking=…) + JobAssignment per employee
      # job_lifecycle.transition(booking, 'ASSIGNED', actor=None, actor_role='SYSTEM')
      # f) notify assigned employees + manager (notification stubs -> real in Week 09)
  ```
- [ ] `override_assignment(booking, remove_employee_id, add_employee_id, manager, reason)`: hard conflicts are still blocked, and the change is recorded with `assignment_method=OVERRIDE` and a reason.
- [ ] **`business_rules/scheduling.py`**: `generate_schedule(organization, start_date, end_date, shift_template, per_day_required)` returns a **preview** of the shift list, using the same constraints and least-loaded-first rotation. `publish_schedule(preview)` saves it atomically. *(Proposal fallback: if time is short, simplify to a single-day generator.)*
- [ ] Endpoints in `apps/jobs/views.py`:
  - `GET /bookings/{id}/allocation/candidates/`, `POST /bookings/{id}/allocation/auto/`, `POST /bookings/{id}/allocation/override/`
  - `POST /workforce/schedule/preview/`, `POST /workforce/schedule/publish/`
  - Employee: `GET /jobs/me/assignments/`
- [ ] Option: trigger `allocate()` automatically right after ACCEPTED (proposal: "when a booking or customer job is accepted"). The Manager panel stays available for review and override.

### Day 04 – Integration and Testing
- [ ] **Unit tests** `tests/unit/test_allocation.py`:
  - skill filter, each exclusion reason, ranking order and tie-breaks
  - exact crew size, shortage with no partial save, and concurrency (two jobs at the same time competing for one employee: only one gets them)
  - override hard-conflict block
- [ ] **Scenario tests:** run all 6 `allocation_scenarios.json` and assert the expected team.
- [ ] Draw the **sequence diagram** for Business Logic 1.
- [ ] Start the **Interim Report** outline and collect diagrams and test evidence (due 28 February 2027).
- [ ] **Month 02 retrospective:** record actual vs estimated hours.

## 3. Suggested File Names & Complete Paths
```
backend/business_rules/(allocation.py, scheduling.py)
backend/apps/jobs/(models.py: JobAssignment; views.py; serializers.py; urls.py; tests/)
backend/tests/unit/(test_allocation.py, test_scheduling.py)
database/fixtures/allocation_scenarios.json
frontend/src/pages/manager/(Allocation.jsx, AutoSchedule.jsx)
frontend/src/pages/employee/MyJobs.jsx
docs/diagrams/bl1_allocation_sequence.drawio
```

## 4. File-to-File Execution Flow (Accept → Auto-Allocate)
```
manager/JobBoard.jsx accept -> job_lifecycle.transition(PENDING -> ACCEPTED)
  -> (auto) business_rules/allocation.allocate(booking)
       -> rank_candidates(): employees ⨝ employee_skills
          -> availability.find_conflicts() per employee (leave_requests, shifts, job_assignments, employee_availability)
          -> score & sort
       -> atomic + select_for_update -> re-check -> INSERT shifts + job_assignments
       -> job_lifecycle.transition(ACCEPTED -> ASSIGNED, SYSTEM)
  -> JSON { assigned: [...], shortage: false }
manager/Allocation.jsx shows team (override possible); employee/MyJobs.jsx shows the job
```

## 5. Business Rules (Proposal §6.3 – Rule 1)
- **a) Skill match:** only employees holding the job's service category are considered.
- **b) Availability:** exclude approved leave, overlapping shifts or assignments, and periods with no declared availability.
- **c) Ranking:** by skill level and current workload, least-loaded first, with a deterministic tie-break.
- **d) Crew size:** create exactly the required number of assignments and shifts, or none at all.
- **e) Shortage:** notify the Manager and leave the job in ACCEPTED.
- **f) Notify** the assigned employees and update the organization schedule.
- **Manager override** is always possible, but **hard conflicts can never be overridden**.

## 6. Testing Requirements
| Test ID | Scenario | Expected Outcome | Actual Result |
|---|---|---|---|
| W8-T01 | Job needs 2 plumbers; 4 skilled, 1 on leave, 1 overlapping shift | 2 remaining assigned; job ASSIGNED; 2 shifts created | |
| W8-T02 | Job needs 3; only 2 eligible | No assignments saved; Manager alerted; job stays ACCEPTED | |
| W8-T03 | 2 eligible with equal skill, different weekly hours | Least-loaded ranked first | |
| W8-T04 | Two simultaneous allocations needing the same single employee | Only one succeeds; other reports shortage | |
| W8-T05 | Manager overrides with an employee on approved leave | Blocked (hard conflict) | |
| W8-T06 | Generate 1-week schedule preview, then publish | Shifts saved with zero conflicts | |
| W8-T07 | 6 prepared allocation scenarios | System decisions match expected allocations (record %) | |

## 7. Saturday – Mentor Review Demonstration (20 February 2027)
1. Accept a job and show the automatic allocation: ranked candidates with exclusion reasons and the created assignments and shifts.
2. Show a shortage scenario and the Manager alert.
3. Override one employee, and show a blocked override for someone on leave.
4. Log in as the assigned Employee and show the job in My Jobs and the shift in My Schedule.
5. Generate and publish a 1-week automated schedule.
6. Run `pytest tests/unit/test_allocation.py` and the scenario suite.

## 8. Actual Progress & Mentor Feedback
- **Completed Tasks:** 1 of 17 tasks, all screens on mock data. Another 2 are partly done. See the notes in section 2.
- **Incomplete Tasks:** Everything not ticked in section 2, including all backend, API connection and test tasks
- **Actual Files Created:** Listed beside each task in section 2 (paths are inside `frontend/src/`)
- **Migrations:** None
- **Commit References:** `7bb7f64` and `1b6e1ff` (17 Dec 2026), branch `design-ui`
- **Test Results:** No project tests exist yet. On 23 Dec 2026 the frontend build and lint passed (after `npm install`), and the SQL schema loaded cleanly in a MariaDB test database with 21 tables. It has not been tested on MySQL 8.
- **Screenshots / Evidence:** (To be added)
- **Actual Hours Spent:** (To be recorded by the student)
- **Blockers:** (None)

**Mentor Feedback (20 February 2027):** (To be completed after Saturday review)

**Next Week's Actions:** Proceed to Week 09 – Business Logic 2: Job Lifecycle, Invoicing and Payments.
