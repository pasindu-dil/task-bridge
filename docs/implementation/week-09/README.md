# Week 09 – Business Logic 2: Job Progress, Invoicing, Simulated Payments and Notifications

[Root README](../../../README.md) | [Master Implementation Plan](../README.md) | Prev: [Week 08](../week-08/README.md) | Next: [Week 10](../week-10/README.md)

## 1. Weekly Information & Objective
- **Week Number:** Week 09
- **Development Month:** Month 03 – Lifecycle, Reports and Completion
- **Required Modules:** Employee Job Progress Updates, Customer Completion Confirmation, Automatic Invoice Generation, Simulated Payment Module (full / partial), Outstanding Balance, Automatic Job Closure (proposal §6.3 Rule 2 c–f), In-App Notifications, Basic Employee Payment Records
- **Saturday Review Date:** 27 February 2027 (originally 06 February 2027)
- **Estimated Effort:** 27 h remaining (UI 3 h · DB 4 h · Backend 9 h · Testing 5 h · Interim Report 6 h)
- **Development Status:** In Progress – screens built with mock data; backend not started (checked 23 December 2026)
- **Weekly Objective:** Take every job from ASSIGNED to CLOSED automatically and consistently. Employees report progress, the customer confirms completion, an invoice is generated from the agreed price, simulated payments are validated against the invoice, and the job closes when it is fully paid. Every important change notifies the right people.

> **Milestone:** the **IT5106 Interim Report is due 28 February 2027**, the day after this review. It covers Weeks 01–09, including both automated business rules, and explains that Weeks 10–12 finish by 20 March.

## 2. Four-Day Development Plan

> **Key:** `[x]` done · 🟡 partly done · `[ ]` not started. A ticked screen is built with mock data; connecting it to the API is a Day 04 task.

### Day 01 – UI Development
- [ ] 🟡 `pages/employee/MyJobs.jsx` v2 + `JobDetail.jsx`: **Start Job** (ASSIGNED → IN_PROGRESS), progress notes, and **Mark Work Done** (sends a completion request to the customer). The page links to clock-in for that job's shift.
  - *Partly done:* `EmployeeJobsPage.jsx` has Start job and Mark as completed. **Left:** progress notes, clock-in link and detail page. **Fix:** the employee button completes the job directly; the customer must confirm it.
- [ ] 🟡 `pages/customer/JobTracking.jsx` v2: live progress notes, **Confirm Completion** or **Raise Dispute**, and an invoice card with **Pay**.
  - *Partly done:* `BookingDetailPage.jsx` has Confirm completion, Report a problem and Pay. **Left:** progress notes.
- [ ] 🟡 `pages/customer/Pay.jsx`: simulated payment form with method (CARD_SIMULATED / BANK_TRANSFER_SIMULATED / CASH_RECORDED), amount (defaults to the outstanding balance), and simulated card fields with **format-only validation and nothing stored**. It shows a receipt afterwards.
  - *Partly done:* `features/finance/components/PaymentDialog.jsx` covers card, bank transfer and cash. **Left:** partial amounts, card format checks and a receipt.
- [ ] 🟡 `pages/customer/Invoices.jsx` and `Transactions.jsx`. `pages/manager/Invoices.jsx` (list with status and balance, record cash payment).
  - *Partly done:* `CustomerPaymentsPage.jsx` and `pages/org/FinancePage.jsx` list invoices and transactions. **Left:** outstanding balance per invoice and recording a cash payment.
- [ ] 🟡 `pages/manager/EmployeePayments.jsx`: record basic payments per employee and period, prefilled from attendance hours × hourly rate.
  - *Partly done:* "Employee payments" tab in `FinancePage.jsx`. **Left:** the form to record a payment. **Remove** the EPF deductions here and in `EmployeePaymentsPage.jsx`; statutory payroll is out of scope in the proposal.
- [ ] 🟡 `components/NotificationBell.jsx`: unread count, dropdown and mark-as-read. It polls every 30 s (no websockets; offline-friendly).
  - *Partly done:* Bell link in `DashboardLayout.jsx` and a full `NotificationsPage.jsx` with mark-as-read. **Left:** dropdown, live count and 30 s refresh.

### Day 02 – Database Development
- [ ] 🟡 **invoices**: `id, invoice_number (UNIQUE), booking_id (UNIQUE FK), organization_id (FK), customer_id (FK), subtotal DECIMAL(10,2), tax_amount DECIMAL(10,2) DEFAULT 0, total_amount DECIMAL(10,2), amount_paid DECIMAL(10,2) DEFAULT 0, balance_due DECIMAL(10,2), status (ISSUED|PARTIALLY_PAID|PAID|VOID), issued_at, due_date, timestamps`
  - *Partly done:* In the SQL schema. No Django model or migration yet. It calculates the total and points to a booking **or** a job posting. The balance is not stored, so calculate it from payments.
