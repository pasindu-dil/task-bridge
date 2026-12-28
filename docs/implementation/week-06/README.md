# Week 06 – Proposals, Comparison, Selection and Job Lifecycle Core

[Root README](../../../README.md) | [Master Implementation Plan](../README.md) | Prev: [Week 05](../week-05/README.md) | Next: [Week 07](../week-07/README.md)

## 1. Weekly Information & Objective
- **Week Number:** Week 06
- **Development Month:** Month 02 – Marketplace and Allocation
- **Required Modules:** Organization Quotations / Proposals, Customer Proposal Comparison & Selection, Organization Acceptance, Unique Job Reference, Job Lifecycle State Machine (Business Logic 2 – parts a & b), Job Status History
- **Saturday Review Date:** 06 February 2027 (originally 16 January 2027)
- **Estimated Effort:** 20 h remaining (UI 3 h · DB 4 h · Backend 9 h · Testing 4 h)
- **Development Status:** In Progress – screens built with mock data; backend not started (checked 23 December 2026)
- **Weekly Objective:** Complete Business Process 1 up to step 5. Organizations quote on open jobs, customers compare and select, and the selection creates **one job record (Booking)** with a unique job reference. Every status change goes through `business_rules/job_lifecycle.py`, which enforces permitted transitions and role rights and writes the status history.

## 2. Four-Day Development Plan

> **Key:** `[x]` done · 🟡 partly done · `[ ]` not started. A ticked screen is built with mock data; connecting it to the API is a Day 04 task.

### Day 01 – UI Development
- [ ] 🟡 `pages/manager/SubmitProposal.jsx`: opened from the Job Board. Fields are price, estimated hours, crew size (employees), proposed date and start time, validity date, and message. It can prefill from a matching Service.
  - *Partly done:* Built as a dialog in `OrgRequestsPage.jsx` with price, hours and message. **Left:** crew size, proposed date and time, and validity date.
- [ ] 🟡 `pages/manager/Proposals.jsx`: own proposals with status (SUBMITTED / SELECTED / REJECTED / WITHDRAWN) and a Withdraw action.
  - *Partly done:* "Sent proposals" tab in `OrgRequestsPage.jsx`, with status. **Left:** Withdraw.
- [ ] 🟡 `pages/customer/CompareProposals.jsx`: side-by-side cards or a table per posting showing price, date, crew size, organization rating, and whether the price is within budget. **Lowest price** and **earliest date** badges are highlighted. A **Select** button opens a confirmation dialog.
  - *Partly done:* `pages/customer/JobPostingDetailPage.jsx` sorts by price, has "Lowest price" and "Top rated" badges, and confirms before hiring. **Left:** proposed date, crew size, budget check and "Earliest date" badge.
- [ ] `pages/manager/JobBoard.jsx` v2: a "Selected – awaiting your acceptance" tab with **Accept** / **Decline** buttons.
- [ ] 🟡 `components/StatusTimeline.jsx`: shows the job status history with actor and time.
  - *Partly done:* `components/ui/Timeline.jsx` shows the steps. **Left:** who made each change and when.

### Day 02 – Database Development
- [ ] 🟡 **proposals**: `id, job_posting_id (FK), organization_id (FK), submitted_by (FK users), price DECIMAL(10,2), estimated_hours DECIMAL(5,2), crew_size SMALLINT UNSIGNED, proposed_date, proposed_start_time, valid_until, message, status (SUBMITTED|SELECTED|REJECTED|WITHDRAWN), timestamps, UNIQUE(job_posting_id, organization_id)`
  - *Partly done:* In the SQL schema. No Django model or migration yet. It lacks crew size, proposed date and time, validity date and `submitted_by`.
