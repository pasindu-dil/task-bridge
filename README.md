# TaskBridge – Integrated Service Marketplace and Workforce Management System

Connects customers with verified service organizations, and gives those organizations tools for staff, shifts, job allocation, invoicing and reports.

| | |
|---|---|
| **Module** | IT5106 – Software Development Project (2026/27) |
| **Candidate** | A.D.P.D. Chathuranga |
| **Supervisor** | IPNC Samarasinghe |
| **Roles** | Customer, Organization Manager, Employee, Platform Administrator |

> **Status:** In progress (checked 29 December 2026). The screens are mostly built with mock data. The login backend has been started but does not work yet. See [Current Status](docs/implementation/README.md#current-status-29-december-2026).

## Implementation Plan
Start with the [Master Implementation Plan](docs/implementation/README.md).

| Week | Module |
|---|---|
| [Week 01](docs/implementation/week-01/README.md) | Authentication, 4-Role Access Control and User Management |
| [Week 02](docs/implementation/week-02/README.md) | Organization Registration, Document Verification and Services |
| [Week 03](docs/implementation/week-03/README.md) | Employees, Skills, Availability and Leave Management |
| [Week 04](docs/implementation/week-04/README.md) | Manual Shift Scheduling, Conflict Detection and Attendance |
| [Week 05](docs/implementation/week-05/README.md) | Service Discovery and Customer Job Posting |
| [Week 06](docs/implementation/week-06/README.md) | Proposals, Comparison, Selection and Job Lifecycle Core |
| [Week 07](docs/implementation/week-07/README.md) | Direct Service Booking and Unified Job Board |
| [Week 08](docs/implementation/week-08/README.md) | Business Logic 1: Skilled Employee Allocation and Shift Scheduling |
| [Week 09](docs/implementation/week-09/README.md) | Business Logic 2: Job Progress, Invoicing, Simulated Payments and Notifications |
| [Week 10](docs/implementation/week-10/README.md) | Reviews, Complaints & Disputes, Admin Monitoring and MIS Reports |
| [Week 11](docs/implementation/week-11/README.md) | Integration, Security Testing and User Evaluation |
| [Week 12](docs/implementation/week-12/README.md) | Final Integration, Documentation and Complete Demonstration |

## Technology
Python 3.12, Django 5.2, Django REST Framework, React 19, Vite 8, Tailwind CSS 4, MySQL 8, Docker Compose.

## What the System Covers
- **Business Logic 1:** employee allocation and shift scheduling
- **Business Logic 2:** job progress, invoicing and simulated payments
- **3 business processes** and **4 MIS reports**

## Setup
The backend does not run correctly yet. The steps below are for the screens, on the `design-ui` branch:

1. Install Node.js 22.22 or later and Git.
2. Clone the repository and run `git switch design-ui`.
3. In `frontend/`, run `npm install`, then `npm run dev`.
4. Open `http://localhost:5173`.

Backend setup is covered in [Week 01](docs/implementation/week-01/README.md). Write the full setup guide in Week 12.

## How to Work Each Week
1. Open the week's guide in `docs/implementation/` and read the objective, business rules and tests first.
2. Create a branch for the week, for example `week-01`.
3. Work through Day 01 to Day 04. Commit small pieces with clear messages.
4. Test everything with Wi-Fi off before the Saturday review.
5. Fill in **section 8** of the guide with what was really done: files, test results, hours and blockers. Tick a box only after the work has been tested.
6. Open a pull request into `main` and show it at the Saturday review.

**Never commit** `.env` files, passwords, real customer data or consent forms with names on them.
