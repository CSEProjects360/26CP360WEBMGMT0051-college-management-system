# College Management System

`College Management System` is a ready-to-run student project generated from the `management` template. It includes frontend, backend, database, Docker setup, Swagger API docs, demo login, seed data, screenshots, viva questions, project report content, and presentation material.

Project Category: `Web Application`.

This project can be used as a minor project or upgraded into a final-year major/enterprise project with custom modules, new UI, advanced reports, role permissions, payment/export modules, and complete college submission documentation.

## Features

- HTML + Tailwind frontend with protected dashboard
- Node.js + Express backend REST API
- PostgreSQL database
- Docker Compose run system
- Swagger API documentation
- Demo admin login
- CRUD modules
- Dashboard statistics
- Reports and CSV export
- Audit log
- Seed data
- Student documentation pack
- Browser-tested demo screenshots
- Upgrade-ready custom UI design

## Project Modules

`College Learners, College Instructors, College Course Batches, College Assessments, College Fee Ledgers`

## Tech Stack

- Frontend: HTML + Tailwind
- Backend: Node.js + Express
- Database: PostgreSQL
- API Docs: Swagger
- Runtime: Docker Compose

## Demo Login

```txt
Email: admin@example.com
Password: Admin@123
```

## Run Locally

### Prerequisites

Install these tools first:

- Git
- Docker Desktop
- Node.js 20 or newer

### Steps

```bash
git clone <your-repo-url>
cd college-management-system
cd backend
cp .env.example .env
docker compose up --build
```

Open:

```txt
Frontend: http://localhost:13000
Backend API: http://localhost:18080/api
Swagger Docs: http://localhost:18080/api/docs
Health Check: http://localhost:18080/api/health
```

Stop the project:

```bash
cd backend
docker compose down
```

Reset database and seed again:

```bash
cd backend
docker compose down -v
docker compose up --build
```

## Change Master Login Email And Password

Before the first run, edit:

```txt
backend/config/seed.json
```

Change this section:

```json
{
  "admin": {
    "email": "admin@example.com",
    "password": "Admin@123",
    "displayName": "System Admin",
    "role": "admin"
  }
}
```

Then run:

```bash
cd backend
docker compose up --build
```

If you already ran the project once, reset the database so the new admin user is seeded:

```bash
cd backend
docker compose down -v
docker compose up --build
```

## Student Submission Docs

Generated documentation is available in:

```txt
docs/
```

Important files:

- `SYNOPSIS.md`
- `ABSTRACT.md`
- `PROJECT-REPORT.md`
- `MAJOR-PROJECT.md`
- `PRESENTATION-CONTENT.md`
- `PRESENTATION.pptx`
- `VIVA-QUESTIONS.md`
- `TEST-CASES.md`
- `ER-DIAGRAM.md`
- `UML-DIAGRAMS.md`
- `SCREENSHOTS-CHECKLIST.md`
- `screenshots/`
- `diagrams/`

## Screenshots

Demo screenshots are stored in:

```txt
docs/screenshots/
```

Typical screenshots include login page, dashboard, list pages, forms, reports, audit log, and Swagger docs.

## Promotional Upgrade Options

Want this project upgraded so it does not look like a common downloaded project?

Available upgrades:

- Convert minor project to major project
- Convert major project to enterprise-level project
- Change complete UI theme and layout
- Add unique vector images based on your project topic
- Make the project look fresh and different from common downloaded projects
- Add project-specific modules
- Add advanced dashboard analytics
- Add role-based permissions
- Add PDF/Excel export
- Add payment, email, SMS, or notification modules
- Add custom report, synopsis, PPT, viva, and screenshots
- Prepare a complete college submission package

## Contact And Community

For upgrades and customization, contact CSEProjects360:

```txt
WhatsApp: +91 78914 45668
Website: CSEProjects360
```

[Send WhatsApp Message](https://wa.me/917891445668?text=Hello%2C%20I%20want%20to%20upgrade%20my%20student%20project%20with%20a%20unique%20design%20and%20major%20project%20features.)

[Visit CSEProjects360](https://cseprojects360.com)

Scan to message on WhatsApp:

[![WhatsApp QR Code](https://quickchart.io/qr?text=https%3A%2F%2Fwa.me%2F917891445668%3Ftext%3DHello%252C%2520I%2520want%2520to%2520upgrade%2520my%2520student%2520project%2520with%2520a%2520unique%2520design%2520and%2520major%2520project%2520features.&size=180)](https://wa.me/917891445668?text=Hello%2C%20I%20want%20to%20upgrade%20my%20student%20project%20with%20a%20unique%20design%20and%20major%20project%20features.)

Community links:

- WhatsApp Group: request the latest group invite on WhatsApp.
- WhatsApp Channel: request the latest channel link on WhatsApp.
- Telegram Group: request the latest group invite on WhatsApp.
- Telegram Channel: request the latest channel link on WhatsApp.

## Why Customize?

Many student projects look the same because they use the same template, same colors, same dashboard, and same module names. This project factory supports domain-specific modules, configurable design templates, vector illustrations, documentation, and screenshots so your project can look original and presentation-ready.

## Notes

- Change demo credentials before submission.
- Do not commit real API keys or production passwords.
- Use Docker Compose for the easiest local setup.
- If ports are busy, update `backend/.env` and run again.


## Domain-Specific Project Details

A student-ready college management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.

### Target Users

- Academic Admin
- Teacher
- Student Coordinator
- Account Clerk

### Domain Modules

- College Learners: College Learner Code, College Learner Name, College Category, Education Management Owner, College Learner Status, College Roll Number, College Class / Batch, College Guardian Name
- College Instructors: College Instructor Code, College Instructor Name, College Category, Education Management Owner, College Instructor Status, College Employee Number, College Subject, College Department
- College Course Batches: College CourseBatch Code, College CourseBatch Name, College Category, Education Management Owner, College CourseBatch Status, College Batch Code, College Course Name, College Schedule
- College Assessments: College Assessment Code, College Assessment Name, College Category, Education Management Owner, College Assessment Status, College Assessment Number, College Assessment Type, College Marks
- College Fee Ledgers: College FeeLedger Code, College FeeLedger Name, College Category, Education Management Owner, College FeeLedger Status, College Receipt Number, College Amount, College Payment Status

### Workflows

- Enroll Learner: Verify Admission Details -> Assign Batch -> Collect Documents -> Confirm Enrollment
- Record Attendance: Select Batch -> Mark Present Learners -> Review Absentees -> Save Attendance
- Publish Academic Report: Collect Assessments -> Calculate Result -> Review Performance -> Publish Report

### Demo Use Cases

- Manage college learners for College Management
- Track college instructors and operational ownership
- Run enroll learner workflow
- Generate college reports and audit history

### Problem Statement

College Management needs a focused system for college learners, college instructors, college course batches, college assessments, workflows, reports, and audit visibility instead of manual spreadsheets.

### Learning Outcomes

- College Management domain modelling
- Education Management CRUD and dashboard design
- College workflow automation
- Student-ready documentation, screenshots, and Docker deployment
