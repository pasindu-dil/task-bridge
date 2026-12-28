# Week 11 – Integration, Security Testing and User Evaluation

[Root README](../../../README.md) | [Master Implementation Plan](../README.md) | Prev: [Week 10](../week-10/README.md) | Next: [Week 12](../week-12/README.md)

## 1. Weekly Information & Objective
- **Week Number:** Week 11
- **Development Month:** Month 03 – Lifecycle, Reports and Completion
- **Required Modules:** Full Cross-Role Integration Testing, Business Process 3 End-to-End Test, Access-Control & Security Hardening (RBAC, IDOR, CSRF, validation, uploads), Allocation Scenario Evaluation, Sample-User Evaluation (SUS + task checklist), Responsive UI Polish
- **Saturday Review Date:** 13 March 2027 (originally 20 February 2027)
- **Estimated Effort:** 22 h (UI polish 4 h · DB audit 3 h · Security/backend 7 h · Testing & evaluation 8 h)
- **Development Status:** Planned (Not Started) (checked 23 December 2026)
- **Weekly Objective:** Prove the system is correct and safe. Run the three business processes end to end across all four roles, attack every role boundary, measure the allocation logic against expected results, and collect the first anonymized sample-user evaluation.

## 2. Four-Day Development Plan

> **Key:** `[x]` done · 🟡 partly done · `[ ]` not started. A ticked screen is built with mock data; connecting it to the API is a Day 04 task.

### Day 01 – UI Development
- [ ] Audit every page at desktop (1366 px), tablet (768 px) and mobile (390 px) widths in Chrome, Edge and Firefox.
- [ ] Add consistent loading, empty and error states. Every form shows field-level server validation errors.
- [ ] Polish `Forbidden403.jsx` and `NotFound404.jsx`. On a 401, the session-expired handler redirects to login.
- [ ] Confirm zero console errors and zero external network requests with Wi-Fi off.

### Day 02 – Database Development
- [ ] Do a fresh build: drop the DB, run `python manage.py migrate`, then `seed_demo`. It must finish with zero errors.
- [ ] Audit all FKs, UNIQUE constraints (email, registration_no, job_reference, invoice_number, payment_reference, idempotency_key, proposal per org, review per booking, assignment per employee per job), and CHECK constraints.
- [ ] Export `database/schema_export.sql` (`mysqldump --no-data`) and update the ER diagram (22 tables, or 21 if decision 2 keeps complaints in `reviews`). Write the **data dictionary**.
- [ ] Confirm all demo data is synthetic (Faker, `.local` emails, fictitious companies and documents), in line with Sri Lanka PDPA No. 9 of 2022.

### Day 03 – Backend Development (Security Audit)
- [ ] Write a script `tests/api/test_permission_matrix.py`. It loops over **every URL pattern × every role (+ anonymous)** and asserts the expected 200/201, 401, 403 or 404. The matrix itself is documented in `docs/testing/access_control_matrix.md`.
- [ ] Write IDOR tests for every detail endpoint (bookings, postings, proposals, invoices, payments, documents, employees, leave, shifts, reports).
- [ ] Settings hardening (`local.py` and a `prod-like` check): `DEBUG=False` run test, `SESSION_COOKIE_HTTPONLY`, `CSRF` on all unsafe methods, `X_FRAME_OPTIONS=DENY`, password validators, and no stack traces in API responses.
- [ ] Input tests: SQL-injection-style strings in search and filters (the ORM parameterizes them), XSS payloads in descriptions (React escapes them; confirm there is no `dangerouslySetInnerHTML`), oversized and disguised uploads, and negative or huge amounts.
- [ ] Concurrency re-check: double booking select, double payment, and parallel allocation.
- [ ] Fix all defects found and log them in `docs/testing/defect_log.md`.

