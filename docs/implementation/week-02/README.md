# Week 02 – Organization Registration, Document Verification and Services

[Root README](../../../README.md) | [Master Implementation Plan](../README.md) | Prev: [Week 01](../week-01/README.md) | Next: [Week 03](../week-03/README.md)

## 1. Weekly Information & Objective
- **Week Number:** Week 02
- **Development Month:** Month 01 – Foundation and Workforce
- **Required Modules:** Organization Registration (creates the Manager account), Business Document Upload, Administrator Verification (Approve / Reject / Suspend), Platform Service Categories, Organization Services, Packages and Pricing
- **Saturday Review Date:** 09 January 2027 (originally 19 December 2026)
- **Estimated Effort:** 19 h remaining (UI 2 h · DB 4 h · Backend 8 h · Testing 5 h)
- **Development Status:** In Progress – screens built with mock data; backend not started (checked 23 December 2026)
- **Weekly Objective:** Let a provider organization register, upload its business registration documents, and wait for verification. The Administrator reviews the documents and approves, rejects (with reason) or suspends the organization. Only **verified, active** organizations can configure services that customers will later see.

## 2. Four-Day Development Plan

> **Key:** `[x]` done · 🟡 partly done · `[ ]` not started. A ticked screen is built with mock data; connecting it to the API is a Day 04 task.

### Day 01 – UI Development
- [ ] 🟡 `pages/public/RegisterOrganization.jsx`: a 3-step wizard (1 Organization details → 2 Manager account → 3 Document upload) with inline validation.
  - *Partly done:* `pages/auth/RegisterOrganizationPage.jsx`, built as 4 steps (adds "Services & areas"). **Left:** require the documents, check that the passwords match, and show server errors.
- [ ] 🟡 `pages/manager/OrgProfile.jsx`: verification status banner (Pending / Approved / Rejected with reason / Suspended) and a re-upload option after rejection.
  - *Partly done:* `pages/org/OrgProfilePage.jsx`. The banner always shows "Verified". **Left:** Pending, Rejected and Suspended states, and re-upload.
- [x] `pages/manager/Documents.jsx`: list of uploaded documents with type, filename and status.
  - *Done:* Built as a Documents card inside `OrgProfilePage.jsx`. Its Upload button is not connected yet.
- [ ] 🟡 `pages/manager/Services.jsx`: CRUD table for services and packages, including category, pricing type (fixed / hourly / quote-based), base price, estimated duration and required employees.
  - *Partly done:* `pages/org/OrgServicesPage.jsx` has add, edit, visibility, category, all three pricing types, price, duration and staff. **Left:** a way to mark an item as a package.
- [ ] 🟡 `pages/admin/Verifications.jsx`: queue with an authorized document viewer and Approve / Reject (reason modal) / Suspend buttons.
  - *Partly done:* `AdminOrganizationsPage.jsx` and `AdminOrganizationReviewPage.jsx` have the queue, Approve, Reject with reason, and Suspend. **Left:** the document viewer (the View button does nothing) and a Rejected tab.
- [x] `pages/admin/Categories.jsx`: platform-wide service category CRUD with active toggle.
  - *Done:* `pages/admin/AdminCategoriesPage.jsx`, on mock data.

### Day 02 – Database Development
- [ ] 🟡 **organizations**: `id, name, registration_no (UNIQUE), email, phone, address_line, city, district, description, verification_status (PENDING|APPROVED|REJECTED|SUSPENDED), rejection_reason, verified_by (FK users, null), verified_at, is_active, created_at, updated_at`
  - *Partly done:* In the SQL schema. No Django model or migration yet. It links the manager through `manager_user_id`. It has nowhere to store operating districts, which the registration screen collects.
- [ ] 🟡 Add `users.organization_id` (nullable FK). It is required for MANAGER and EMPLOYEE and is null for CUSTOMER and ADMIN, enforced in `User.clean()` and the serializers.
  - *Partly done:* The SQL schema links users through `organizations.manager_user_id` and `employees.organization_id` instead. **Choose one approach** before creating models.
- [ ] 🟡 **organization_documents**: `id, organization_id (FK), document_type (BR_CERTIFICATE|TAX|ID|OTHER), file (FileField → media/org_documents/), original_name, mime_type, size_bytes, uploaded_at`
  - *Partly done:* In the SQL schema. No Django model or migration yet. It adds a review status per document. It lacks original name, MIME type and size.
- [ ] 🟡 **service_categories**: `id, name (UNIQUE), slug (UNIQUE), description, is_active`
  - *Partly done:* In the SQL schema. No Django model or migration yet. It has no `slug`, which the screens use.
- [ ] 🟡 **services**: `id, organization_id (FK), category_id (FK), name, description, is_package, pricing_type (FIXED|HOURLY|QUOTE), base_price DECIMAL(10,2), estimated_duration_hours DECIMAL(5,2), required_employees SMALLINT UNSIGNED DEFAULT 1, is_active, timestamps`, plus `UNIQUE(organization_id, name)`
  - *Partly done:* In the SQL schema. No Django model or migration yet. It has no `quote` pricing type, and stores duration in minutes instead of hours.
  > `required_employees` and `estimated_duration_hours` feed Business Logic 1 in Week 08.
- [ ] 🟡 Seed 8 categories (Cleaning, Plumbing, Electrical, Garden Maintenance, Painting, Masonry, Pest Control, General Labour) and 4 fictional organizations (2 approved, 1 pending, 1 rejected) with services.
  - *Partly done:* The SQL script inserts 5 categories. **Left:** the other categories and the 4 organizations.

