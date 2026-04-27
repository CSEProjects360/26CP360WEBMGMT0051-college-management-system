# Synopsis

## Project Title

College Management System

## Project Category

Education

## Synopsis

College Management System is a web-based management system designed to help users manage College Learners, College Instructors, College Course Batches, College Assessments, and College Fee Ledgers through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the college domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Enroll Learner: Enroll Learner for college management with clear steps, ownership, and audit-ready status updates.
- Record Attendance: Record Attendance for college management with clear steps, ownership, and audit-ready status updates.
- Publish Academic Report: Publish Academic Report for college management with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- College Learners
- College Instructors
- College Course Batches
- College Assessments
- College Fee Ledgers
- Enroll Learner
- Record Attendance
- Publish Academic Report
- Reports
- Audit Trail

## Technology Stack

- Frontend: HTML + Tailwind
- Backend: Node.js + Express
- Database: PostgreSQL
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- College Learners: College Learner Code, College Learner Name, College Category, Education Management Owner, College Learner Status, College Roll Number, College Class / Batch, College Guardian Name
- College Instructors: College Instructor Code, College Instructor Name, College Category, Education Management Owner, College Instructor Status, College Employee Number, College Subject, College Department
- College Course Batches: College CourseBatch Code, College CourseBatch Name, College Category, Education Management Owner, College CourseBatch Status, College Batch Code, College Course Name, College Schedule
- College Assessments: College Assessment Code, College Assessment Name, College Category, Education Management Owner, College Assessment Status, College Assessment Number, College Assessment Type, College Marks
- College Fee Ledgers: College FeeLedger Code, College FeeLedger Name, College Category, Education Management Owner, College FeeLedger Status, College Receipt Number, College Amount, College Payment Status

## Domain Workflows

- Enroll Learner: Verify Admission Details -> Assign Batch -> Collect Documents -> Confirm Enrollment
- Record Attendance: Select Batch -> Mark Present Learners -> Review Absentees -> Save Attendance
- Publish Academic Report: Collect Assessments -> Calculate Result -> Review Performance -> Publish Report

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```