- [ ] 🟡 **payments**: `id, payment_reference (UNIQUE), invoice_id (FK), payer_id (FK users), amount DECIMAL(10,2), method, status (SUCCESS|FAILED), simulated_card_last4 (nullable), idempotency_key (UNIQUE), recorded_by (FK users), paid_at, notes`
  - *Partly done:* In the SQL schema. No Django model or migration yet. It lacks `idempotency_key`, `payer_id` and `recorded_by`. It has a `refunded` status, but refunds are out of scope.
- [ ] 🟡 **notifications**: `id, user_id (FK), type, title, message, link_url, booking_id (nullable FK), is_read, created_at`, plus an index on `(user_id, is_read, created_at)`
  - *Partly done:* In the SQL schema. No Django model or migration yet. It lacks `link_url`. The index is included.
- [ ] 🟡 **employee_payments**: `id, employee_id (FK), organization_id (FK), period_start, period_end, hours_worked DECIMAL(6,2), hourly_rate DECIMAL(10,2), gross_amount DECIMAL(10,2), paid_on, method, recorded_by (FK users), notes, UNIQUE(employee_id, period_start, period_end)`
  - *Partly done:* In the SQL schema. No Django model or migration yet. It records an amount per payment, without the pay period, hours or rate used in this plan.
- [ ] Add to the organization settings: `invoice_on_completion` = `AUTO` (default) or `MANAGER_CONFIRM`. This implements the proposal's "subject to the organization's confirmation rule".

### Day 03 – Backend Development
- [ ] **`business_rules/invoicing.py`**: `generate_invoice(booking) -> Invoice` runs only when the booking is COMPLETED. The total comes from `booking.agreed_price`, which holds the accepted proposal or package price. It is idempotent: a second call returns the existing invoice (UNIQUE booking_id). It then transitions the booking COMPLETED → INVOICED as SYSTEM.
- [ ] **`business_rules/payments.py`**: `record_payment(invoice, amount, method, payer, idempotency_key)`:
  - Runs in `transaction.atomic()` with `select_for_update()` on the invoice.
  - Rejects `amount <= 0`, `amount > balance_due` (no overpayment) and payments on VOID or PAID invoices. A duplicate `idempotency_key` returns the original payment.
  - Simulated outcome: a test card number ending `0002` returns FAILED, so failures can be demonstrated.
  - Updates `amount_paid`, `balance_due`, and status PARTIALLY_PAID or PAID.
  - When the invoice is PAID: transition INVOICED → PAID → **CLOSED** (SYSTEM), mark assignments COMPLETED, and set linked shifts to COMPLETED.
- [ ] **`apps/notifications/services.py`**: `notify(user, type, title, message, booking=None)`. Replace the Week 06–08 stubs. Trigger it on new booking, proposal selected, accepted or rejected, assigned, in progress, completion requested, invoice issued, payment received, job closed, leave decided, and allocation shortage.
- [ ] Endpoints: `POST /jobs/{id}/start/`, `POST /jobs/{id}/progress-notes/`, `POST /jobs/{id}/request-completion/` (Employee), `POST /bookings/{id}/confirm-completion/` and `/dispute/` (Customer), `POST /invoices/{id}/pay/`, `GET /invoices/mine/`, `GET /notifications/`, `POST /notifications/{id}/read/`, plus employee-payment CRUD (Manager).

### Day 04 – Integration and Testing
- [ ] **Unit tests:** `test_invoicing.py` (total, idempotency, wrong state) and `test_payments.py` (partial → partial → paid → auto-close, overpayment, duplicate key, failed simulation, concurrent double pay).
- [ ] **End-to-end tests** `tests/e2e/test_bp1_job_posting.py` and `test_bp2_direct_booking.py` run from posting or booking all the way to CLOSED.
- [ ] Draw the **sequence diagram** for Business Logic 2 and finalize the state diagram.
- [ ] Finish the **Interim Report** (requirements, design diagrams, implementation progress, test evidence, and the plan for March–July).
- [ ] Update this README.

