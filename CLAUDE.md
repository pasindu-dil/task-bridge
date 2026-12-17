# TaskBridge — Service Marketplace & Workforce Management Platform

BIT final-year project (module IT5106). Connects customers who need services (cleaning, plumbing, electrical, gardening, labour/moving) with verified service-provider organizations, and gives those organizations workforce tools (employees, leave, shifts, job allocation). Target market is Sri Lanka (prices in Rs., locations by city/district).

Scope and proposal documents live in `docs/` (gitignored): `service_marketplace_workforce_management_scope.pdf` is the authoritative functional scope; `taskbridge.mwb` is the MySQL Workbench ER model.

## Stack and layout

| Part | Tech | Location |
|---|---|---|
| Frontend | React 19 + Vite 8, Tailwind CSS v4, React Router 8, ESLint (JavaScript/JSX; no component library or TS yet) | `frontend/` |
| Backend | Django 5.2, served by gunicorn (`taskbridge.wsgi:application`) | `backend/` (project package `backend/taskbridge/`) |
| Database | MySQL 8 (InnoDB, utf8mb4), schema designed to 3NF | `service_marketplace_schema.sql` |
| Orchestration | Docker Compose, network `task-bridge` | `compose.yml` |

Current state (Dec 2026): early scaffolding.
- Backend: only the default Django project; no apps, no models, only `admin/` route. `settings.py` still uses SQLite, `DEBUG=True`, empty `ALLOWED_HOSTS`.
- Frontend: the full UI for every role (public site, auth, customer, org manager, employee, admin) is designed and clickable, all on mock data; no API calls yet. Entry is `main.jsx` → `app/App.jsx` → `RouterProvider` (`app/router.jsx`).

## Frontend structure (`frontend/src`)

Feature-based layout. Import from `src` with the `@/` alias (set in `vite.config.js`, mirrored in `jsconfig.json` for the editor), e.g. `import Icon from '@/components/ui/Icon'`. Use relative imports only inside a folder (e.g. a page importing its own `sections/`).

```
src/
  main.jsx                 # mounts <App/>; imports styles/index.css first
  app/App.jsx              # app shell: global providers wrap <RouterProvider> here
  app/router.jsx           # route table (createBrowserRouter, lazy-loaded pages)
  app/navigation.js        # sidebar nav groups per role + roleBase (role -> base path)
  pages/<area>/            # route-level screens: home, find-service, booking, organization-profile,
                           #   auth, customer, org, employee, admin, shared, not-found
    sections/              # page-only pieces (HeroSection, CategorySection, ...)
  features/<domain>/       # auth, services, organizations, bookings, jobs, employees, finance,
                           #   admin, notifications
    components/            # domain components (ReviewDialog, WeekSchedule, PaymentDialog, ...)
    data/                  # mock data until the API exists (mockBookings.js, mockWorkforce.js, ...)
    hooks/ lib/            # domain hooks and pure logic (useServiceFilters, lifecycle, allocateEmployees)
  components/
    ui/                    # generic Tailwind kit (see "UI kit" below)
    layout/                # MainLayout, DashboardLayout, Header, Footer, Brand
  hooks/                   # shared custom hooks (useXxx.js)
  lib/                     # framework-free helpers (format.js: formatPrice, formatDate, formatStatus, ...)
  services/                # HTTP client / API wrappers for the Django backend
  styles/                  # index.css: Tailwind import, @theme tokens, small @layer base (the only stylesheet)
  assets/                  # images/fonts imported from code (files in frontend/public/ are served as-is)
```

Conventions: one component per file, PascalCase `.jsx` file named after its default export; hooks `useX.js`; non-component modules camelCase `.js`. Components only export components (the react-refresh lint rule enforces this), so put data/constants in separate files. When something in `pages/` or `features/` is needed by a second domain, move it to `components/` or `lib/`. Empty dirs carry `.gitkeep`.

## Frontend routing and pages

- Routes live in `src/app/router.jsx`. Import router APIs from `'react-router'` (v8; there is no separate `react-router-dom`). `/` and `/services` load eagerly; every other page is a lazy route via the `page(() => import(...))` helper.
  - Public (`MainLayout`): `/`, `/services`, `/services/:serviceId/book`, `/organizations/:orgId`, `*`.
  - Auth (standalone `AuthLayout` split screen): `/login`, `/register`, `/register/organization` (4-step stepper).
  - `/customer`: dashboard, `bookings`, `bookings/:bookingId`, `jobs`, `jobs/new`, `jobs/:jobId`, `payments`.
  - `/org` (org manager): dashboard, `requests`, `jobs`, `jobs/:jobId` (allocation + lifecycle), `employees`, `employees/:employeeId`, `schedule`, `leave`, `attendance`, `services`, `finance`, `reports`, `profile` (organization profile), `account`.
  - `/employee`: dashboard (check-in/out), `jobs`, `schedule`, `leave`, `payments`.
  - `/admin`: dashboard, `organizations`, `organizations/:orgId` (verification review), `users`, `categories`, `disputes`, `transactions`.
  - Every role area also has `notifications` and `profile` (shared pages in `pages/shared/`; org uses `account` for the latter).