- [ ] 🟡 **bookings** (the unified job record, created now and extended in Week 07): `id, job_reference (UNIQUE, e.g. TB-JOB-2027-000123), source (DIRECT|JOB_POSTING), customer_id (FK), organization_id (FK), service_id (nullable FK), job_posting_id (nullable FK), proposal_id (nullable UNIQUE FK), scheduled_date, start_time, end_time, crew_size, agreed_price DECIMAL(10,2), address_text, district, city, special_requirements, status, timestamps`
  - *Partly done:* In the SQL schema. No Django model or migration yet. **It follows a different design:** no `source` or `proposal_id`, and `service_id` is required. See decision 1 in the [master plan](../README.md#10-decisions-needed-by-2-january-2027).
  > `status ∈ PENDING, ACCEPTED, ASSIGNED, IN_PROGRESS, COMPLETED, INVOICED, PAID, CLOSED, REJECTED, CANCELLED, DISPUTED`
- [ ] 🟡 **job_status_history**: `id, booking_id (FK), from_status, to_status, changed_by (FK users, null for SYSTEM), actor_role (CUSTOMER|MANAGER|EMPLOYEE|ADMIN|SYSTEM), note, created_at` (append-only)
  - *Partly done:* In the SQL schema. No Django model or migration yet. It points to a booking **or** a job posting, and lacks `actor_role`.
- [ ] Seed: proposals from 2–3 organizations on two seeded postings.

### Day 03 – Backend Development
- [ ] **`business_rules/job_lifecycle.py`**:
  - *Status:* Not started in Python. `features/jobs/lib/lifecycle.js` is a screen prototype of the status order only. It has no role checks or history.
  ```python
  TRANSITIONS = {
      'PENDING':     {'ACCEPTED': {'MANAGER'}, 'REJECTED': {'MANAGER'}, 'CANCELLED': {'CUSTOMER'}},
      'ACCEPTED':    {'ASSIGNED': {'MANAGER', 'SYSTEM'}, 'CANCELLED': {'CUSTOMER', 'MANAGER'}},
      'ASSIGNED':    {'IN_PROGRESS': {'EMPLOYEE', 'MANAGER'}, 'CANCELLED': {'MANAGER'}},
      'IN_PROGRESS': {'COMPLETED': {'CUSTOMER'}, 'DISPUTED': {'CUSTOMER'}},
      'COMPLETED':   {'INVOICED': {'SYSTEM', 'MANAGER'}, 'DISPUTED': {'CUSTOMER'}},
      'INVOICED':    {'PAID': {'SYSTEM'}, 'DISPUTED': {'CUSTOMER'}},
      'PAID':        {'CLOSED': {'SYSTEM'}},
      'DISPUTED':    {'IN_PROGRESS': {'ADMIN', 'MANAGER'}, 'COMPLETED': {'ADMIN'}, 'CANCELLED': {'ADMIN'}},
  }
  def transition(booking, to_status, actor, actor_role, note='') -> Booking
  ```
  It locks the booking row with `select_for_update()`, rejects unknown or forbidden transitions (raises `InvalidTransition` → HTTP 409, or `PermissionDenied` → 403), writes `job_status_history`, and queues a notification (stub until Week 09). **This function is the only code allowed to change `bookings.status`.** Agree the final transition map with the supervisor this week, because it becomes the state diagram.
- [ ] `core/references.py`: `next_job_reference()` creates a year-based sequence that is safe under concurrency (a locked counter row, or `UNIQUE` plus retry).
- [ ] `apps/marketplace/views_proposals.py`:
  - Manager: `POST /job-postings/{id}/proposals/` (posting OPEN, before deadline, org matches category and district, one per org), `POST /proposals/{id}/withdraw/`.
  - Customer: `GET /job-postings/{id}/proposals/` (owner only), `POST /proposals/{id}/select/`. In one transaction, this sets the selected proposal to SELECTED, all sibling proposals to REJECTED and the posting to AWARDED, and creates a Booking (`source=JOB_POSTING`, status PENDING, price, date and crew copied from the proposal) with `job_reference`.
  - Manager: `POST /bookings/{id}/accept|reject/` goes through `job_lifecycle.transition()`. If rejected, the posting goes back to OPEN so the customer can select another proposal.

### Day 04 – Integration and Testing
- [ ] **Unit tests** `tests/unit/test_job_lifecycle.py`: every allowed transition per role, every forbidden pair, and history written exactly once.
- [ ] API tests: double-select race (two quick POSTs mean only one booking), proposal after deadline, Customer B selecting on Customer A's posting.
- [ ] Draw the **state diagram** in `docs/diagrams/` from `TRANSITIONS`.
- [ ] Update this README.

## 3. Suggested File Names & Complete Paths
```
backend/business_rules/job_lifecycle.py
backend/core/references.py
backend/apps/marketplace/(models.py: Proposal, Booking; views_proposals.py; tests/)
backend/apps/jobs/(models.py: JobStatusHistory; serializers.py; urls.py)
backend/tests/unit/test_job_lifecycle.py
frontend/src/pages/manager/(SubmitProposal.jsx, Proposals.jsx, JobBoard.jsx)
frontend/src/pages/customer/CompareProposals.jsx
frontend/src/components/StatusTimeline.jsx
docs/diagrams/job_lifecycle_state.drawio
```

## 4. File-to-File Execution Flow (Customer Selects a Proposal)
```
customer/CompareProposals.jsx -> POST /proposals/{id}/select/ (+ CSRF)
  -> views_proposals.SelectProposalView (IsCustomer + owns posting)
  -> transaction.atomic():
       select_for_update(job_posting) -> must be OPEN
       proposal -> SELECTED; siblings -> REJECTED; posting -> AWARDED
       Booking.create(source=JOB_POSTING, status=PENDING, job_reference=next_job_reference())
       job_status_history (None -> PENDING, actor CUSTOMER)
  -> JSON { job_reference } -> UI shows "Awaiting organization acceptance"
manager/JobBoard.jsx -> POST /bookings/{id}/accept/ -> job_lifecycle.transition(PENDING -> ACCEPTED)
```

## 5. Business Rules
- **One proposal per organization per posting.** Proposals are allowed only while the posting is OPEN and before its deadline.
- **Selecting a proposal is atomic:** exactly one SELECTED, the rest REJECTED, and exactly one job created.
- **Every job has a unique job reference** generated by the server.
- **Status changes only through the state machine.** Each change is role-checked and permanently recorded in `job_status_history`.

## 6. Testing Requirements
| Test ID | Scenario | Expected Outcome | Actual Result |
|---|---|---|---|
| W6-T01 | 3 orgs propose; customer selects 1 | 1 SELECTED, 2 REJECTED, posting AWARDED, 1 booking with job_reference | |
| W6-T02 | Same org submits a second proposal | Rejected (UNIQUE) cleanly | |
| W6-T03 | Customer tries PENDING → ACCEPTED | 403 (role not allowed) | |
| W6-T04 | Manager tries PENDING → IN_PROGRESS | 409 (illegal transition) | |
| W6-T05 | Two concurrent select requests | Exactly one booking created | |
| W6-T06 | Manager rejects selected job | Booking REJECTED; posting reopens for another selection | |

## 7. Saturday – Mentor Review Demonstration (06 February 2027)
1. As two Managers, submit competing proposals on a customer's job.
2. As Customer, compare them (cheapest and earliest highlighted) and select one. Show the job reference and the rejected siblings.
3. As the winning Manager, accept. Show the status timeline (history rows) in the UI and in MySQL.
4. Try an illegal transition through Postman and show the 409/403.
5. Present the draft state diagram and run `pytest tests/unit/test_job_lifecycle.py`.

## 8. Actual Progress & Mentor Feedback
- **Completed Tasks:** None fully complete. 7 of 16 tasks are partly done. See the notes in section 2.
- **Incomplete Tasks:** Everything not ticked in section 2, including all backend, API connection and test tasks
- **Actual Files Created:** Listed beside each task in section 2 (paths are inside `frontend/src/`)
- **Migrations:** None
- **Commit References:** `7bb7f64` and `1b6e1ff` (17 Dec 2026), branch `design-ui`
- **Test Results:** No project tests exist yet. On 23 Dec 2026 the frontend build and lint passed (after `npm install`), and the SQL schema loaded cleanly in a MariaDB test database with 21 tables. It has not been tested on MySQL 8.
- **Screenshots / Evidence:** (To be added)
- **Actual Hours Spent:** (To be recorded by the student)
- **Blockers:** (None)

**Mentor Feedback (06 February 2027):** (To be completed after Saturday review)

**Next Week's Actions:** Proceed to Week 07 – Direct Booking and Unified Job Board.
