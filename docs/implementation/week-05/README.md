# Week 05 – Service Discovery and Customer Job Posting

[Root README](../../../README.md) | [Master Implementation Plan](../README.md) | Prev: [Week 04](../week-04/README.md) | Next: [Week 06](../week-06/README.md)

## 1. Weekly Information & Objective
- **Week Number:** Week 05
- **Development Month:** Month 02 – Marketplace and Allocation
- **Required Modules:** Service Category Browsing, Search & Filter (service, district/city, availability, price), Verified Organization Profiles, Rule-Based Organization Suggestions, Customer Job Posting with Attachments, Job Visibility for Relevant Organizations
- **Saturday Review Date:** 30 January 2027 (originally 09 January 2027)
- **Estimated Effort:** 16 h remaining (UI 2 h · DB 3 h · Backend 7 h · Testing 4 h)
- **Development Status:** In Progress – screens built with mock data; backend not started (checked 23 December 2026)
- **Weekly Objective:** Open the customer side of the marketplace. Customers discover verified providers and publish job requests. The system routes each job to organizations that offer the required category in the customer's district (Business Process 1, steps 1–2).

> **Milestone:** **Progress Report 1 is due 31 January 2027**, the day after this review. It covers Increments 1 and 2, this week's discovery and job posting, and the full screen prototype.

## 2. Four-Day Development Plan

> **Key:** `[x]` done · 🟡 partly done · `[ ]` not started. A ticked screen is built with mock data; connecting it to the API is a Day 04 task.

### Day 01 – UI Development
- [ ] 🟡 `pages/customer/Discover.jsx`: category tiles, search box, and filters (category, district, city, price range, "available on date"). Results show cards with rating placeholder, starting price and a verified badge.
  - *Partly done:* `pages/find-service/FindServicePage.jsx` has categories, search, sorting and filters, and working filter logic on mock data. **Left:** filter by a specific date (it offers "today" and "within 7 days").
- [x] `pages/customer/OrganizationProfile.jsx`: description, services and packages with prices, coverage districts, reviews section (empty until Week 10), and **Book** / **Post a Job** buttons.
  - *Done:* `pages/organization-profile/OrganizationProfilePage.jsx`, on mock data. Reviews are already designed in.
- [ ] 🟡 `pages/customer/PostJob.jsx`: title, category, description, district, city, address text, preferred date and time window, budget min/max, attachments (up to 3 images or PDFs). It also shows a **"Suggested organizations"** panel after posting.
  - *Partly done:* `pages/customer/PostJobPage.jsx`. Matching organizations show while the form is filled in. **Left:** end time and minimum/maximum budget (it has one budget). It accepts 5 files; this plan says 3.
- [ ] 🟡 `pages/customer/MyJobs.jsx`: tabs for Open / Awarded / Closed / Cancelled job postings.
  - *Partly done:* `pages/customer/CustomerJobsPage.jsx` lists job posts as cards. **Left:** the status tabs.
- [x] `pages/manager/JobBoard.jsx` (v1): matching open job postings for the organization's categories and districts.
  - *Done:* Built as the "Matching job posts" tab in `pages/org/OrgRequestsPage.jsx`, on mock data.

### Day 02 – Database Development
- [ ] 🟡 **job_postings**: `id, customer_id (FK users), category_id (FK), title, description, district, city, address_text, preferred_date, preferred_start_time, preferred_end_time, budget_min DECIMAL(10,2), budget_max DECIMAL(10,2), status (OPEN|AWARDED|CLOSED|CANCELLED|EXPIRED), proposal_deadline DATETIME, timestamps, CHECK(budget_max >= budget_min)`
  - *Partly done:* In the SQL schema. No Django model or migration yet. It has a single budget, a start time only, and no proposal deadline.
- [ ] 🟡 **Attachments:** either add a small `job_posting_attachments` table or store up to 3 file fields on `job_postings` (`attachment_1..3`) to stay within the 21-table design. **Recommended:** the 3 file fields, documented as a design decision.
  - *Partly done:* The SQL schema holds one attachment path; the screen accepts up to 5. **Choose one limit.**
- [ ] Add `organizations.service_districts` handling. A simple choice is a comma-separated, validated list of the 25 Sri Lankan districts, or a JSON field (MySQL 8 JSON). Document the 3NF trade-off in the report, or normalize it if the supervisor asks.
- [ ] 🟡 Add indexes on `job_postings(category_id, district, status)` and `services(category_id, is_active)`.
  - *Partly done:* The `job_postings` index is in the SQL schema (`ix_jobpost_match`). **Left:** the `services` index.
- [ ] Seed: 6 customers and 8 open job postings across categories and districts.

### Day 03 – Backend Development
- [ ] `apps/marketplace/views_discovery.py` (public or Customer):
  - `GET /api/v1/discover/organizations/?category=&district=&min_price=&max_price=&date=`. Only APPROVED and active organizations with at least one active service are returned. "Available on date" means the org has at least one ACTIVE employee with the skill who is not on approved leave (reuse `availability.py`).
  - `GET /discover/organizations/{id}/` returns the profile, services and summary stats.
