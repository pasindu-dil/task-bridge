# Week 12 – Final Integration, Documentation and Complete Demonstration

[Root README](../../../README.md) | [Master Implementation Plan](../README.md) | Prev: [Week 11](../week-11/README.md)

## 1. Weekly Information & Objective
- **Week Number:** Week 12
- **Development Month:** Month 03 – Lifecycle, Reports and Completion
- **Required Modules:** Final Cross-Role Integration, Complete Demo Dataset (`seed_demo`), Documentation & Diagram Alignment (Use Case, Activity ×3, Sequence ×2, State, Class, ER/3NF), End-to-End Demonstration
- **Saturday Review Date:** 20 March 2027 (originally 27 February 2027)
- **Estimated Effort:** 14 h (UI 3 h · DB 3 h · Backend cleanup 4 h · Testing & rehearsal 4 h)
- **Development Status:** Planned (Not Started) (checked 23 December 2026)
- **Weekly Objective:** Package all 12 weeks into a clean, repeatable offline build that anyone can start from the README. Align every diagram with the real code and schema, and deliver a full demonstration of the three business processes and two automated rules across all four roles.

## 2. Four-Day Development Plan

> **Key:** `[x]` done · 🟡 partly done · `[ ]` not started. A ticked screen is built with mock data; connecting it to the API is a Day 04 task.

### Day 01 – UI Development
- [ ] Do a final visual consistency pass across the Customer, Manager, Employee and Admin layouts (spacing, colours, button styles, status badge colours matching the state diagram).
- [ ] Check print layouts for invoices, payment receipts and MIS reports.
- [ ] Confirm zero JavaScript console errors and no missing local assets. Run `npm run build` and test the production build once with `vite preview`.

### Day 02 – Database Development
- [ ] Finalize `seed_demo` so that one command (`python manage.py seed_demo --password=...`) builds a rich, PDPA-safe dataset:
  - 1 Admin, 4 organizations (2 approved, 1 pending, 1 suspended), 3 Managers, 25 Employees with skills, availability, leave and shifts, and 10 Customers
  - Job postings with proposals, direct bookings in **every** lifecycle state, invoices and payments (partial and full), reviews, complaints and disputes, and notifications
  - About 3 months of history, so all 4 MIS reports have meaningful charts
- [ ] Verify the ER diagram and 3NF schema in `database/er/` match the Django models and `schema_export.sql` **1-to-1**. Finalize the data dictionary.

### Day 03 – Backend Development
- [ ] Remove debug code (`print`, `pdb`, temporary endpoints, commented-out blocks) and run `ruff`/`flake8` and `eslint` clean.
- [ ] Set up logging to `backend/logs/` (gitignored), with no stack traces sent to clients.
- [ ] Verify that `.env`, `media/`, `logs/`, `.venv/`, `node_modules/` and `dist/` are gitignored and that no secrets are in the Git history.
- [ ] Write the root `README.md` setup guide, tested on a clean copy: prerequisites → `docker compose up -d` → venv + pip → `migrate` → `seed_demo` → `runserver` → `npm install && npm run dev` → demo logins.

### Day 04 – Integration and Testing
- [ ] Re-run the full test suite after cleanup and record the final counts and coverage.
- [ ] Do a **timed rehearsal (≤ 25 min)** of the 7-step demo below with Wi-Fi off.
- [ ] Update the root README, this master plan and all 12 weekly READMEs, **recording only verified completed work, actual test results and actual hours.**
- [ ] Draft **Progress Report 2** (due 4 April 2027) and include anything the Interim Report listed as unfinished.

## 3. Suggested File Names & Complete Paths
```
README.md                                   # tested setup + demo logins + run tests
backend/seed/management/commands/seed_demo.py
database/(schema_export.sql, er/, queries/mis_reports.sql)
docs/diagrams/(use_case.drawio, bp1/bp2/bp3_activity.drawio, bl1/bl2_sequence.drawio,
               job_lifecycle_state.drawio, class_diagram.drawio)
docs/requirements/(user_stories.md, data_dictionary.md)
docs/testing/(test_plan.md, test_case_register.md, defect_log.md)
docs/evaluation/(sus_results.md, allocation_results.md)
docs/progress/progress_report_2.md
docs/meetings/supervisor_log.md
```

## 4. File-to-File Execution Flow (Complete End-to-End Demonstration)
1. **admin/** verifies a newly registered organization → **manager/** configures services and registers employees with skills.
2. **employee/** submits availability and leave → **manager/** approves leave, creates manual shifts (conflict blocked), and generates an automated schedule. *(Business Process 3)*
3. **customer/** posts a job → organizations quote → the customer compares and selects → **manager/** accepts → job reference created. *(Business Process 1)*
4. **Business Logic 1** auto-allocates skilled, least-loaded, available employees, shows a shortage case, and the Manager overrides one.
5. **customer/** books another service directly into a free slot → **manager/** accepts → auto-allocation. *(Business Process 2)*
6. **employee/** starts the job and updates progress → **customer/** confirms → **Business Logic 2** issues the invoice → simulated partial and full payment → job auto-closes → review submitted.
7. **manager/** and **admin/** open the 4 MIS reports with live figures, and the Admin resolves a dispute and checks platform activity.

## 5. Business Rules
All preserved rules must hold **at the same time in one live offline database**: verification before operation, organization data isolation, hard-conflict-free scheduling, skill/availability/workload allocation with override, the role-checked job state machine with full history, unique job references, server-computed prices and invoices, validated, idempotent, non-overpayable simulated payments, automatic closure, one review per job, and real-database MIS reports.

## 6. Testing Requirements
| Test ID | Scenario | Expected Outcome | Actual Result |
|---|---|---|---|
| W12-T01 | Fresh `migrate` + `seed_demo` on empty MySQL | Zero errors; all demo logins work | |
| W12-T02 | Full `pytest` suite after cleanup | 100% pass | |
| W12-T03 | 7-step walkthrough with Wi-Fi OFF | Succeeds end to end; 0 external requests | |
| W12-T04 | Diagrams vs code/schema audit | Every table, state and transition matches | |
| W12-T05 | Root & weekly README audit | Status, file lists, hours and results accurate | |

## 7. Saturday – Mentor Review Demonstration (20 March 2027)
1. Turn Wi-Fi off and start MySQL, Django and React from the README instructions.
2. Run the full 7-step end-to-end demonstration across all four roles.
3. Show the test suite run, the MySQL schema and history tables, and the GitHub commit history.
4. Agree the plan from 21 March to July (progress reports, second evaluation round, user manuals, Final Report).

## 8. Actual Progress & Mentor Feedback
- **Completed Tasks:** (None yet)
- **Incomplete Tasks:** All Day 01–04 tasks above
- **Actual Files Created / Migrations / Commits / Test Results / Evidence / Actual Hours:** (To be recorded)
- **Blockers:** (None)

**Mentor Feedback (20 March 2027):** (To be completed after final Saturday review)

**Next Week's Actions:** Use 21 March – 3 April to finish anything that slipped. Continue with progress reports (4 Apr, 9 May, 13 Jun 2027), the second evaluation round, the role user manuals, and Final Project Report (22 Jul 2027) and Viva preparation.
