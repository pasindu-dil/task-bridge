-- =====================================================================
-- Service Marketplace & Workforce Management Platform
-- MySQL 8.0+ schema (InnoDB, utf8mb4) - 21 tables, designed to 3NF
-- Tables 1-18: core entities from the project scope
-- Tables 19-21: attendance, availability, employee payments
-- =====================================================================

DROP DATABASE IF EXISTS taskbridge;
CREATE DATABASE taskbridge
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE taskbridge;

SET FOREIGN_KEY_CHECKS = 0;

-- ---------------------------------------------------------------------
-- 1. users : customer, manager, employee and administrator accounts
-- ---------------------------------------------------------------------
CREATE TABLE users (
  user_id        BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  role           ENUM('customer','org_manager','employee','admin') NOT NULL,
  full_name      VARCHAR(120) NOT NULL,
  email          VARCHAR(150) NOT NULL,
  phone          VARCHAR(20)  NULL,
  password_hash  VARCHAR(255) NOT NULL,
  status         ENUM('active','inactive','suspended') NOT NULL DEFAULT 'active',
  created_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id),
  UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 2. organizations : service-provider organizations
-- ---------------------------------------------------------------------
CREATE TABLE organizations (
  organization_id     BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  manager_user_id     BIGINT UNSIGNED NOT NULL,
  name                VARCHAR(150) NOT NULL,
  registration_number VARCHAR(50)  NOT NULL,
  email               VARCHAR(150) NOT NULL,
  phone               VARCHAR(20)  NOT NULL,
  address             VARCHAR(255) NOT NULL,
  city                VARCHAR(80)  NOT NULL,
  district            VARCHAR(80)  NOT NULL,
  description         TEXT NULL,
  verification_status ENUM('pending','verified','rejected','suspended') NOT NULL DEFAULT 'pending',
  verified_by         BIGINT UNSIGNED NULL,
  verified_at         DATETIME NULL,
  status_remarks      VARCHAR(255) NULL,
  created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (organization_id),
  UNIQUE KEY uq_org_manager (manager_user_id),
  UNIQUE KEY uq_org_reg_no (registration_number),
  KEY ix_org_location_status (district, city, verification_status),
  CONSTRAINT fk_org_manager  FOREIGN KEY (manager_user_id) REFERENCES users (user_id),
  CONSTRAINT fk_org_verifier FOREIGN KEY (verified_by)     REFERENCES users (user_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 3. organization_documents : business verification documents
-- ---------------------------------------------------------------------
CREATE TABLE organization_documents (
  document_id     BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  organization_id BIGINT UNSIGNED NOT NULL,
  document_type   VARCHAR(60)  NOT NULL,
  file_path       VARCHAR(255) NOT NULL,
  uploaded_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  review_status   ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  reviewed_by     BIGINT UNSIGNED NULL,
  reviewed_at     DATETIME NULL,
  remarks         VARCHAR(255) NULL,
  PRIMARY KEY (document_id),
  KEY ix_doc_org (organization_id),
  CONSTRAINT fk_doc_org      FOREIGN KEY (organization_id) REFERENCES organizations (organization_id) ON DELETE CASCADE,
  CONSTRAINT fk_doc_reviewer FOREIGN KEY (reviewed_by)     REFERENCES users (user_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 4. service_categories : platform-wide categories
-- ---------------------------------------------------------------------
CREATE TABLE service_categories (
  category_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name        VARCHAR(80)  NOT NULL,
  description VARCHAR(255) NULL,
  is_active   TINYINT(1) NOT NULL DEFAULT 1,
  PRIMARY KEY (category_id),
  UNIQUE KEY uq_category_name (name)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 5. services : services and packages offered by organizations
-- ---------------------------------------------------------------------
CREATE TABLE services (
  service_id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  organization_id    BIGINT UNSIGNED NOT NULL,
  category_id        BIGINT UNSIGNED NOT NULL,
  name               VARCHAR(120) NOT NULL,
  description        TEXT NULL,
  service_type       ENUM('service','package') NOT NULL DEFAULT 'service',
  pricing_type       ENUM('fixed','hourly') NOT NULL DEFAULT 'fixed',
  base_price         DECIMAL(10,2) NOT NULL,
  duration_minutes   SMALLINT UNSIGNED NOT NULL,
  employees_required TINYINT UNSIGNED NOT NULL DEFAULT 1,
  is_active          TINYINT(1) NOT NULL DEFAULT 1,
  created_at         TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (service_id),
  UNIQUE KEY uq_service_org_name (organization_id, name),
  KEY ix_service_category (category_id),
  CONSTRAINT fk_service_org      FOREIGN KEY (organization_id) REFERENCES organizations (organization_id) ON DELETE CASCADE,
  CONSTRAINT fk_service_category FOREIGN KEY (category_id)     REFERENCES service_categories (category_id),
  CONSTRAINT ck_service_price    CHECK (base_price >= 0),
  CONSTRAINT ck_service_staff    CHECK (employees_required >= 1)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 6. employees : employee information (linked to a user account)
-- ---------------------------------------------------------------------
CREATE TABLE employees (
  employee_id       BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id           BIGINT UNSIGNED NOT NULL,
  organization_id   BIGINT UNSIGNED NOT NULL,
  employee_code     VARCHAR(30) NOT NULL,
  job_title         VARCHAR(80) NULL,
  hire_date         DATE NOT NULL,
  employment_status ENUM('active','on_leave','inactive') NOT NULL DEFAULT 'active',
  PRIMARY KEY (employee_id),
  UNIQUE KEY uq_employee_user (user_id),
  UNIQUE KEY uq_employee_code (organization_id, employee_code),
  CONSTRAINT fk_emp_user FOREIGN KEY (user_id)         REFERENCES users (user_id),
  CONSTRAINT fk_emp_org  FOREIGN KEY (organization_id) REFERENCES organizations (organization_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 7. employee_skills : skills and qualifications per service category
-- ---------------------------------------------------------------------
CREATE TABLE employee_skills (
  employee_skill_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  employee_id       BIGINT UNSIGNED NOT NULL,
  category_id       BIGINT UNSIGNED NOT NULL,
  qualification     VARCHAR(150) NULL,
  experience_years  TINYINT UNSIGNED NOT NULL DEFAULT 0,
  proficiency       ENUM('beginner','intermediate','expert') NOT NULL DEFAULT 'intermediate',
  PRIMARY KEY (employee_skill_id),
  UNIQUE KEY uq_skill_employee_category (employee_id, category_id),
  KEY ix_skill_category (category_id),
  CONSTRAINT fk_skill_employee FOREIGN KEY (employee_id) REFERENCES employees (employee_id) ON DELETE CASCADE,
  CONSTRAINT fk_skill_category FOREIGN KEY (category_id) REFERENCES service_categories (category_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 8. leave_requests : employee leave management
-- ---------------------------------------------------------------------
CREATE TABLE leave_requests (
  leave_id       BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  employee_id    BIGINT UNSIGNED NOT NULL,
  leave_type     ENUM('annual','casual','medical','other') NOT NULL DEFAULT 'annual',
  start_date     DATE NOT NULL,
  end_date       DATE NOT NULL,
  reason         VARCHAR(255) NULL,
  status         ENUM('pending','approved','rejected','cancelled') NOT NULL DEFAULT 'pending',
  reviewed_by    BIGINT UNSIGNED NULL,
  reviewed_at    DATETIME NULL,
  review_remarks VARCHAR(255) NULL,
  created_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (leave_id),
  KEY ix_leave_employee_dates (employee_id, start_date, end_date),
  CONSTRAINT fk_leave_employee FOREIGN KEY (employee_id) REFERENCES employees (employee_id) ON DELETE CASCADE,
  CONSTRAINT fk_leave_reviewer FOREIGN KEY (reviewed_by) REFERENCES users (user_id),
  CONSTRAINT ck_leave_dates    CHECK (end_date >= start_date)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 9. shifts : employee shift schedules (manual and automated)
-- ---------------------------------------------------------------------
CREATE TABLE shifts (
  shift_id    BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  employee_id BIGINT UNSIGNED NOT NULL,
  shift_date  DATE NOT NULL,
  start_time  TIME NOT NULL,
  end_time    TIME NOT NULL,
  shift_type  ENUM('manual','automated') NOT NULL DEFAULT 'manual',
  status      ENUM('scheduled','completed','cancelled') NOT NULL DEFAULT 'scheduled',
  created_by  BIGINT UNSIGNED NULL,           -- NULL when generated by the system
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (shift_id),
  UNIQUE KEY uq_shift_employee_slot (employee_id, shift_date, start_time),
  CONSTRAINT fk_shift_employee FOREIGN KEY (employee_id) REFERENCES employees (employee_id) ON DELETE CASCADE,
  CONSTRAINT fk_shift_creator  FOREIGN KEY (created_by)  REFERENCES users (user_id),
  CONSTRAINT ck_shift_times    CHECK (end_time > start_time)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 10. job_postings : customer-published job requests
--     job_reference is generated when the job is accepted (Logic 2)
-- ---------------------------------------------------------------------
CREATE TABLE job_postings (
  job_posting_id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  job_reference           VARCHAR(25) NULL,
  customer_id             BIGINT UNSIGNED NOT NULL,
  category_id             BIGINT UNSIGNED NOT NULL,
  awarded_organization_id BIGINT UNSIGNED NULL,
  title                   VARCHAR(150) NOT NULL,
  description             TEXT NOT NULL,
  address                 VARCHAR(255) NOT NULL,
  city                    VARCHAR(80)  NOT NULL,
  district                VARCHAR(80)  NOT NULL,
  required_date           DATE NOT NULL,
  required_start_time     TIME NOT NULL,
  budget                  DECIMAL(10,2) NULL,
  employees_required      TINYINT UNSIGNED NOT NULL DEFAULT 1,
  attachment_path         VARCHAR(255) NULL,
  status ENUM('open','accepted','assigned','in_progress','completed',
              'invoiced','paid','closed','cancelled','disputed') NOT NULL DEFAULT 'open',
  created_at              TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at              TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (job_posting_id),
  UNIQUE KEY uq_jobpost_reference (job_reference),
  KEY ix_jobpost_match (category_id, district, status),
  KEY ix_jobpost_customer (customer_id),
  KEY ix_jobpost_awarded (awarded_organization_id),
  CONSTRAINT fk_jobpost_customer FOREIGN KEY (customer_id)             REFERENCES users (user_id),
  CONSTRAINT fk_jobpost_category FOREIGN KEY (category_id)             REFERENCES service_categories (category_id),
  CONSTRAINT fk_jobpost_awarded  FOREIGN KEY (awarded_organization_id) REFERENCES organizations (organization_id),
  CONSTRAINT ck_jobpost_budget   CHECK (budget IS NULL OR budget >= 0)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 11. proposals : organization quotations for job postings
-- ---------------------------------------------------------------------
CREATE TABLE proposals (
  proposal_id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  job_posting_id        BIGINT UNSIGNED NOT NULL,
  organization_id       BIGINT UNSIGNED NOT NULL,
  proposed_price        DECIMAL(10,2) NOT NULL,
  estimated_duration_hrs DECIMAL(5,2) NULL,
  message               TEXT NULL,
  status                ENUM('submitted','accepted','rejected','withdrawn') NOT NULL DEFAULT 'submitted',
  submitted_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (proposal_id),
  UNIQUE KEY uq_proposal_job_org (job_posting_id, organization_id),
  KEY ix_proposal_org (organization_id),
  CONSTRAINT fk_proposal_job FOREIGN KEY (job_posting_id)  REFERENCES job_postings (job_posting_id) ON DELETE CASCADE,
  CONSTRAINT fk_proposal_org FOREIGN KEY (organization_id) REFERENCES organizations (organization_id),
  CONSTRAINT ck_proposal_price CHECK (proposed_price >= 0)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 12. bookings : direct customer bookings
-- ---------------------------------------------------------------------
CREATE TABLE bookings (
  booking_id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  job_reference        VARCHAR(25) NULL,
  customer_id          BIGINT UNSIGNED NOT NULL,
  organization_id      BIGINT UNSIGNED NOT NULL,
  service_id           BIGINT UNSIGNED NOT NULL,
  booking_date         DATE NOT NULL,
  start_time           TIME NOT NULL,
  end_time             TIME NOT NULL,
  address              VARCHAR(255) NOT NULL,
  city                 VARCHAR(80)  NOT NULL,
  district             VARCHAR(80)  NOT NULL,
  special_requirements TEXT NULL,
  agreed_price         DECIMAL(10,2) NOT NULL,
  status ENUM('pending','accepted','assigned','in_progress','completed',
              'invoiced','paid','closed','cancelled','disputed','rejected') NOT NULL DEFAULT 'pending',
  created_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at           TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (booking_id),
  UNIQUE KEY uq_booking_reference (job_reference),
  KEY ix_booking_customer (customer_id),
  KEY ix_booking_org_date (organization_id, booking_date, status),
  KEY ix_booking_service (service_id),
  CONSTRAINT fk_booking_customer FOREIGN KEY (customer_id)    REFERENCES users (user_id),
  CONSTRAINT fk_booking_org      FOREIGN KEY (organization_id) REFERENCES organizations (organization_id),
  CONSTRAINT fk_booking_service  FOREIGN KEY (service_id)     REFERENCES services (service_id),
  CONSTRAINT ck_booking_times    CHECK (end_time > start_time),
  CONSTRAINT ck_booking_price    CHECK (agreed_price >= 0)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 13. job_assignments : employee-to-job assignments
--     A job is either a direct booking or an awarded job posting.
-- ---------------------------------------------------------------------
CREATE TABLE job_assignments (
  assignment_id     BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  booking_id        BIGINT UNSIGNED NULL,
  job_posting_id    BIGINT UNSIGNED NULL,
  employee_id       BIGINT UNSIGNED NOT NULL,
  shift_id          BIGINT UNSIGNED NULL,
  assignment_method ENUM('automatic','manual_override') NOT NULL DEFAULT 'automatic',
  assigned_by       BIGINT UNSIGNED NULL,       -- NULL when assigned by the system
  assigned_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status            ENUM('assigned','in_progress','completed','removed') NOT NULL DEFAULT 'assigned',
  PRIMARY KEY (assignment_id),
  UNIQUE KEY uq_assign_booking_emp (booking_id, employee_id),
  UNIQUE KEY uq_assign_jobpost_emp (job_posting_id, employee_id),
  KEY ix_assign_employee (employee_id, status),
  KEY ix_assign_shift (shift_id),
  CONSTRAINT fk_assign_booking  FOREIGN KEY (booking_id)     REFERENCES bookings (booking_id) ON DELETE CASCADE,
  CONSTRAINT fk_assign_jobpost  FOREIGN KEY (job_posting_id) REFERENCES job_postings (job_posting_id) ON DELETE CASCADE,
  CONSTRAINT fk_assign_employee FOREIGN KEY (employee_id)    REFERENCES employees (employee_id),
  CONSTRAINT fk_assign_shift    FOREIGN KEY (shift_id)       REFERENCES shifts (shift_id) ON DELETE SET NULL,
  CONSTRAINT fk_assign_by       FOREIGN KEY (assigned_by)    REFERENCES users (user_id),
  CONSTRAINT ck_assign_one_job  CHECK ((booking_id IS NULL) <> (job_posting_id IS NULL))
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 14. job_status_history : job lifecycle tracking
-- ---------------------------------------------------------------------
CREATE TABLE job_status_history (
  history_id     BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  booking_id     BIGINT UNSIGNED NULL,
  job_posting_id BIGINT UNSIGNED NULL,
  old_status     VARCHAR(20) NULL,
  new_status     VARCHAR(20) NOT NULL,
  changed_by     BIGINT UNSIGNED NULL,          -- NULL when changed by the system
  changed_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  remarks        VARCHAR(255) NULL,
  PRIMARY KEY (history_id),
  KEY ix_hist_booking (booking_id, changed_at),
  KEY ix_hist_jobpost (job_posting_id, changed_at),
  CONSTRAINT fk_hist_booking FOREIGN KEY (booking_id)     REFERENCES bookings (booking_id) ON DELETE CASCADE,
  CONSTRAINT fk_hist_jobpost FOREIGN KEY (job_posting_id) REFERENCES job_postings (job_posting_id) ON DELETE CASCADE,
  CONSTRAINT fk_hist_user    FOREIGN KEY (changed_by)     REFERENCES users (user_id),
  CONSTRAINT ck_hist_one_job CHECK ((booking_id IS NULL) <> (job_posting_id IS NULL))
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 15. invoices : generated invoices (one per job)
-- ---------------------------------------------------------------------
CREATE TABLE invoices (
  invoice_id     BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  invoice_number VARCHAR(30) NOT NULL,
  booking_id     BIGINT UNSIGNED NULL,
  job_posting_id BIGINT UNSIGNED NULL,
  subtotal       DECIMAL(10,2) NOT NULL,
  tax_amount     DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  total_amount   DECIMAL(10,2) GENERATED ALWAYS AS (subtotal + tax_amount) STORED,
  status         ENUM('issued','partially_paid','paid','cancelled') NOT NULL DEFAULT 'issued',
  issued_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  due_date       DATE NULL,
  PRIMARY KEY (invoice_id),
  UNIQUE KEY uq_invoice_number  (invoice_number),
  UNIQUE KEY uq_invoice_booking (booking_id),
  UNIQUE KEY uq_invoice_jobpost (job_posting_id),
  CONSTRAINT fk_invoice_booking FOREIGN KEY (booking_id)     REFERENCES bookings (booking_id),
  CONSTRAINT fk_invoice_jobpost FOREIGN KEY (job_posting_id) REFERENCES job_postings (job_posting_id),
  CONSTRAINT ck_invoice_one_job CHECK ((booking_id IS NULL) <> (job_posting_id IS NULL)),
  CONSTRAINT ck_invoice_amounts CHECK (subtotal >= 0 AND tax_amount >= 0)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 16. payments : payment transactions (simulated, offline)
-- ---------------------------------------------------------------------
CREATE TABLE payments (
  payment_id            BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  invoice_id            BIGINT UNSIGNED NOT NULL,
  amount                DECIMAL(10,2) NOT NULL,
  payment_method        ENUM('card','bank_transfer','cash') NOT NULL,
  transaction_reference VARCHAR(40) NOT NULL,
  status                ENUM('pending','successful','failed','refunded') NOT NULL DEFAULT 'pending',
  paid_at               DATETIME NULL,
  created_at            TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (payment_id),
  UNIQUE KEY uq_payment_txn (transaction_reference),
  KEY ix_payment_invoice (invoice_id, status),
  CONSTRAINT fk_payment_invoice FOREIGN KEY (invoice_id) REFERENCES invoices (invoice_id),
  CONSTRAINT ck_payment_amount  CHECK (amount > 0)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 17. reviews : customer ratings, feedback, complaints and disputes
--     (complaints/disputes share this table; see design note)
-- ---------------------------------------------------------------------
CREATE TABLE reviews (
  review_id        BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  booking_id       BIGINT UNSIGNED NULL,
  job_posting_id   BIGINT UNSIGNED NULL,
  customer_id      BIGINT UNSIGNED NOT NULL,
  feedback_type    ENUM('review','complaint','dispute') NOT NULL DEFAULT 'review',
  rating           TINYINT UNSIGNED NULL,
  comment          TEXT NULL,
  status           ENUM('submitted','under_review','resolved','dismissed') NOT NULL DEFAULT 'submitted',
  resolution_notes VARCHAR(500) NULL,
  resolved_by      BIGINT UNSIGNED NULL,
  resolved_at      DATETIME NULL,
  created_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (review_id),
  UNIQUE KEY uq_review_booking_type (booking_id, feedback_type),
  UNIQUE KEY uq_review_jobpost_type (job_posting_id, feedback_type),
  KEY ix_review_customer (customer_id),
  CONSTRAINT fk_review_booking  FOREIGN KEY (booking_id)     REFERENCES bookings (booking_id),
  CONSTRAINT fk_review_jobpost  FOREIGN KEY (job_posting_id) REFERENCES job_postings (job_posting_id),
  CONSTRAINT fk_review_customer FOREIGN KEY (customer_id)    REFERENCES users (user_id),
  CONSTRAINT fk_review_resolver FOREIGN KEY (resolved_by)    REFERENCES users (user_id),
  CONSTRAINT ck_review_one_job  CHECK ((booking_id IS NULL) <> (job_posting_id IS NULL)),
  CONSTRAINT ck_review_rating   CHECK (rating IS NULL OR rating BETWEEN 1 AND 5)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 18. notifications : in-app system notifications
-- ---------------------------------------------------------------------
CREATE TABLE notifications (
  notification_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id         BIGINT UNSIGNED NOT NULL,
  booking_id      BIGINT UNSIGNED NULL,
  job_posting_id  BIGINT UNSIGNED NULL,
  type            ENUM('booking','proposal','assignment','status_change','invoice','payment','leave','verification','general') NOT NULL DEFAULT 'general',
  title           VARCHAR(120) NOT NULL,
  message         VARCHAR(500) NOT NULL,
  is_read         TINYINT(1) NOT NULL DEFAULT 0,
  created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (notification_id),
  KEY ix_notif_user (user_id, is_read, created_at),
  CONSTRAINT fk_notif_user    FOREIGN KEY (user_id)        REFERENCES users (user_id) ON DELETE CASCADE,
  CONSTRAINT fk_notif_booking FOREIGN KEY (booking_id)     REFERENCES bookings (booking_id) ON DELETE CASCADE,
  CONSTRAINT fk_notif_jobpost FOREIGN KEY (job_posting_id) REFERENCES job_postings (job_posting_id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 19. attendance_records : employee attendance and working hours
-- ---------------------------------------------------------------------
CREATE TABLE attendance_records (
  attendance_id  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  employee_id    BIGINT UNSIGNED NOT NULL,
  shift_id       BIGINT UNSIGNED NULL,
  work_date      DATE NOT NULL,
  check_in       DATETIME NULL,
  check_out      DATETIME NULL,
  worked_minutes INT GENERATED ALWAYS AS (TIMESTAMPDIFF(MINUTE, check_in, check_out)) STORED,
  status         ENUM('present','late','absent') NOT NULL DEFAULT 'present',
  PRIMARY KEY (attendance_id),
  UNIQUE KEY uq_attendance_day (employee_id, work_date),
  KEY ix_attendance_shift (shift_id),
  CONSTRAINT fk_att_employee FOREIGN KEY (employee_id) REFERENCES employees (employee_id) ON DELETE CASCADE,
  CONSTRAINT fk_att_shift    FOREIGN KEY (shift_id)    REFERENCES shifts (shift_id) ON DELETE SET NULL,
  CONSTRAINT ck_att_times    CHECK (check_out IS NULL OR check_in IS NULL OR check_out >= check_in)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 20. employee_availability : recurring weekly availability
--     day_of_week: 1 = Monday ... 7 = Sunday
-- ---------------------------------------------------------------------
CREATE TABLE employee_availability (
  availability_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  employee_id     BIGINT UNSIGNED NOT NULL,
  day_of_week     TINYINT UNSIGNED NOT NULL,
  start_time      TIME NOT NULL,
  end_time        TIME NOT NULL,
  PRIMARY KEY (availability_id),
  UNIQUE KEY uq_availability_slot (employee_id, day_of_week, start_time),
  CONSTRAINT fk_avail_employee FOREIGN KEY (employee_id) REFERENCES employees (employee_id) ON DELETE CASCADE,
  CONSTRAINT ck_avail_day      CHECK (day_of_week BETWEEN 1 AND 7),
  CONSTRAINT ck_avail_times    CHECK (end_time > start_time)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- 21. employee_payments : basic employee payment records
-- ---------------------------------------------------------------------
CREATE TABLE employee_payments (
  employee_payment_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  employee_id         BIGINT UNSIGNED NOT NULL,
  assignment_id       BIGINT UNSIGNED NULL,
  amount              DECIMAL(10,2) NOT NULL,
  payment_type        ENUM('job_payout','salary','bonus') NOT NULL DEFAULT 'job_payout',
  payment_date        DATE NOT NULL,
  remarks             VARCHAR(255) NULL,
  recorded_by         BIGINT UNSIGNED NOT NULL,
  created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (employee_payment_id),
  KEY ix_emppay_employee (employee_id, payment_date),
  KEY ix_emppay_assignment (assignment_id),
  CONSTRAINT fk_emppay_employee   FOREIGN KEY (employee_id)   REFERENCES employees (employee_id),
  CONSTRAINT fk_emppay_assignment FOREIGN KEY (assignment_id) REFERENCES job_assignments (assignment_id) ON DELETE SET NULL,
  CONSTRAINT fk_emppay_recorder   FOREIGN KEY (recorded_by)   REFERENCES users (user_id),
  CONSTRAINT ck_emppay_amount     CHECK (amount > 0)
) ENGINE=InnoDB;

SET FOREIGN_KEY_CHECKS = 1;

-- ---------------------------------------------------------------------
-- Reference data
-- ---------------------------------------------------------------------
INSERT INTO service_categories (name, description) VALUES
  ('Deep Cleaning', 'Home and office deep cleaning'),
  ('Labor',         'General labor and moving help'),
  ('Plumbing',      'Pipe, tap and drainage work'),
  ('Electrical',    'Wiring, fittings and repairs'),
  ('Gardening',     'Lawn, garden and landscaping care');
