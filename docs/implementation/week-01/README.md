# Week 01 – Authentication, 4-Role Access Control and User Management

[Root README](../../../README.md) | [Master Implementation Plan](../README.md) | Next: [Week 02](../week-02/README.md)

## 1. Weekly Information & Objective
- **Week Number:** Week 01
- **Development Month:** Month 01 – Foundation and Workforce
- **Required Modules:** Project scaffolding (Django + DRF + React/Vite + MySQL), Custom User Model with 4 roles (Customer, Organization Manager, Employee, Platform Administrator), Session Authentication + CSRF, Role-Protected Routes and API Permissions, Role Landing Dashboards, Administrator User Management
- **Saturday Review Date:** 02 January 2027 (originally 12 December 2026)
- **Estimated Effort:** 26 h remaining (UI 3 h · Setup fixes 2 h · DB 4 h · Backend 7 h · Testing 4 h · Django/DRF learning 6 h)
- **Development Status:** In Progress – screens built with mock data; login backend started but not working yet (checked 29 December 2026)
- **Weekly Objective:** Build a working offline skeleton in which all four roles sign in through one shared login, land on their own dashboards, and cannot reach another role's pages or API endpoints. The Administrator can create, edit, suspend and reactivate user accounts.

> **Milestone this week:** fill in the **Scope Self-Evaluation Form**, get the supervisor's signature at the 2 January review, and upload it by **3 January 2027**. Agree the four decisions in the [master plan](../README.md#10-decisions-needed-by-2-january-2027) first, because they change the table count and the login code.

## 2. Four-Day Development Plan

> **Key:** `[x]` done · 🟡 partly done · `[ ]` not started. A ticked screen is built with mock data; connecting it to the API is a Day 04 task.

### Fix the Login Branch First (new, 29 December)
Checked on commit `05d048b` by running the code with Django 6.1.4 and a test database. These are repairs to work already counted below, so they are not extra tasks in the totals.

1. **Register crashes.** In `RegisterSerializer`, `read_only_fields = ("id")` is a plain string. Write `("id",)`.
2. **Register would save an empty password and an empty role.** `password` is not in the serializer's `fields`, and nothing sets the role. Add `password` (write-only), run `validate_password`, save with `create_user()`, and force the role to `customer`.
3. **Login crashes.** `LoginSerializer` extends `ModelSerializer`, although it is written for `TokenObtainPairSerializer`. The fix depends on decision 3 (session or JWT).
4. **No user manager.** `User` needs a manager based on `BaseUserManager` with `create_user()` and `create_superuser()`. Without it, `authenticate()` and `createsuperuser` both fail.
5. **Suspended users are not blocked.** Django checks `is_active`, but the model only has `status`. Make `is_active` true only when `status` is `active`.
6. **`DEBUG=off` still turns debug on**, because any non-empty text counts as true. Use `os.getenv("DEBUG", "").lower() in ("1", "true", "on")`.
7. **The database settings do not match.** `compose.yml` creates `task_bridge`, but `.env.example` uses `taskbridge`. Inside Docker the port must be 3306; 3309 is only for connecting from the host computer.
8. **Branches.** Merge this branch and `design-ui` into `dev`. Use names without `&` from now on (for example `feature/auth`), because `&` breaks unquoted terminal commands.

### Setup Fixes – Do These First
- [ ] Commit an up-to-date `package-lock.json` and remove it from `frontend/.gitignore`. `npm ci` fails today because Tailwind and React Router are missing from the lock file.
- [ ] Use Node 22.22 or later. React Router 8 needs it, so the Node 20 in the original plan is too old. (The Docker image already uses Node 24.)
- [ ] 🟡 In `backend/requirements.txt`, replace `psycopg` and `psycopg-binary` (PostgreSQL) with `mysqlclient`, and add `djangorestframework`, `django-filter`, `faker` and `pytest-django`. Add the system packages `mysqlclient` needs to `backend/Dockerfile`.
  - *Partly done (login branch):* `mysqlclient`, Django REST Framework and the Dockerfile packages. **Left:** `django-filter`, `faker`, `pytest-django`, and pinned versions (`Django>=5.2,<5.3`).
