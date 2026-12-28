# Week 10 – Reviews, Complaints & Disputes, Admin Monitoring and MIS Reports

[Root README](../../../README.md) | [Master Implementation Plan](../README.md) | Prev: [Week 09](../week-09/README.md) | Next: [Week 11](../week-11/README.md)

## 1. Weekly Information & Objective
- **Week Number:** Week 10
- **Development Month:** Month 03 – Lifecycle, Reports and Completion
- **Required Modules:** Customer Ratings & Reviews, Complaints and Disputes, Admin Complaint Monitoring & Resolution Notes, Admin Transaction / Platform Activity Monitoring, the 4 MIS Reports (proposal §6.4) with date-range and category filters, CSV export and print
- **Saturday Review Date:** 06 March 2027 (originally 13 February 2027)
- **Estimated Effort:** 19 h remaining (UI 3 h · DB 3 h · Backend 8 h · Testing 5 h)
- **Development Status:** In Progress – screens built with mock data; backend not started (checked 23 December 2026)
- **Weekly Objective:** Close the feedback loop and deliver management information. Customers rate completed jobs and raise complaints or disputes, Admins monitor and resolve them, and Managers and Admins get four MIS reports computed **only from live MySQL data**.

## 2. Four-Day Development Plan

> **Key:** `[x]` done · 🟡 partly done · `[ ]` not started. A ticked screen is built with mock data; connecting it to the API is a Day 04 task.

### Day 01 – UI Development
- [x] `pages/customer/ReviewForm.jsx` (from a CLOSED job): 1–5 stars and a comment. Ratings now show on `OrganizationProfile.jsx` and in discovery cards.
  - *Done:* `features/bookings/components/ReviewDialog.jsx`. Ratings show on organization profiles and service cards. Mock data.
- [ ] 🟡 `pages/customer/Complaints.jsx`: raise a complaint (general) or dispute (linked to a job, which moves the job to DISPUTED), and view status and resolution.
  - *Partly done:* `features/bookings/components/DisputeDialog.jsx` raises a complaint or dispute. **Left:** the page where customers follow its status and resolution, and moving the job to Disputed.
- [ ] 🟡 `pages/admin/Complaints.jsx`: queue with filters, detail, resolution notes, and Resolve / Close. For disputes: resume job, mark complete, or cancel (state machine with ADMIN role).
  - *Partly done:* `pages/admin/AdminDisputesPage.jsx` has the queue, details, resolution notes and Resolve. **Left:** resume, complete or cancel the job. **Remove** "Issue refund"; refunds are out of scope.
- [x] `pages/admin/Transactions.jsx`: platform-wide payments with filters.
  - *Done:* `pages/admin/AdminTransactionsPage.jsx`, on mock data.
- [ ] 🟡 Report pages, each with a filter bar (date from/to, category), KPI cards, a chart (Recharts), a table, **Export CSV** and **Print** (`@media print`):
  - *Partly done:* `pages/org/ReportsPage.jsx` is one page covering parts of Reports 1 and 2 with sample figures. **Left:** Reports 3 and 4, date and category filters, and working CSV and Print.
  - `pages/manager/reports/RevenueByCategory.jsx` – **Report 1**
  - `pages/manager/reports/EmployeeUtilization.jsx` – **Report 2**
  - `pages/manager/reports/ProposalConversion.jsx` – **Report 3**
  - `pages/admin/reports/PlatformActivity.jsx` – **Report 4**

### Day 02 – Database Development
- [ ] 🟡 **reviews**: `id, booking_id (UNIQUE FK), customer_id (FK), organization_id (FK), rating TINYINT UNSIGNED CHECK(1–5), comment, created_at`
  - *Partly done:* In the SQL schema. No Django model or migration yet. It also holds complaints and disputes through `feedback_type`.