- [ ] **`business_rules/suggestions.py`**: `suggest_organizations(job_posting, limit=5)`. It filters by category and district coverage, scores = (available skilled employees × 0.5) + (avg rating × 0.3, default 3.0) + (price within budget × 0.2), and returns organizations ranked with reasons.
- [ ] `apps/marketplace/views_jobs.py`:
  - Customer: `POST /job-postings/` (multipart with validated attachments via `core/validators.py`), `GET /job-postings/mine/`, `POST /job-postings/{id}/cancel/` (only while OPEN).
  - Manager: `GET /job-postings/matching/` returns OPEN postings in the org's categories and districts that are past neither the proposal deadline nor already proposed on.
- [ ] Ownership: a customer sees only their own postings in `mine`. Attachment downloads are allowed only for the owner and matching-org Managers.

### Day 04 – Integration and Testing
- [ ] Wire Discover → Profile → Post Job → Suggestions → Manager Job Board.
- [ ] Unit test `suggestions.py` ranking on a fixed dataset.
- [ ] API tests: pending or suspended orgs are excluded from search, IDOR on job postings, invalid attachments, and `budget_max < budget_min`.
- [ ] Draft **Progress Report 1**.
- [ ] Update this README.

## 3. Suggested File Names & Complete Paths
```
backend/apps/marketplace/(models.py: JobPosting; views_discovery.py; views_jobs.py; serializers.py; urls.py; tests/)
backend/business_rules/suggestions.py
backend/tests/unit/test_suggestions.py
frontend/src/pages/customer/(Discover.jsx, OrganizationProfile.jsx, PostJob.jsx, MyJobs.jsx)
frontend/src/pages/manager/JobBoard.jsx
frontend/src/api/(discover.js, jobs.js)
docs/progress/progress_report_1.md
```

## 4. File-to-File Execution Flow (Customer Posts a Job)
```
customer/PostJob.jsx (FormData + CSRF) -> api/jobs.js
  -> apps/marketplace/views_jobs.py JobPostingCreateView (IsCustomer)
  -> JobPostingSerializer (dates, budget, category active) -> core/validators.validate_upload() × attachments
  -> MySQL job_postings (OPEN)
  -> business_rules/suggestions.suggest_organizations() -> JSON { job, suggestions[] }
  -> PostJob shows suggestions; matching Managers see it on JobBoard.jsx
```

## 5. Business Rules
- **Only verified, active organizations** appear in discovery, suggestions and job matching.
- **Job routing** is by category and district coverage. Organizations outside either never see the posting.
- **Suggestions are rule-based** (no machine learning, as stated in the proposal scope) and show their reasons.
- **Customers can cancel only OPEN postings.** Postings become EXPIRED after `proposal_deadline` if no proposal was selected.

## 6. Testing Requirements
| Test ID | Scenario | Expected Outcome | Actual Result |
|---|---|---|---|
| W5-T01 | Search Plumbing in Colombo | Only APPROVED orgs with active plumbing service covering Colombo | |
| W5-T02 | Suspended org with matching services | Not returned | |
| W5-T03 | Post job with 2 images | Saved OPEN; suggestions returned ranked | |
| W5-T04 | Customer B opens Customer A's posting detail | 404/403 | |
| W5-T05 | Manager outside district opens matching board | Posting not listed | |
| W5-T06 | Upload disguised script as .png | 422; nothing saved | |

## 7. Saturday – Mentor Review Demonstration (30 January 2027)
1. As Customer, browse categories and filter by district, price and date. Open a verified profile.
2. Post a job with attachments and show the ranked suggestions with their reasons.
3. Log in as a matching Manager and a non-matching Manager, and show the difference on the Job Board.
4. Run `pytest tests/unit/test_suggestions.py apps/marketplace`, then review the Progress Report 1 draft.

## 8. Actual Progress & Mentor Feedback
- **Completed Tasks:** 2 of 19 tasks, all screens on mock data. Another 6 are partly done. See the notes in section 2.
- **Incomplete Tasks:** Everything not ticked in section 2, including all backend, API connection and test tasks
- **Actual Files Created:** Listed beside each task in section 2 (paths are inside `frontend/src/`)
- **Migrations:** None
- **Commit References:** `7bb7f64` and `1b6e1ff` (17 Dec 2026), branch `design-ui`
- **Test Results:** No project tests exist yet. On 23 Dec 2026 the frontend build and lint passed (after `npm install`), and the SQL schema loaded cleanly in a MariaDB test database with 21 tables. It has not been tested on MySQL 8.
- **Screenshots / Evidence:** (To be added)
- **Actual Hours Spent:** (To be recorded by the student)
- **Blockers:** (None)

**Mentor Feedback (30 January 2027):** (To be completed after Saturday review)

**Next Week's Actions:** Submit Progress Report 1 (31 Jan). Proceed to Week 06 – Proposals, Comparison, Selection and Job Lifecycle Core.