### Day 04 – Integration, Testing and Evaluation
- [ ] `tests/e2e/test_bp3_workforce.py`: register employees → skills → availability → leave request and approval → manual and auto shifts → assignment → attendance → reports.
- [ ] Run the whole suite: `pytest` (unit + api + e2e), and record pass/fail counts and coverage (`pytest --cov`).
- [ ] **Allocation evaluation:** run the 6+ prepared scenarios and record the agreement rate between system and expected allocations, with explanations for any differences, in `docs/evaluation/allocation_results.md`.
- [ ] **Sample-user evaluation (first round):** 4–8 participants covering all 4 roles, with informed consent and anonymized IDs (P1, P2…). Each completes a role task checklist (e.g. "post a job and select a proposal", "approve leave and schedule a shift") and then the **SUS questionnaire**. Record task success, time and SUS score in `docs/evaluation/`.
- [ ] Record all results in `docs/testing/test_case_register.md` (ID, objective, preconditions, steps, input, expected, actual, status), following proposal §8.5.

## 3. Suggested File Names & Complete Paths
```
backend/tests/api/test_permission_matrix.py
backend/tests/api/test_idor.py
backend/tests/e2e/test_bp3_workforce.py
database/schema_export.sql
database/er/taskbridge_er.drawio (+ PNG)
docs/testing/(test_plan.md, test_case_register.md, access_control_matrix.md, defect_log.md)
docs/evaluation/(sus_results.md, task_checklist.md, allocation_results.md, consent_form_template.md)
docs/requirements/data_dictionary.md
```

## 4. File-to-File Execution Flow (Security Boundary Check)
```
Tampered / cross-role request (Postman or test client)
  -> Django CsrfViewMiddleware (unsafe methods without token -> 403)
  -> DRF SessionAuthentication (no/expired session -> 401)
  -> permission_classes (wrong role -> 403)
  -> OrganizationScopedQuerysetMixin / owner filter (other org's/customer's object -> 404)
  -> serializer validation (bad input -> 400/422) -> business_rules (illegal state -> 409)
  -> consistent JSON error envelope from core/exceptions.py
```

## 5. Business Rules & Security Verification
- Server-side authorization and validation **cannot be bypassed** by forged API calls or edited front-end state.
- Concurrent requests for the same resource (booking selection, payment, allocation) **never** produce duplicates or double-booked employees.
- Evaluation participants stay anonymous and give consent. Only measured results are reported (proposal §8.6).

## 6. Testing Requirements
| Test ID | Scenario | Expected Outcome | Actual Result |
|---|---|---|---|
| W11-T01 | Full `pytest` suite | 100% pass; coverage recorded | |
| W11-T02 | Permission matrix (all endpoints × 5 actor types) | Every cell matches the documented expectation | |
| W11-T03 | IDOR attempts on all detail endpoints | 403/404, never another user's data | |
| W11-T04 | Disguised upload, XSS & SQLi payloads | Blocked / safely escaped | |
| W11-T05 | BP1, BP2, BP3 end-to-end tests | All pass | |
| W11-T06 | Allocation scenarios | Agreement rate recorded with explanation | |
| W11-T07 | Sample-user evaluation | SUS score + task completion rates recorded with consent | |
| W11-T08 | Offline check across 4 roles | 0 external requests | |

## 7. Saturday – Mentor Review Demonstration (13 March 2027)
1. Run the full test suite live and show the coverage report.
2. Demonstrate CSRF rejection, a cross-role 403 and an IDOR 404 in Postman.
3. Present the access-control matrix, defect log, allocation evaluation and SUS results.
4. Show the UI fixes made from evaluation feedback.

## 8. Actual Progress & Mentor Feedback
- **Completed Tasks:** (None yet)
- **Incomplete Tasks:** All Day 01–04 tasks above
- **Actual Files Created / Migrations / Commits / Test Results / Evidence / Actual Hours:** (To be recorded)
- **Blockers:** (None)

**Mentor Feedback (13 March 2027):** (To be completed after Saturday review)

**Next Week's Actions:** Proceed to Week 12 – Final Integration and Complete Demonstration.
