# Module Description

College Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows College Learners, College Instructors, College Course Batches, College Assessments, and College Fee Ledgers statistics, insight panels, and domain workflow status.
- College Learners: Manages college learners with college learner code, college learner name, college category, education management owner, college learner status, college roll number, college class / batch, college guardian name.
- College Instructors: Manages college instructors with college instructor code, college instructor name, college category, education management owner, college instructor status, college employee number, college subject, college department.
- College Course Batches: Manages college course batches with college coursebatch code, college coursebatch name, college category, education management owner, college coursebatch status, college batch code, college course name, college schedule.
- College Assessments: Manages college assessments with college assessment code, college assessment name, college category, education management owner, college assessment status, college assessment number, college assessment type, college marks.
- College Fee Ledgers: Manages college fee ledgers with college feeledger code, college feeledger name, college category, education management owner, college feeledger status, college receipt number, college amount, college payment status.
- Enroll Learner: Supports workflow steps such as Verify Admission Details, Assign Batch, Collect Documents, Confirm Enrollment.
- Record Attendance: Supports workflow steps such as Select Batch, Mark Present Learners, Review Absentees, Save Attendance.
- Publish Academic Report: Supports workflow steps such as Collect Assessments, Calculate Result, Review Performance, Publish Report.
- Reports: Provides summary views for College Learners, College Instructors, College Course Batches, College Assessments, and College Fee Ledgers and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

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

## Dashboard Statistics

- Total Learners
- Active Instructors
- Open Assessments
- Pending Fees

## Unique Domain Features

- Enroll Learner: Enroll Learner for college management with clear steps, ownership, and audit-ready status updates.
- Record Attendance: Record Attendance for college management with clear steps, ownership, and audit-ready status updates.
- Publish Academic Report: Publish Academic Report for college management with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: students with admission numbers, programs, semesters, and enrollment status
- People / Owners: faculty members assigned to departments and courses
- Workflows: Enroll Learner, Record Attendance, Publish Academic Report