- No real auth yet: `/login` shows demo-access tiles that jump into each role. Demo users are in `features/auth/data/demoUsers.js` (customer Nimal Perera, org manager Ruwan Jayasinghe of CleanPro Services (org 1), employee Kasun Silva, admin Ishara Wickramasinghe). Demo "today" is 2026-12-17 (`TODAY` in `mockWorkforce.js`); the rota week is Mon 14 – Sun 20 Dec 2026.
- `MainLayout` renders Header, `<Outlet/>`, Footer and a toast; pages get `{ notify(message) }` from `useOutletContext()`. `DashboardLayout({ role })` renders the role sidebar (from `app/navigation.js`), topbar and toast; dashboard pages get `{ role, user, notify }`. Use `notify` for confirmations instead of page-local notices.
- Detail pages (`:bookingId`, `:jobId`, `:orgId`) render a keyed inner component (`<Detail key={id} .../>`) so local state resets when the route param changes.
- Use `<Link>`/`<NavLink>` for routes. The header's "How it works" and "For organizations" are plain `<a href="/#...">` links to home-page sections.
- **Find a Service (`/services`)**: all search/filter/sort state is in the URL query string via `features/services/hooks/useServiceFilters.js` (keys: `q, location, category, district, minPrice, maxPrice, rating, availability, verified, sort`). Filtering/sorting is the pure function `features/services/lib/filterServices.js`; swap it for API query params when the backend exists. The home page deep-links here (`/services?q=...&location=...`, `/services?category=<slug>`).
- Mock `services` use numeric `price` (LKR), numeric `rating`, `district`, `availableInDays` and a category `slug`; format with `lib/format.js`. `featured: true` items appear on the home page.
- Every page, including the home page, is styled with Tailwind utilities + theme tokens; there is no hand-written component CSS. Home sections share `pages/home/sections/SectionHeading.jsx`.
- Front-end versions of the two automated logics (replace with backend calls later):
  - `features/employees/lib/allocateEmployees.js`: `rankEmployees(job, { employees, rota, leaveRequests })` scores skill match, approved leave, shift fit and workload; returns eligible-first rankings with reasons/blockers. Used by the allocation panel on `/org/jobs/:jobId` (auto-assign or manual override).
  - `features/jobs/lib/lifecycle.js`: `lifecycleSteps`, `nextStatus`, `buildLifecycle` for the status timeline and "advance status" actions.

## UI kit (`components/ui`)

Button (variants primary/secondary/ghost/danger/danger-outline/dark, sizes sm/md/lg, `icon`/`iconRight`, `to` renders a Link), Badge (tones), StatusBadge (maps every schema status ENUM to a tone), Card, StatCard, PageHeader (back/meta/actions), DataTable (columns with `render`, `onRowClick`), Tabs, Field, Dialog (Escape closes, sizes, footer), EmptyState, Avatar (initials), Timeline, BarChart, ProgressBar, SearchInput, Toast, Icon (SVG set; `filled` prop for solid stars). Shared input classes live in `components/ui/styles.js` (`inputClass`, `textareaClass`, `selectClass`, `kickerClass` for small uppercase labels; add a text colour). Dates: use `lib/format.js` (`formatDate`, `formatShortDate`, `formatWeekday`, `formatDayMonth`, `formatTime`); `toDate` parses `YYYY-MM-DD` as a local date. Avoid `toISOString()` for calendar dates (it shifts a day in UTC+5:30).

## Frontend styling

- Tailwind CSS v4 is wired in via the `@tailwindcss/vite` plugin (`vite.config.js`) and `@import "tailwindcss";` at the top of `src/styles/index.css`. v4 has no `tailwind.config.js` / PostCSS config; customise theme with `@theme` in CSS.
- **Theme tokens live in `src/styles/index.css` under `@theme static`**: the single source for colors, font and shadows. Use utilities like `bg-brand-500`, `hover:bg-brand-600`, `text-ink`, `text-muted`, `text-subtle`, `border-line`, `bg-surface-muted`, `bg-navy`, `text-star`, `bg-tint-sky`, `shadow-panel`. Status tones: `info-*`, `warning-*`, `danger-*`, `violet-*` (50/500/600). Don't hardcode hex values; add a token instead. `static` makes every token always available as a CSS var (`var(--color-brand-500)`), which plain CSS and inline styles rely on.
- VS Code's built-in CSS linter flags `@theme` as an "unknown at-rule"; this is harmless (install the Tailwind CSS IntelliSense extension to silence it).
- `legacy.css` (the original landing-page CSS) was removed in Dec 2026 after the home page, Header, Footer and Brand were migrated to Tailwind. Don't add hand-written component CSS or global element selectors (unlayered CSS beats Tailwind utilities); put any true global in `@layer base` in `index.css`. Breakpoints are Tailwind defaults (`sm` 640, `lg` 1024). Brand logo: `<Brand small/>` is the footer size.
- `package-lock.json` was added to `frontend/.gitignore`, but it is still tracked by git, so the ignore has no effect until it is removed with `git rm --cached` (reproducible installs and the Docker `npm install` both benefit from keeping it tracked instead).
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