## 3. Suggested File Names & Complete Paths
```
backend/business_rules/(invoicing.py, payments.py)
backend/apps/billing/(models.py: Invoice, Payment; views.py; serializers.py; urls.py; tests/)
backend/apps/notifications/(models.py, services.py, views.py, urls.py)
backend/apps/workforce/(models.py: EmployeePayment; views_payments.py)
backend/tests/unit/(test_invoicing.py, test_payments.py)
backend/tests/e2e/(test_bp1_job_posting.py, test_bp2_direct_booking.py)
frontend/src/pages/employee/(MyJobs.jsx, JobDetail.jsx)
frontend/src/pages/customer/(JobTracking.jsx, Pay.jsx, Invoices.jsx, Transactions.jsx)
frontend/src/pages/manager/(Invoices.jsx, EmployeePayments.jsx)
frontend/src/components/NotificationBell.jsx
docs/diagrams/bl2_lifecycle_payment_sequence.drawio
docs/reports/interim_report.docx
```

## 4. File-to-File Execution Flow (Completion → Invoice → Payment → Close)
```
employee/JobDetail.jsx "Mark Work Done" -> POST /jobs/{id}/request-completion/ -> notify(customer)
customer/JobTracking.jsx "Confirm Completion" -> POST /bookings/{id}/confirm-completion/
  -> job_lifecycle.transition(IN_PROGRESS -> COMPLETED, CUSTOMER)
  -> invoicing.generate_invoice() (if AUTO) -> transition(COMPLETED -> INVOICED, SYSTEM) -> notify(customer, manager)
customer/Pay.jsx -> POST /invoices/{id}/pay/ (+ CSRF + idempotency_key)
  -> payments.record_payment(): atomic + select_for_update(invoice) -> validate -> INSERT payments
  -> invoice PAID? -> transition(INVOICED -> PAID -> CLOSED, SYSTEM) -> notify(all parties)
  -> JSON { payment_reference, balance_due, job_status } -> receipt
```

## 5. Business Rules (Proposal §6.3 – Rule 2)
- **c) Notifications** go to the customer and organization on every important status change (in-app only).
- **d) Invoice on completion,** following the organization's confirmation rule. The total comes from the accepted proposal or package price.
- **e) Payments are validated against the invoice total.** Overpayment is impossible, the balance is recalculated on the server, and duplicate submissions are idempotent.
- **f) Automatic closure** happens when completion is confirmed and the balance is zero.
- **Payments are simulated:** no real gateway, and no card data is stored except the last 4 digits for display.

## 6. Testing Requirements
| Test ID | Scenario | Expected Outcome | Actual Result |
|---|---|---|---|
| W9-T01 | Customer confirms completion (AUTO rule) | Invoice created with agreed price; job INVOICED | |
| W9-T02 | Pay 40% then 60% | PARTIALLY_PAID → PAID; job auto CLOSED; history rows complete | |
| W9-T03 | Pay more than balance | 422; no payment row | |
| W9-T04 | Same payment submitted twice (same key) | One payment only | |
| W9-T05 | Simulated failing card | Payment FAILED; balance unchanged; job stays INVOICED | |
| W9-T06 | Employee of another org starts this job | 403 | |
| W9-T07 | BP1 & BP2 end-to-end tests | Both reach CLOSED with consistent invoice/payment/history | |

## 7. Saturday – Mentor Review Demonstration (27 February 2027)
1. As Employee, start the job, add a progress note and mark the work done. Show the customer's notification.
2. As Customer, confirm completion, see the auto-generated invoice, and make a partial and then a final payment. Show the job auto-closing.
3. Show the overpayment block and a failed simulated card.
4. As Manager, record an employee payment from attendance hours.
5. Run the unit tests and the two business-process end-to-end tests live.
6. Review the Interim Report before the **28 February 2027** submission.

## 8. Actual Progress & Mentor Feedback
- **Completed Tasks:** None fully complete. 10 of 20 tasks are partly done. See the notes in section 2.
- **Incomplete Tasks:** Everything not ticked in section 2, including all backend, API connection and test tasks
- **Actual Files Created:** Listed beside each task in section 2 (paths are inside `frontend/src/`)
- **Migrations:** None
- **Commit References:** `7bb7f64` and `1b6e1ff` (17 Dec 2026), branch `design-ui`
- **Test Results:** No project tests exist yet. On 23 Dec 2026 the frontend build and lint passed (after `npm install`), and the SQL schema loaded cleanly in a MariaDB test database with 21 tables. It has not been tested on MySQL 8.
- **Screenshots / Evidence:** (To be added)
- **Actual Hours Spent:** (To be recorded by the student)
- **Blockers:** (None)

**Mentor Feedback (27 February 2027):** (To be completed after Saturday review)

**Next Week's Actions:** Submit the Interim Report (28 Feb). Proceed to Week 10 – Reviews, Complaints and MIS Reports.