- [ ] 🟡 In `compose.yml`, pin the image to MySQL 8, use the database name `taskbridge`, and fix the port. MySQL listens on 3308, but the file publishes 3306.
  - *Partly done (login branch):* the port is fixed. **Left:** pin MySQL 8 and use one database name.
- [ ] 🟡 Move `SECRET_KEY` out of `settings.py` into `.env`, and generate a new one because the current key is in Git history.
  - *Partly done (login branch):* the key is read from `.env`. **Left:** confirm that `.env` holds a newly generated key.
- [ ] Remove `/docs` from `.gitignore`, so the plans, diagrams and test evidence are saved in GitHub.

### Day 01 – UI Development
- [ ] 🟡 Scaffold `frontend/` with Vite + React + Tailwind. Configure `vite.config.js` to proxy `/api` to `http://127.0.0.1:8000`.
  - *Partly done:* Vite, React and Tailwind are set up. **Left:** the `/api` proxy in `vite.config.js`.
- [ ] Create `src/api/client.js`. It reads the `csrftoken` cookie, sends `X-CSRFToken` on POST/PUT/PATCH/DELETE, sends credentials, and normalizes `{ success, data, errors }`.
- [ ] Create `src/auth/AuthContext.jsx` (calls `GET /api/v1/auth/me/`), `ProtectedRoute.jsx` and `RoleRoute.jsx` (redirect to `/403`).
- [ ] 🟡 Create public pages: `pages/public/Home.jsx`, `Login.jsx`, `Register.jsx` (Customer only), `Forbidden403.jsx`, `NotFound404.jsx`.
  - *Partly done:* `pages/home/HomePage.jsx`, `pages/auth/LoginPage.jsx`, `pages/auth/RegisterPage.jsx` and `pages/not-found/NotFoundPage.jsx`. **Left:** `Forbidden403`; the login form does not check credentials.
- [x] Create layouts: `CustomerLayout`, `ManagerLayout`, `EmployeeLayout`, `AdminLayout` (sidebar + top bar + logout). Mark future modules **"Planned"**.
  - *Done:* Built as one shared `components/layout/DashboardLayout.jsx` with a `role` prop, plus `MainLayout.jsx`. "Planned" labels are not needed because every screen already exists.
- [x] Create dashboards: `customer/Dashboard.jsx`, `manager/Dashboard.jsx`, `employee/Dashboard.jsx`, `admin/Dashboard.jsx`.
  - *Done:* `CustomerDashboardPage`, `OrgDashboardPage`, `EmployeeDashboardPage` and `AdminDashboardPage`, all on mock data.
- [ ] 🟡 Create `admin/Users.jsx`: a table with search, role and status filters, Create/Edit modal, a Suspend/Activate confirmation dialog, and Reset Password.
  - *Partly done:* `pages/admin/AdminUsersPage.jsx` has the table, search, role filter and Suspend/Reactivate. **Left:** status filter, Create/Edit modal, confirmation dialog and Reset Password.

### Day 02 – Database Development
- [ ] 🟡 Create `docker-compose.yml` (MySQL 8, database `taskbridge`, utf8mb4) and `backend/.env.example`.
  - *Partly done:* `compose.yml` exists with frontend, backend and MySQL. The login branch adds `backend/.env.example`. **Left:** the fixes in the lists above.
- [ ] 🟡 Configure `config/settings/base.py`: MySQL engine, `AUTH_USER_MODEL = 'accounts.User'`, session cookie HttpOnly, `CSRF_COOKIE_HTTPONLY = False` (React reads it), and DRF defaults (`SessionAuthentication`, `IsAuthenticated`).
  - *Partly done (login branch):* MySQL engine and custom user model (`user.User`) in `config/settings.py`. **Left:** session or JWT defaults (decision 3), `IsAuthenticated` as the default, the `DEBUG` fix, and `TIME_ZONE = 'Asia/Colombo'`.
