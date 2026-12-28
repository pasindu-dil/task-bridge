# Week 07 – Direct Service Booking and Unified Job Board

[Root README](../../../README.md) | [Master Implementation Plan](../README.md) | Prev: [Week 06](../week-06/README.md) | Next: [Week 08](../week-08/README.md)

## 1. Weekly Information & Objective
- **Week Number:** Week 07
- **Development Month:** Month 02 – Marketplace and Allocation
- **Required Modules:** Direct Booking (organization, service/package, date and time slot, special requirements), Available Time-Slot Calculation, Manager Accept / Reject, Unified Manager Job Board, Customer Job Tracking and Booking History
- **Saturday Review Date:** 13 February 2027 (originally 23 January 2027)
- **Estimated Effort:** 16 h remaining (UI 2 h · DB 2 h · Backend 8 h · Testing 4 h)
- **Development Status:** In Progress – screens built with mock data; backend not started (checked 23 December 2026)
- **Weekly Objective:** Deliver Business Process 2 up to step 4. Customers book a service directly into an available time slot, the organization accepts or rejects, and both job sources (direct and posted) appear in one job board and one customer tracking view, using the same Booking record and state machine from Week 06.

## 2. Four-Day Development Plan

> **Key:** `[x]` done · 🟡 partly done · `[ ]` not started. A ticked screen is built with mock data; connecting it to the API is a Day 04 task.

### Day 01 – UI Development
- [ ] 🟡 `pages/customer/BookService.jsx`: step 1 choose service or package (from the org profile), step 2 date picker plus **available slots** returned by the API, step 3 address, district, city and special requirements, step 4 summary with price (fixed, or hourly × estimated hours) and Confirm.
  - *Partly done:* `pages/booking/BookServicePage.jsx` has date, slots, address, requirements, price summary and confirmation. The slots are made up. **Left:** hourly × hours pricing.
- [x] `pages/customer/JobTracking.jsx`: a single job page with job reference, status badge, `StatusTimeline`, organization contact, assigned employees (filled in Week 08), and a cancel button when the state allows it.
  - *Done:* `pages/customer/BookingDetailPage.jsx` has the reference, status, timeline, provider link, team and Cancel, on mock data.
- [ ] 🟡 `pages/customer/MyJobs.jsx` v2: all jobs from both sources, with filters by status and date. Booking history is included.
  - *Partly done:* `CustomerBookingsPage.jsx` has tabs for direct bookings only. **Left:** show both job sources together, with status and date filters.
- [ ] 🟡 `pages/manager/JobBoard.jsx` v3: tabs for **New requests** (PENDING), **Accepted – needs allocation**, **Active**, **Completed** and **All**. Each row shows the source badge (Direct / Job Post) and Accept / Reject (reason) buttons.
  - *Partly done:* Split between `OrgRequestsPage.jsx` (new requests) and `OrgJobsPage.jsx` (scheduled, in progress, to invoice, closed). **Left:** source badge and rejection reason.

### Day 02 – Database Development
- [ ] 🟡 Reuse **bookings** from Week 06 with `source = DIRECT`, `service_id` required, and `proposal_id` and `job_posting_id` null. Add a DB `CHECK`: `(source='DIRECT' AND service_id IS NOT NULL) OR (source='JOB_POSTING' AND proposal_id IS NOT NULL)`.
  - *Partly done:* Direct bookings fit the SQL schema now. The `CHECK` depends on decision 1 in the master plan.
- [ ] Add `rejection_reason` and `cancelled_reason` to bookings if they are not present.
- [ ] 🟡 Add indexes on `bookings(organization_id, status, scheduled_date)` and `bookings(customer_id, created_at)`.
  - *Partly done:* The organization index is in the SQL schema (with a different column order). **Left:** the customer + created date index.
- [ ] Seed: 6 direct bookings in mixed states.

### Day 03 – Backend Development
- [ ] **Slot calculation** in `business_rules/availability.py`: `available_slots(organization, service, date, slot_minutes=60) -> list[(start, end)]`. A slot is offered only if at least `service.required_employees` skilled employees are free for `estimated_duration_hours`, checked with `is_available()` (leave, shifts, availability and accepted bookings). It runs between configurable organization working hours (default 08:00–18:00).
  > This is a lightweight pre-check, and the real allocation happens in Week 08. Keep it simple and testable.
- [ ] `apps/marketplace/views_bookings.py`:
  - `GET /organizations/{id}/services/{sid}/slots/?date=`
  - Customer: `POST /bookings/` (re-validates the slot on the server inside a transaction, computes `agreed_price` on the server, and creates a PENDING booking with `job_reference` and a history row), `GET /bookings/mine/`, `GET /bookings/{id}/` (owner), `POST /bookings/{id}/cancel/` (state machine).
  - Manager: `GET /bookings/?tab=new|accepted|active|completed`, `POST /bookings/{id}/accept|reject/` (state machine; reject requires a reason).
