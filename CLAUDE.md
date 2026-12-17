# TaskBridge — Service Marketplace & Workforce Management Platform

BIT final-year project (module IT5106). Connects customers who need services (cleaning, plumbing, electrical, gardening, labour/moving) with verified service-provider organizations, and gives those organizations workforce tools (employees, leave, shifts, job allocation). Target market is Sri Lanka (prices in Rs., locations by city/district).

Scope and proposal documents live in `docs/` (gitignored): `service_marketplace_workforce_management_scope.pdf` is the authoritative functional scope; `taskbridge.mwb` is the MySQL Workbench ER model.

## Stack and layout

| Part | Tech | Location |
|---|---|---|
| Frontend | React 19 + Vite 8, plain CSS, ESLint (no router, no UI lib, no TS yet) | `frontend/` |
| Backend | Django 5.2, served by gunicorn (`taskbridge.wsgi:application`) | `backend/` (project package `backend/taskbridge/`) |
| Database | MySQL 8 (InnoDB, utf8mb4), schema designed to 3NF | `service_marketplace_schema.sql` |
| Orchestration | Docker Compose, network `task-bridge` | `compose.yml` |

Current state (Dec 2026): early scaffolding.
- Backend: only the default Django project; no apps, no models, only `admin/` route. `settings.py` still uses SQLite, `DEBUG=True`, empty `ALLOWED_HOSTS`.
- Frontend: `App.jsx` is a static landing-page mockup (hero search, categories, featured services) with hardcoded data and an inline `Icon` SVG component.
- DB: the SQL schema is the design source of truth; Django models do not exist yet.

## Running

```sh
docker compose up --build        # frontend :5173, backend :8000, mysql
cd frontend && npm run dev       # local frontend
cd frontend && npm run lint
cd backend && python manage.py runserver   # local backend (venv at backend/venv, gitignored)
```

## Known config inconsistencies (fix before wiring backend to MySQL)

- `compose.yml` sets `MYSQL_DATABASE: task_bridge`, but the schema script drops/creates `taskbridge`.
- MySQL is started with `--port=3308` but published as `3309:3306`, so the host port maps to nothing.
- The schema is mounted at `/tmp/db`, not `/docker-entrypoint-initdb.d/`, so it is not auto-applied; load it manually.
- `requirements.txt` has `psycopg` (PostgreSQL driver); MySQL needs `mysqlclient` or `PyMySQL`.
- Compose credentials are dev-only placeholders (`root`/`root`).

## Domain model (21 tables)

Roles (`users.role`): `customer`, `org_manager`, `employee`, `admin`.

- Accounts/orgs: `users`, `organizations` (admin-verified), `organization_documents`
- Catalogue: `service_categories`, `services`
- Workforce: `employees`, `employee_skills`, `leave_requests`, `shifts`, `attendance_records`, `employee_availability`, `employee_payments`
- Marketplace: `job_postings` → `proposals` (customer posts job, orgs quote, one is awarded) and `bookings` (direct booking of a service)
- Fulfilment: `job_assignments`, `job_status_history`, `invoices`, `payments` (simulated/offline), `reviews` (also holds complaints/disputes), `notifications`

Key design rule: a "job" is **either** a booking **or** an awarded job posting. `job_assignments`, `job_status_history` and `invoices` each carry nullable `booking_id` and `job_posting_id` with a CHECK that exactly one is set. Both job types share a `job_reference` and a lifecycle: `accepted → assigned → in_progress → completed → invoiced → paid → closed` (plus `cancelled`, `disputed`; postings start `open`, bookings start `pending` and may be `rejected`). One invoice per job; `invoices.total_amount` is a generated column.

## Three business processes (from scope)

1. Job posting → proposals → customer selects org → org assigns employees → tracking → payment.
2. Direct booking → org accepts/rejects → allocates employees → completion → payment → review.
3. Workforce: register employees + skills, availability/leave, shift scheduling, assignment, attendance, reporting.

## Two automated logics (the project's core "smart" features)

1. **Employee allocation & shift scheduling**: on job acceptance, match employees by skill (category), availability, approved leave, existing shifts and workload; create assignments (`assignment_method='automatic'`), notify; managers can override (`manual_override`).
2. **Job lifecycle & payment**: generate unique job reference, track status changes (write `job_status_history`), notify parties, auto-generate invoice on completion, update payment status, close job when completed and paid.