- [ ] 🟡 `apps/accounts/models.py` – **Users**: `id, email (UNIQUE, login field), first_name, last_name, phone, role (CUSTOMER|MANAGER|EMPLOYEE|ADMIN), is_active, organization_id (nullable FK, added in Week 02), date_joined, updated_at`.
  - *Partly done (login branch):* `apps/user/models.py` has email, name, phone, role and status. **Left:** a user manager, `is_active`, login by email (decision 4), and created and updated dates.
- [ ] 🟡 Run `makemigrations` + `migrate`, then check the tables in MySQL Workbench.
  - *Partly done (login branch):* `0001_initial.py` exists. **Left:** recreate it after the model fixes, then check it in MySQL.
- [ ] Write `seed_demo` command v1, which creates one fictional account per role (`admin@taskbridge.local`, `manager@…`, `employee@…`, `customer@…`). The password comes from a `--password` argument and is never committed.

### Day 03 – Backend Development
- [ ] `core/permissions.py`: `IsCustomer`, `IsManager`, `IsEmployee`, `IsPlatformAdmin`, `HasAnyRole(*roles)`.
- [ ] 🟡 `apps/accounts/views.py` + `urls.py`:
  - *Partly done (login branch):* `register/` and `login/` exist under `/api/` with a login limit of 5 per minute, but both crash. **Left:** the fixes above, the `/api/v1/auth/` path, and the csrf, logout and me endpoints.
  - `POST /api/v1/auth/csrf/` (sets the cookie), `POST /auth/login/` (calls `authenticate()` + `login()`, which rotates the session key), `POST /auth/logout/`, `GET /auth/me/`
  - `POST /auth/register/`: the role is **forced to CUSTOMER** on the server, and any `role` field the client sends is ignored.
  - Login rate limiting: 5 failed attempts per email+IP within 15 minutes returns HTTP 429, using Django cache or a `login_attempts` counter.
- [ ] `apps/accounts/admin_views.py` (Admin only): list, filter, create, update, suspend/activate and reset-password endpoints.
  - **Last-active-admin guard:** inside `transaction.atomic()` with `select_for_update()`, block suspending or demoting the last active ADMIN, and block an admin from suspending themselves.
- [ ] Suspended-user check: middleware or authentication class that logs out any session whose user `is_active = False`.
- [ ] `core/exceptions.py`: a consistent JSON error envelope. 401, 403, 422 (validation) and 429 are distinct.

### Day 04 – Integration and Testing
- [ ] Wire Login → `/auth/me/` → redirect to the dashboard for the role the **server** reports.
- [ ] `backend/apps/accounts/tests/test_auth.py` and `test_admin_users.py` (DRF `APIClient`).
- [ ] Run `python manage.py test` and `npm run build` with no errors.
- [ ] Turn Wi-Fi off and confirm the DevTools Network tab shows zero external requests (no Google Fonts or CDNs).
- [ ] Update this README's Actual Progress section.

## 3. Suggested File Names & Complete Paths
```
docker-compose.yml
backend/
├── requirements.txt, .env.example, manage.py
├── config/settings/(base.py, local.py, test.py), config/urls.py
├── core/(permissions.py, exceptions.py, pagination.py)
├── apps/accounts/(models.py, serializers.py, views.py, admin_views.py, urls.py, middleware.py, tests/)
└── seed/management/commands/seed_demo.py
docs/requirements/scope_self_evaluation_draft.md
frontend/
├── vite.config.js, tailwind.config.js
└── src/
    ├── api/(client.js, auth.js, users.js)
    ├── auth/(AuthContext.jsx, ProtectedRoute.jsx, RoleRoute.jsx)
    ├── layouts/(PublicLayout, CustomerLayout, ManagerLayout, EmployeeLayout, AdminLayout).jsx
    └── pages/public/*, pages/{customer,manager,employee,admin}/Dashboard.jsx, pages/admin/Users.jsx
```

