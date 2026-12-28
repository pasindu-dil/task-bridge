# TaskBridge – 12-Week Django + React Implementation Master Plan

Back to Project Overview: [Root README](../../README.md)

**Project:** TaskBridge – Integrated Service Marketplace and Workforce Management System
**Candidate:** A.D.P.D. Chathuranga (Index 2228033) | **Supervisor:** IPNC Samarasinghe
**Module:** IT5106 – Software Development Project (2026/27)

---

> **Revised 29 December 2026.** Week 01 status now includes the login work on the branch `implement-authentication-&-authorization` (latest commit `05d048b`, 27 December 2026). Decisions 3 and 4 in section 10 are new.
>
> **Revised 23 December 2026.** Dates moved 3 weeks later and task status was matched to the branch `design-ui` (latest commit 17 December 2026).

## Current Status (29 December 2026)

| Area | Status | What exists |
|---|---|---|
| Screens (React) | 🟡 Mostly built | 42 screens covering all four roles, using mock data. Build and lint pass. |
| Database design | 🟡 Designed | SQL script with 21 tables, 46 foreign keys and 19 checks. It loads cleanly. The MySQL Workbench model (`taskbridge.mwb`, 13 December) has the same tables, columns and foreign keys. |
| Django backend | 🟡 Just started | On the login branch only: MySQL settings, `.env.example`, a `User` model with 4 roles, one migration, and register and login endpoints. **Register and login both crash today**; see [Week 01](week-01/README.md#fix-the-login-branch-first-new-29-december). |
| Business Logic 1 and 2 | 🔴 Not started | JavaScript prototypes only, for the screens. |
| Automated tests | 🔴 Not started | None. `apps/user/tests.py` is empty. |
| Weekly tasks | | **11 done, 70 partly done, 138 not started** (of 219) |

**Why the dates moved:** the student built nearly all the screens first instead of one full module a week. The original Week 01 and 02 dates passed without their backend, so no week meets its acceptance criteria yet. The remaining work is mainly backend, connection and testing.

**What the new dates mean:**
- Week 01 is now due **2 January 2027** and Week 12 is due **20 March 2027**.
- Both automated business rules (Weeks 08 and 09) still finish before the **Interim Report on 28 February 2027**.
- Reports, security testing and evaluation (Weeks 10–12) finish **after** the Interim Report.
- University deadlines have not changed.

---

## 1. Three-Month Implementation Overview

This master plan organizes the incremental construction of TaskBridge using **Django + Django REST Framework (Python)**, a **React.js (Vite) + Tailwind CSS** single-page front end, and **MySQL 8** across **12 weekly sprints (24 December 2026 – 20 March 2027)**. Weeks 01–09 are timed to finish before the **IT5106 Interim Report submission on 28 February 2027**.

The 12 weeks deliver all **four proposal increments**:

| Proposal Increment | Delivered In |
|---|---|
| (1) Roles, organizations, verification and services | Weeks 01–02 |
| (2) Employees, skills, leave, availability and shifts | Weeks 03–04 |
| (3) Job posting, proposals and direct booking | Weeks 05–07 |
| (4) Automatic allocation, job lifecycle, invoicing, payments and reports | Weeks 08–10 |
| Integration, security testing, evaluation, final demo | Weeks 11–12 |

Finishing implementation by 20 March leaves **late March – July 2027** for the progress reports (4 Apr, 9 May, 13 Jun), deeper sample-user evaluation, defect fixing, the user manuals, and the **Final Project Report (22 July 2027)**. The proposal's Gantt chart spreads the sprints to June, so this plan is **more compressed**. Any feature that slips moves into 21 March – 3 April under the same week's README.

**Setup baseline:**
- [x] GitHub repository created (`pasindu-dil/task-bridge`) with `backend/` and `frontend/`
- [x] Dockerfiles and `compose.yml` for the frontend, backend and MySQL
- [x] Django 5.2 project and React + Vite project created
- [ ] Setup fixes listed in [Week 01](week-01/README.md). The MySQL driver, MySQL port and secret key are changed on the login branch. Still open: lock file, database name, pinned versions, and `/docs` in `.gitignore`
- [ ] `design-ui` and the login branch merged into `dev`. They split on 17 December, so neither has the other's work. A trial merge on 29 December had no conflicts.
- [ ] `database/` and `docs/` folders added to the repository
- [ ] Everything installed once while online, then tested offline

---

## 2. Technology Stack (Offline / Localhost Only)

| Layer | Technology | Notes |
|---|---|---|
| Back end | Python 3.12, Django 5.2, Django REST Framework (in `requirements.txt` on the login branch; pin the Django version, because an unpinned install now brings in Django 6.1) | Business rules live in `backend/business_rules/` (pure Python, unit-testable) |
| Auth | Django session authentication + CSRF (DRF `SessionAuthentication`) | Uses an HttpOnly session cookie. Vite proxies `/api` so the app stays same-origin. **The student's code uses JWT instead; see decision 3 in section 10** |
| Database | MySQL 8 (InnoDB, utf8mb4) via Django ORM + migrations | Uses `transaction.atomic()` + `select_for_update()` for allocation and payments |
| Front end | React 19 + Vite 8, React Router 8, Tailwind CSS 4 (Node 22.22 or later) | Has 4 role layouts. Uses Fetch/Axios with the CSRF header |
| Charts | Own `BarChart.jsx`; add Recharts only if the reports need it | No CDN |
| Testing | Django `TestCase`/pytest-django, DRF `APIClient`, Postman, browser DevTools | — |
| Data | Faker-based `seed_demo` management command | Synthetic, PDPA-safe data only |
| Design | draw.io, MySQL Workbench, wireframing tool | — |

---

## 3. Project Folder Structure

`✔` exists now · `+` still to add. The login branch renames the backend project folder from `backend/taskbridge/` to `backend/config/`, which matches the weekly guides. It also creates the users app as `apps/user/`, so use that wherever the guides say `apps/accounts/`.

```
task-bridge/
├── ✔ README.md                     # empty; write the setup guide in Week 12
├── ✔ CLAUDE.md                     # project notes
├── ✔ compose.yml                   # frontend, backend, MySQL (port fix needed)
├── ✔ service_marketplace_schema.sql   # 21-table design; move to database/
│
├── backend/
│   ├── ✔ manage.py, requirements.txt, Dockerfile
│   ├── ✔ config/                   # settings.py, urls.py, wsgi.py, asgi.py (login branch)
│   ├── ✔ .env.example              # login branch
│   ├── + core/                     # permissions, mixins, validators, references, exceptions, pagination
│   ├── + apps/
│   │   ├── ✔ user/                 # Users (custom user model + role); called accounts/ in the guides
│   │   ├── organizations/          # Organizations, Organization_Documents
│   │   ├── catalog/                # Service_Categories, Services
│   │   ├── workforce/              # Employees, Employee_Skills, Employee_Availability,
│   │   │                           # Leave_Requests, Shifts, Attendance_Records, Employee_Payments
│   │   ├── marketplace/            # Job_Postings, Proposals, Bookings
│   │   ├── jobs/                   # Job_Assignments, Job_Status_History
│   │   ├── billing/                # Invoices, Payments (simulated)
│   │   ├── feedback/               # Reviews, Complaints
│   │   ├── notifications/          # Notifications (in-app only)
│   │   └── reports/                # MIS report endpoints (no models)
│   ├── + business_rules/           # availability, allocation, scheduling, job_lifecycle,
│   │                               # invoicing, payments, suggestions
│   ├── + seed/management/commands/seed_demo.py
│   ├── + media/                    # gitignored
│   └── + tests/                    # unit/, api/, e2e/
│
├── frontend/src/
│   ├── ✔ app/                      # App.jsx, router.jsx, navigation.js
│   ├── ✔ pages/                    # home, find-service, booking, organization-profile, auth,
│   │                               # customer, org, employee, admin, shared, not-found
│   ├── ✔ features/                 # components, mock data and logic for each subject
│   ├── ✔ components/               # ui/ (buttons, tables, dialogs), layout/
│   ├── ✔ lib/, styles/
│   └── + services/                 # empty now; API client and calls go here (the guides say src/api/)
│
├── + database/                     # er/ (put taskbridge.mwb here), schema_export.sql, queries/mis_reports.sql
└── + docs/                         # implementation, requirements, diagrams, testing, evaluation, meetings
```

**Where the planned screens are now.** The weekly guides keep the original names. Use this table to find the real file in `frontend/src/`.

| Name in the weekly guides | Actual file |
|---|---|
| `pages/manager/…` | `pages/org/…` |
| `layouts/*Layout.jsx` (four roles) | `components/layout/DashboardLayout.jsx` |
| `customer/Discover.jsx` | `pages/find-service/FindServicePage.jsx` |
| `customer/PostJob.jsx`, `MyJobs.jsx` | `pages/customer/PostJobPage.jsx`, `CustomerJobsPage.jsx`, `CustomerBookingsPage.jsx` |
| `customer/CompareProposals.jsx` | `pages/customer/JobPostingDetailPage.jsx` |
| `customer/BookService.jsx` | `pages/booking/BookServicePage.jsx` |
| `customer/JobTracking.jsx` | `pages/customer/BookingDetailPage.jsx` |
| `customer/Invoices.jsx`, `Transactions.jsx`, `Pay.jsx` | `pages/customer/CustomerPaymentsPage.jsx`, `features/finance/components/PaymentDialog.jsx` |
| `customer/ReviewForm.jsx`, `Complaints.jsx` | `features/bookings/components/ReviewDialog.jsx`, `DisputeDialog.jsx` |
| `manager/JobBoard.jsx`, `Proposals.jsx`, `SubmitProposal.jsx` | `pages/org/OrgRequestsPage.jsx`, `OrgJobsPage.jsx` |
| `manager/Allocation.jsx` | `pages/org/OrgJobDetailPage.jsx` |
| `manager/Shifts.jsx`, `CalendarGrid.jsx` | `pages/org/SchedulePage.jsx`, `features/employees/components/WeekSchedule.jsx` |
| `manager/Invoices.jsx`, `EmployeePayments.jsx` | `pages/org/FinancePage.jsx` |
| `employee/Availability.jsx`, `LeaveRequests.jsx` | `pages/employee/EmployeeLeavePage.jsx` |
| `admin/Verifications.jsx`, `Complaints.jsx` | `pages/admin/AdminOrganizationReviewPage.jsx`, `AdminDisputesPage.jsx` |

> **Key design decision – one job record:** A **Booking** is TaskBridge's single job record. A direct booking creates it directly. When a customer selects a proposal on a job posting, the system creates a Booking with `source='job_posting'` and `proposal_id`. `Job_Assignments`, `Job_Status_History` and `Invoices` therefore all reference `booking_id`. This keeps the proposal's tables, avoids duplicate lifecycle logic, and lets both business processes share Business Logic 1 and 2.
>
> **Gap in the proposal's Table 2:** complaints and disputes are in scope, but no table is listed for them. This plan adds a **`complaints`** table in Week 10, which makes **22 tables**. Note this in the Scope Self-Evaluation and the interim report.
>
> **The student's SQL schema does not follow these two points yet.** See section 10.

---

## 4. Four-Day Weekly Development Track + Saturday Review

| Day | Focus | Core Activities | Target Hours |
|---|---|---|---|
| Day 01 | UI Development | React pages, Tailwind components, forms, route guards, wireframe → screen | 4–5 h |
| Day 02 | Database Development | Django models, constraints, migrations, MySQL verification, seed data, ER update | 3–4 h |
| Day 03 | Backend Development | DRF serializers/views/permissions, `business_rules/` modules, transactions | 6–7 h |
| Day 04 | Integration & Testing | Wire API ↔ UI, automated tests, 403 checks, defect fixes, weekly README update | 4–5 h |
| Saturday | Mentor Review | Live offline demo on `http://localhost:5173` against acceptance criteria | 1.5–2 h (+ 0.5 h prep) |

---

## 5. Student Time Commitment

The candidate works **full time**, so the "Days" are **work blocks**, not calendar days. Recommended pattern:

| Block | When | Hours |
|---|---|---|
| Day 01 – UI | Sunday morning/afternoon | 5 h |
| Day 02 – Database | Monday + Tuesday evenings (2 × 2 h) | 4 h |
| Day 03 – Backend | Wednesday + Thursday evenings (2 × 3 h) + Friday evening (1 h) | 7 h |
| Day 04 – Integration & Testing | Friday evening (2 h) + Saturday morning before review (2 h) | 4 h |
| Saturday Review | Saturday | 2 h |
| **Standard week** | | **≈ 16–22 h** |

**Remaining effort per week.** Screen hours are lower than in the original plan because most screens are already designed. These are estimates; the student should adjust them after Week 01.

| Week | Saturday | Module | Remaining Hours |
|---|---|---|---|
| 01 | 02 Jan 2027 | Setup, Auth, 4-Role RBAC, User Management | 26 h (incl. ~6 h Django/DRF learning and 2 h setup fixes) |
| 02 | 09 Jan 2027 | Organizations, Documents, Verification, Services | 19 h |
| 03 | 16 Jan 2027 | Employees, Skills, Availability, Leave | 17 h |
| 04 | 23 Jan 2027 | Manual Shifts, Conflict Detection, Attendance | 19 h |
| 05 | 30 Jan 2027 | Customer Discovery & Job Posting | 16 h |
| 06 | 06 Feb 2027 | Proposals, Comparison, Selection & Job Lifecycle Core | 20 h |
| 07 | 13 Feb 2027 | Direct Booking & Job Board | 16 h |
| 08 | 20 Feb 2027 | **Business Logic 1** – Allocation & Auto-Scheduling | 24 h |
| 09 | 27 Feb 2027 | **Business Logic 2** – Progress, Invoicing, Payments, Notifications | 27 h (incl. 6 h Interim Report) |
| 10 | 06 Mar 2027 | Reviews, Complaints & 4 MIS Reports | 19 h |
| 11 | 13 Mar 2027 | Integration, Security Testing, Evaluation | 22 h |
| 12 | 20 Mar 2027 | Final Integration, Seed Data, Docs & Demo | 14 h |
| **Total** | | | **≈ 239 h remaining over 12 weeks** |

Separately, plan **≈ 8–10 h/week from 21 March to July** for progress reports, evaluation, the user manuals and the Final Report. If a week runs over by **more than 4 h**, simplify its "Could have" items first. The proposal names organization suggestions and full-period auto-scheduling as items to simplify. The 3 business processes and 2 automated rules are never cut.

---

## 6. Monthly Module Allocations

| Month | Theme | Weeks | Review Window | Modules Delivered |
|---|---|---|---|---|
| Month 01 | Foundation and Workforce | 01–04 | 02 Jan – 23 Jan 2027 | Session Auth, 4-Role RBAC, User Management, Organization Registration & Document Verification, Service Categories / Services / Packages / Pricing, Employees, Skills, Availability, Leave Approval, Manual Shifts, Conflict Detection, Attendance |
| Month 02 | Marketplace and Allocation | 05–08 | 30 Jan – 20 Feb 2027 | Discovery / Search / Filter, Organization Suggestions, Job Posting with Attachments, Proposals & Comparison, Job Lifecycle State Machine, Direct Booking, Business Logic 1 (Allocation + Auto-Scheduling) |
| Month 03 | Lifecycle, Reports and Completion | 09–12 | 27 Feb – 20 Mar 2027 | Business Logic 2 (Progress → Invoice → Simulated Payment → Auto-Close), Notifications, Employee Payments, Reviews, Complaints & Disputes, 4 MIS Reports, Security & Integration Testing, SUS Evaluation, Final Demo |

---

## 7. Twelve Weekly Milestones & Acceptance Criteria

| Week | Saturday | Module Focus | UI Summary (Day 01) | Database & Backend Summary (Day 02/03) | Acceptance Criteria | Guide |
|---|---|---|---|---|---|---|
| 01 | 02 Jan 2027 | Auth & User Management | Login, Customer Register, 4 role dashboards, Admin Users page | Custom `User` (role), `accounts` app, permission classes, session + CSRF | All 4 roles log in; public register forces Customer; cross-role API calls return 403; passwords hashed (PBKDF2) | [Week 01](week-01/README.md) |
| 02 | 09 Jan 2027 | Organizations, Verification & Services | Org registration wizard, document upload, Admin verification queue, Services/Packages page | `organizations`, `organization_documents`, `service_categories`, `services` | Unverified orgs invisible to customers; Admin approve/reject/suspend works; unsafe uploads rejected | [Week 02](week-02/README.md) |
| 03 | 16 Jan 2027 | Employees, Skills, Availability, Leave | Employee list/profile, Skills editor, Employee availability & leave pages, Manager leave queue | `employees`, `employee_skills`, `employee_availability`, `leave_requests` | Managers see only own org staff; overlapping leave rejected; approval recorded | [Week 03](week-03/README.md) |
| 04 | 23 Jan 2027 | Manual Shifts, Conflicts, Attendance | Weekly shift calendar, conflict warnings, Employee clock-in/out | `shifts`, `attendance_records`, `business_rules/availability.py` | Shift on approved leave or overlapping shift blocked; hours computed server-side | [Week 04](week-04/README.md) |
| 05 | 30 Jan 2027 | Discovery & Job Posting | Discover/search/filter, Org profile, Post Job with attachments, suggestions panel | `job_postings`, `suggestions.py`, filter queries | Only verified, active orgs searchable; job posting with attachments saved; relevant orgs notified | [Week 05](week-05/README.md) |
| 06 | 06 Feb 2027 | Proposals & Job Lifecycle Core | Manager proposal form, Customer proposal comparison & selection | `proposals`, `bookings` (job record), `job_status_history`, `job_lifecycle.py` | Selecting a proposal creates one job with a unique reference; siblings rejected; illegal transitions blocked | [Week 06](week-06/README.md) |
| 07 | 13 Feb 2027 | Direct Booking & Job Board | Book Service (slot picker), Manager Job Board, Customer My Jobs | `bookings` direct flow, slot capacity check | Direct booking → accept/reject works; both job sources appear in one board | [Week 07](week-07/README.md) |
| 08 | 20 Feb 2027 | **Business Logic 1** | Allocation panel (ranked candidates, override), Auto-schedule generator | `job_assignments`, `allocation.py`, `scheduling.py` | Skill + availability + workload ranking correct on prepared scenarios; shortage notified; override works | [Week 08](week-08/README.md) |
| 09 | 27 Feb 2027 | **Business Logic 2** | Employee progress updates, Customer invoice & pay page, Notification bell, Employee payments | `invoices`, `payments`, `notifications`, `employee_payments`, `invoicing.py`, `payments.py` | Invoice auto-generated on completion; overpayment rejected; job auto-closes when paid | [Week 09](week-09/README.md) |
| 10 | 06 Mar 2027 | Reviews, Complaints & MIS | Review form, Complaint/dispute form, Admin complaints, 4 report pages with charts | `reviews`, `complaints`, `reports` app, `database/queries/mis_reports.sql` | One review per completed job; 4 reports return real DB figures with date/category filters | [Week 10](week-10/README.md) |
| 11 | 13 Mar 2027 | Integration, Security & Evaluation | Responsive polish, 403/404 pages, error states | Full API permission audit, e2e tests, allocation scenario evaluation, SUS | All tests pass; IDOR/role/CSRF/upload attacks blocked; SUS + scenario results recorded | [Week 11](week-11/README.md) |
| 12 | 20 Mar 2027 | Final Integration & Demo | Final UI consistency, zero console errors | Fresh migrate + `seed_demo`, ER ↔ models alignment, docs | Full offline demo of the 3 processes across 4 roles; ready for Progress Report 2 | [Week 12](week-12/README.md) |

---

## 8. External Milestones Covered

| Milestone | Deadline | Covered By |
|---|---|---|
| Scope Self-Evaluation Form (supervisor-signed) | 3 Jan 2027 | Prepare during Week 01, get it signed at the Week 01 review (2 Jan) |
| Progress Report 1 | 31 Jan 2027 | Week 05 review (30 Jan): Increments 1–2, discovery and job posting, and the screen prototype |
| Interim Report | 28 Feb 2027 | Week 09 review (27 Feb): Weeks 01–09, including Business Logic 1 and 2 |
| Progress Reports 2–4 | 4 Apr, 9 May, 13 Jun 2027 | Finished system, further testing and evaluation |
| Final Project Report | 22 Jul 2027 | — |

---

## 9. Overall Progress Checklist

Do not check any box until the module's UI, models/migrations, API endpoints, business rules and automated tests have been implemented **and verified**. No week meets this yet. Screens alone do not count.

| Week | Tasks done | Partly done | Not started |
|---|---|---|---|
| 01 | 2 | 11 | 15 |
| 02 | 2 | 10 | 9 |
| 03 | 0 | 9 | 8 |
| 04 | 1 | 5 | 8 |
| 05 | 2 | 6 | 11 |
| 06 | 0 | 7 | 9 |
| 07 | 1 | 5 | 11 |
| 08 | 1 | 2 | 14 |
| 09 | 0 | 10 | 10 |
| 10 | 2 | 5 | 11 |
| 11 | 0 | 0 | 19 |
| 12 | 0 | 0 | 13 |

**Month 01 – Foundation and Workforce**
- [ ] Week 01 (02 Jan 2027): Session Auth, 4-Role RBAC and User Management ([week-01](week-01/README.md))
- [ ] Week 02 (09 Jan 2027): Organization Registration, Document Verification and Services ([week-02](week-02/README.md))
- [ ] Week 03 (16 Jan 2027): Employees, Skills, Availability and Leave ([week-03](week-03/README.md))
- [ ] Week 04 (23 Jan 2027): Manual Shifts, Conflict Detection and Attendance ([week-04](week-04/README.md))

**Month 02 – Marketplace and Allocation**
- [ ] Week 05 (30 Jan 2027): Service Discovery and Customer Job Posting ([week-05](week-05/README.md))
- [ ] Week 06 (06 Feb 2027): Proposals, Comparison, Selection and Job Lifecycle Core ([week-06](week-06/README.md))
- [ ] Week 07 (13 Feb 2027): Direct Booking and Unified Job Board ([week-07](week-07/README.md))
- [ ] Week 08 (20 Feb 2027): Business Logic 1 – Employee Allocation and Shift Scheduling ([week-08](week-08/README.md))

**Month 03 – Lifecycle, Reports and Completion**
- [ ] Week 09 (27 Feb 2027): Business Logic 2 – Job Lifecycle, Invoicing and Payments ([week-09](week-09/README.md))
- [ ] Week 10 (06 Mar 2027): Reviews, Complaints and MIS Reports ([week-10](week-10/README.md))
- [ ] Week 11 (13 Mar 2027): Integration, Security Testing and User Evaluation ([week-11](week-11/README.md))
- [ ] Week 12 (20 Mar 2027): Final Integration, Documentation and Full Demo ([week-12](week-12/README.md))

---

## 10. Decisions Needed by 2 January 2027

Agree these with the supervisor before writing any Django models. Changing them later means rewriting tables and code.

| # | Decision | This plan | Student's design or code | Recommendation |
|---|---|---|---|---|
| 1 | What is a "job"? | One `bookings` record for every job. A selected proposal creates a booking. | A job is a booking **or** a job posting. Four tables must point to exactly one of them. | **Follow this plan.** Status, allocation and invoice code is then written once. The SQL needs `source`, `job_posting_id` and `proposal_id` in `bookings`, and an optional `service_id`. |
| 2 | Where do complaints go? | A separate `complaints` table (22 tables). | Inside `reviews`, using `feedback_type` (21 tables). | **Either works.** A separate table is clearer; staying in `reviews` matches the 21 tables in the proposal. |

| 3 | How do users stay logged in? | Django session cookie + CSRF. | The login branch uses JWT tokens (`djangorestframework-simplejwt`). | **Follow this plan.** Neither login endpoint works yet, so little is lost, and every weekly guide and security test assumes sessions. If the supervisor accepts JWT, decide where React keeps the token, how logout works, and replace the CSRF tests in Weeks 01 and 11. |
| 4 | What do users log in with? | Email. | The new `User` model logs in with a separate `user_name`. The SQL schema has no such column, and the login screen asks for an email. | **Follow this plan.** Set `USERNAME_FIELD = "email"` and remove `user_name`. |

After deciding, let Django migrations create the tables and update the SQL script and ER diagram to match, so there is only one version of the design.

**Out-of-scope items on the screens.** The proposal excludes statutory payroll deductions and refunds. Remove the EPF deductions (payslips and finance) and the "Issue refund" button. The screens also add 18% VAT to every job, so confirm with the supervisor whether to keep it.