- [ ] Price rule: FIXED uses `base_price`, HOURLY uses `base_price × estimated_duration_hours`, and QUOTE services cannot be booked directly (they must go through job posting). The client-sent price is ignored.
- [ ] Ownership checks on every detail endpoint (Customer → own; Manager → own org).

### Day 04 – Integration and Testing
- [ ] Wire BookService → JobTracking → Manager JobBoard.
- [ ] Unit test `available_slots()` with a fixture organization (2 skilled employees, 1 on leave, 1 with a shift), checking that the expected slots appear.
- [ ] API tests: booking a slot that just became unavailable, a manipulated price, a QUOTE service booked directly, Customer B viewing Customer A's job, and Manager A accepting Org B's booking.
- [ ] Draw the **activity diagrams** for Business Processes 1 and 2 (`docs/diagrams/`).
- [ ] Update this README.

## 3. Suggested File Names & Complete Paths
```
backend/apps/marketplace/(views_bookings.py, serializers_bookings.py, tests/test_bookings.py)
backend/business_rules/availability.py   # + available_slots()
backend/tests/unit/test_slots.py
frontend/src/pages/customer/(BookService.jsx, JobTracking.jsx, MyJobs.jsx)
frontend/src/pages/manager/JobBoard.jsx
docs/diagrams/(bp1_job_posting_activity.drawio, bp2_direct_booking_activity.drawio)
```

## 4. File-to-File Execution Flow (Customer Books Directly)
```
customer/BookService.jsx
  1) GET /organizations/{id}/services/{sid}/slots/?date= -> availability.available_slots() -> slot list
  2) POST /bookings/ (+ CSRF) -> views_bookings.BookingCreateView (IsCustomer)
     -> transaction.atomic(): re-check slot; compute agreed_price; next_job_reference()
     -> INSERT bookings (DIRECT, PENDING) + job_status_history
  -> JSON { job_reference } -> navigate to JobTracking.jsx
manager/JobBoard.jsx "New requests" -> accept -> job_lifecycle.transition(PENDING -> ACCEPTED)
```

## 5. Business Rules
- **Only slots with enough skilled, free employees are offered,** and the slot is re-checked on the server at booking time.
- **Price is always computed on the server** from the service. Quote-based services require a job posting.
- **Direct and posted jobs share one record type, one state machine and one job board.**
- **Customers may cancel only in PENDING or ACCEPTED.** Later cancellation requires the Manager or Admin.

## 6. Testing Requirements
| Test ID | Scenario | Expected Outcome | Actual Result |
|---|---|---|---|
| W7-T01 | Book an offered slot for a fixed-price service | PENDING booking with job_reference; server price | |
| W7-T02 | Book with tampered `agreed_price` | Server price saved, client value ignored | |
| W7-T03 | Slot becomes unavailable (leave approved) before confirm | 409 slot unavailable; nothing saved | |
| W7-T04 | Book a QUOTE-type service directly | 422 – use job posting | |
| W7-T05 | Manager rejects with reason | REJECTED + reason visible to customer + history row | |
| W7-T06 | Customer B opens Customer A's job tracking | 404/403 | |

## 7. Saturday – Mentor Review Demonstration (13 February 2027)
1. As Customer, pick a service, see the available slots, and book. Show the job reference.
2. As Manager, see both Direct and Job Post jobs on one board, then accept one and reject one with a reason.
3. As Customer, show the tracking timeline for both outcomes.
4. Approve a leave that removes capacity and show the slot disappearing.
5. Present the activity diagrams and run `pytest tests/unit/test_slots.py apps/marketplace`.

## 8. Actual Progress & Mentor Feedback
- **Completed Tasks:** 1 of 17 tasks, all screens on mock data. Another 5 are partly done. See the notes in section 2.
- **Incomplete Tasks:** Everything not ticked in section 2, including all backend, API connection and test tasks
- **Actual Files Created:** Listed beside each task in section 2 (paths are inside `frontend/src/`)
- **Migrations:** None
- **Commit References:** `7bb7f64` and `1b6e1ff` (17 Dec 2026), branch `design-ui`
- **Test Results:** No project tests exist yet. On 23 Dec 2026 the frontend build and lint passed (after `npm install`), and the SQL schema loaded cleanly in a MariaDB test database with 21 tables. It has not been tested on MySQL 8.
- **Screenshots / Evidence:** (To be added)
- **Actual Hours Spent:** (To be recorded by the student)
- **Blockers:** (None)

**Mentor Feedback (13 February 2027):** (To be completed after Saturday review)

**Next Week's Actions:** Proceed to Week 08 – Business Logic 1: Employee Allocation and Shift Scheduling.