## 4. File-to-File Execution Flow
```
pages/public/Login.jsx
  -> api/auth.js login() (fetch POST JSON + X-CSRFToken)
  -> backend config/urls.py -> apps/accounts/views.py LoginView
  -> LoginSerializer (validation) -> rate-limit check -> django.contrib.auth.authenticate()
  -> login() (new session key) -> MySQL accounts_user
  -> JSON { success, data: { role, dashboard } }
  -> AuthContext sets user -> React Router navigates to the server-assigned role dashboard
```

## 5. Business Rules & Security Controls
- **One shared login:** all 4 roles authenticate through the same endpoint. The redirect target comes from the server-side role, never from a client parameter.
- **Public registration role lock:** `/auth/register/` always creates a CUSTOMER account. Manager accounts are created in Week 02 through organization registration. Employee accounts are created by Managers in Week 03.
- **Server-side authorization:** every DRF view declares `permission_classes`. Hiding a menu item in React is never the security control.
- **Last active Administrator protection** and **suspended-session invalidation** as described above.

## 6. Testing Requirements
| Test ID | Scenario | Expected Outcome | Actual Result |
|---|---|---|---|
| W1-T01 | Customer registers via Register page | Account created with role CUSTOMER and hashed password | |
| W1-T02 | Register with duplicate email | HTTP 400/422 validation error | |
| W1-T03 | All 4 roles log in | Each lands on its own dashboard | |
| W1-T04 | Wrong password × 6 | 401 × 5, then 429 | |
| W1-T05 | Register request with `"role": "ADMIN"` | Ignored; account is CUSTOMER | |
| W1-T06 | Customer calls `/api/v1/admin/users/` | HTTP 403 | |
| W1-T07 | Admin suspends a user who is logged in elsewhere | Next request from that session returns 401 | |
| W1-T08 | Suspend the last active Admin / self | Blocked with clear message | |
| W1-T09 | POST without CSRF token | HTTP 403 | |
| W1-T10 | Offline DevTools check | 0 external requests | |

## 7. Saturday – Mentor Review Demonstration (02 January 2027)
1. Start MySQL (`docker compose up -d`), Django (`python manage.py runserver`) and React (`npm run dev`) with Wi-Fi off.
2. Register a Customer and show the hashed password in `accounts_user`.
3. Log in as all 4 roles and show the role redirect.
4. As Admin, create, edit, suspend and reset a user, then try to suspend the last Admin.
5. Paste an Admin API URL into a Customer session and show the 403.
6. Run `python manage.py test apps.accounts` live.
7. **Get the Scope Self-Evaluation Form signed.**

## 8. Actual Progress & Mentor Feedback
- **Completed Tasks:** 2 of 28 tasks, both screens on mock data. Another 11 are partly done. See the notes in section 2.
- **Incomplete Tasks:** Everything not ticked in section 2. No backend, API connection or test task is finished yet
- **Actual Files Created:** Listed beside each task in section 2 (screen paths are inside `frontend/src/`). Login branch: `backend/apps/user/`, `backend/config/`, `backend/.env.example`
- **Migrations:** `apps/user/migrations/0001_initial.py` (login branch; recreate after the model fixes)
- **Commit References:** `c64c4a1` to `2b2659a` (9 Dec 2026, project setup), `7bb7f64` and `1b6e1ff` (17 Dec 2026), branch `design-ui`; `56c8f43` (23 Dec) and `05d048b` (27 Dec), branch `implement-authentication-&-authorization`
- **Test Results:** No project tests exist yet. On 23 Dec 2026 the frontend build and lint passed (after `npm install`), and the SQL schema loaded cleanly in a MariaDB test database with 21 tables. It has not been tested on MySQL 8. On 29 Dec 2026 the register and login endpoints were run and both failed with server errors.
- **Screenshots / Evidence:** (To be added)
- **Actual Hours Spent:** (To be recorded by the student)
- **Blockers:** The login fixes and setup fixes in section 2, and the four decisions in the master plan

**Mentor Feedback (02 January 2027):** (To be completed after Saturday review)

**Next Week's Actions:** Upload the signed Scope Self-Evaluation Form (3 Jan). Proceed to Week 02 – Organization Registration, Verification and Services.