### Day 03 – Backend Development
- [ ] `core/validators.py`: `validate_upload(file, allowed={'application/pdf','image/jpeg','image/png'}, max_mb=5)`. It checks real MIME type with `python-magic` or file signature bytes (not just the extension), enforces the size limit, and renames to a random UUID.
- [ ] `apps/organizations/views.py`:
  - `POST /api/v1/organizations/register/`: in one `transaction.atomic()`, creates the Organization (PENDING), the MANAGER user and the documents. Any failure rolls back everything.
  - `GET/PATCH /organizations/me/` (Manager), `POST /organizations/me/documents/`
  - Admin: `GET /admin/organizations/?status=`, `POST /admin/organizations/{id}/approve|reject|suspend|reactivate/`
  - `GET /organizations/documents/{id}/download/`, a protected stream (Admin or the owning org's Manager only). Media is **not** served publicly.
- [ ] `apps/catalog/views.py`: Admin category CRUD. Manager service CRUD is scoped to `request.user.organization` (see `core/mixins.py OrganizationScopedQuerysetMixin`).
- [ ] Gate: Managers of non-APPROVED organizations get 403 on service creation and later modules (`IsVerifiedOrganizationManager` permission).
- [ ] Safe delete: categories in use and services with bookings are deactivated, not deleted.

### Day 04 – Integration and Testing
- [ ] Wire the wizard, verification queue and services screens to the API.
- [ ] Write `apps/organizations/tests/` and `apps/catalog/tests/`.
- [ ] Test: a renamed `.exe → .pdf` upload, a 10 MB upload, and Manager A editing Manager B's service (IDOR).
- [ ] Update the ER diagram (`database/er/`) and this README.

## 3. Suggested File Names & Complete Paths
```
backend/apps/organizations/(models.py, serializers.py, views.py, urls.py, tests/)
backend/apps/catalog/(models.py, serializers.py, views.py, urls.py, tests/)
backend/core/(validators.py, mixins.py)
frontend/src/pages/public/RegisterOrganization.jsx
frontend/src/pages/manager/(OrgProfile.jsx, Documents.jsx, Services.jsx)
frontend/src/pages/admin/(Verifications.jsx, Categories.jsx)
frontend/src/components/(FileUpload.jsx, StatusBadge.jsx, ConfirmDialog.jsx)
```

## 4. File-to-File Execution Flow (Admin Approves an Organization)
```
pages/admin/Verifications.jsx -> api/organizations.js approve(id) (POST + CSRF)
  -> apps/organizations/views.py ApproveOrganizationView (IsPlatformAdmin)
  -> transaction.atomic(): select_for_update() on organization -> status must be PENDING or REJECTED (after re-upload)
  -> sets APPROVED, verified_by, verified_at -> creates Notification for Manager (stub until Week 09)
  -> JSON -> queue refreshes; Manager's banner turns green on next load
```

## 5. Business Rules
- **Verification before operation:** customers never see PENDING, REJECTED or SUSPENDED organizations, and their Managers cannot publish services or quote.
- **Rejection needs a reason** that the Manager can see. The Manager can re-upload, which puts the organization back to PENDING.
- **Suspension** hides the organization at once. Existing jobs stay visible to the parties involved.
- **Uploaded documents are private:** they are served only through an authorized view.

## 6. Testing Requirements
| Test ID | Scenario | Expected Outcome | Actual Result |
|---|---|---|---|
| W2-T01 | Register organization with valid PDF | Org PENDING + Manager user + document saved atomically | |
| W2-T02 | Upload `.exe` renamed to `.pdf` | 422 rejected; nothing saved (full rollback) | |
| W2-T03 | Pending-org Manager creates a service | HTTP 403 | |
| W2-T04 | Admin rejects without reason / with reason | 422 / REJECTED + reason visible to Manager | |
| W2-T05 | Manager A updates Manager B's service | HTTP 404/403 (scoped queryset) | |
| W2-T06 | Customer requests a document download URL | HTTP 403 | |

## 7. Saturday – Mentor Review Demonstration (09 January 2027)
1. Register a new organization with documents through the wizard.
2. As Admin, open the document in the protected viewer, reject it with a reason, have the Manager re-upload, and approve.
3. As the approved Manager, create one fixed-price service and one package with `required_employees = 2`.
4. Show a pending-org Manager blocked from adding services.
5. Run `python manage.py test apps.organizations apps.catalog`.

## 8. Actual Progress & Mentor Feedback
- **Completed Tasks:** 2 of 21 tasks, all screens on mock data. Another 10 are partly done. See the notes in section 2.
- **Incomplete Tasks:** Everything not ticked in section 2, including all backend, API connection and test tasks
- **Actual Files Created:** Listed beside each task in section 2 (paths are inside `frontend/src/`)
- **Migrations:** None
- **Commit References:** `7bb7f64` and `1b6e1ff` (17 Dec 2026), branch `design-ui`
- **Test Results:** No project tests exist yet. On 23 Dec 2026 the frontend build and lint passed (after `npm install`), and the SQL schema loaded cleanly in a MariaDB test database with 21 tables. It has not been tested on MySQL 8.
- **Screenshots / Evidence:** (To be added)
- **Actual Hours Spent:** (To be recorded by the student)
- **Blockers:** (None)

**Mentor Feedback (09 January 2027):** (To be completed after Saturday review)

**Next Week's Actions:** Proceed to Week 03 – Employees, Skills, Availability and Leave.