- [ ] 🟡 **complaints** *(new; fills the gap in the proposal's Table 2)*: `id, complaint_number (UNIQUE), raised_by (FK users), organization_id (nullable FK), booking_id (nullable FK), type (COMPLAINT|DISPUTE), category, subject, description, status (OPEN|UNDER_REVIEW|RESOLVED|CLOSED), resolution_notes, resolved_by (FK users, null), resolved_at, timestamps`
  - *Partly done:* Not a separate table in the SQL schema; `reviews` covers it. See decision 2 in the [master plan](../README.md#10-decisions-needed-by-2-january-2027).
- [ ] Write `database/queries/mis_reports.sql` with the documented SQL for each report. Django ORM aggregations mirror these.
- [ ] Add indexes for reporting: `invoices(organization_id, issued_at)`, `payments(paid_at)`, `bookings(organization_id, created_at, status)`, `proposals(organization_id, created_at)`.
- [ ] Extend `seed_demo` with about 3 months of closed jobs, invoices, payments, reviews and complaints, so the reports have meaningful data. It must still be generated through the real services so that history stays consistent.

### Day 03 – Backend Development
- [ ] `apps/feedback/views.py`: a review only for own CLOSED jobs, once each (UNIQUE). Complaint and dispute creation (a dispute calls `job_lifecycle.transition(→ DISPUTED)`). Admin resolution endpoints.
- [ ] `apps/reports/services.py`. All filters are parameterized and every figure comes from the DB:
  - **R1 Monthly revenue & job completion by category:** invoiced total, collected total, outstanding balance, and jobs completed or cancelled per month × category.
  - **R2 Employee utilization & performance:** assigned hours (from job shifts) vs available hours (from declared availability minus approved leave), utilization %, attendance (present/late/absent), leave days, jobs completed, and average customer rating of the jobs they worked.
  - **R3 Proposal & booking conversion:** proposals submitted vs selected (%), direct bookings accepted vs rejected (%), and average response time (booking `created_at` → first ACCEPTED or REJECTED history row).
  - **R4 Platform activity (Admin):** transactions count and value, new and pending organization verifications, and complaints and disputes by organization and category and status.
- [ ] `apps/reports/views.py`: `GET /reports/{r1|r2|r3}/` (Manager, auto-scoped to own org), `GET /reports/r4/` (Admin), `?format=csv` streams a CSV.
- [ ] Organization average rating is computed from reviews (annotate), not stored, to stay in 3NF.

### Day 04 – Integration and Testing
- [ ] **Report accuracy tests:** build a small fixed dataset in the test, compute the expected figures by hand, and assert that each report matches exactly.
- [ ] Access tests: a Manager requesting R4, Manager A's report never containing Org B data, and a duplicate review.
- [ ] Do a live check: complete and pay a job, refresh R1, and confirm the numbers change.
- [ ] Update this README.

## 3. Suggested File Names & Complete Paths
```
backend/apps/feedback/(models.py: Review, Complaint; views.py; serializers.py; urls.py; tests/)
backend/apps/reports/(services.py, views.py, urls.py, tests/test_report_accuracy.py)
database/queries/mis_reports.sql
frontend/src/pages/customer/(ReviewForm.jsx, Complaints.jsx)
frontend/src/pages/admin/(Complaints.jsx, Transactions.jsx, reports/PlatformActivity.jsx)
frontend/src/pages/manager/reports/(RevenueByCategory.jsx, EmployeeUtilization.jsx, ProposalConversion.jsx)
frontend/src/components/charts/(BarChart.jsx, LineChart.jsx, KpiCard.jsx)
```

## 4. File-to-File Execution Flow (MIS Report)
```
manager/reports/RevenueByCategory.jsx -> GET /reports/r1/?from=&to=&category= 
  -> apps/reports/views.py (IsManager; org forced from session, never from query string)
  -> apps/reports/services.revenue_by_category() (ORM aggregate over invoices, payments, bookings, services)
  -> MySQL -> JSON { kpis, series, rows } -> KPI cards + Recharts + table
  -> ?format=csv -> StreamingHttpResponse text/csv
```

## 5. Business Rules
- **One review per closed job,** only by that job's customer.
- **A dispute freezes the job** in DISPUTED until an Admin or Manager resolves it through the state machine.
- **Reports use real database figures only.** There are no hard-coded arrays, and Managers can never see another organization's data.
- **Every report filters by date range,** and by service category where appropriate.

## 6. Testing Requirements
| Test ID | Scenario | Expected Outcome | Actual Result |
|---|---|---|---|
| W10-T01 | Review a CLOSED job twice | First saved; second rejected | |
| W10-T02 | Review an IN_PROGRESS job | 422 | |
| W10-T03 | Raise dispute on INVOICED job; Admin resolves to COMPLETED | States & history correct; resolution notes saved | |
| W10-T04 | R1–R4 on fixed test dataset | Match hand-calculated values exactly | |
| W10-T05 | Manager calls R4 / passes another org_id to R1 | 403 / own org data only | |
| W10-T06 | CSV export of R2 | Valid CSV with same figures as screen | |

## 7. Saturday – Mentor Review Demonstration (06 March 2027)
1. As Customer, review a closed job and see the rating appear on the organization profile.
2. Raise a dispute. As Admin, add resolution notes and resolve it.
3. Open all 4 MIS reports with filters, then export a CSV and print one.
4. Close and pay a new job live and refresh Report 1 to show the change.
5. Run `pytest apps/reports apps/feedback`.

## 8. Actual Progress & Mentor Feedback
- **Completed Tasks:** 2 of 18 tasks, all screens on mock data. Another 5 are partly done. See the notes in section 2.
- **Incomplete Tasks:** Everything not ticked in section 2, including all backend, API connection and test tasks
- **Actual Files Created:** Listed beside each task in section 2 (paths are inside `frontend/src/`)
- **Migrations:** None
- **Commit References:** `7bb7f64` and `1b6e1ff` (17 Dec 2026), branch `design-ui`
- **Test Results:** No project tests exist yet. On 23 Dec 2026 the frontend build and lint passed (after `npm install`), and the SQL schema loaded cleanly in a MariaDB test database with 21 tables. It has not been tested on MySQL 8.
- **Screenshots / Evidence:** (To be added)
- **Actual Hours Spent:** (To be recorded by the student)
- **Blockers:** (None)

**Mentor Feedback (06 March 2027):** (To be completed after Saturday review)

**Next Week's Actions:** Proceed to Week 11 – Integration, Security Testing and User Evaluation.
