# ER Diagram

This ER diagram describes the main database relationships for College Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for College Learners, College Instructors, College Course Batches, College Assessments, College Fee Ledgers. Key fields include College Learners with College Learner Code, College Learner Name, College Category, Education Management Owner, College Learner Status, College Roll Number, College Class / Batch, College Guardian Name; College Instructors with College Instructor Code, College Instructor Name, College Category, Education Management Owner, College Instructor Status, College Employee Number, College Subject, College Department; College Course Batches with College CourseBatch Code, College CourseBatch Name, College Category, Education Management Owner, College CourseBatch Status, College Batch Code, College Course Name, College Schedule; College Assessments with College Assessment Code, College Assessment Name, College Category, Education Management Owner, College Assessment Status, College Assessment Number, College Assessment Type, College Marks; College Fee Ledgers with College FeeLedger Code, College FeeLedger Name, College Category, Education Management Owner, College FeeLedger Status, College Receipt Number, College Amount, College Payment Status.

## Entity Field Summary

- College Learners: College Learner Code, College Learner Name, College Category, Education Management Owner, College Learner Status, College Roll Number, College Class / Batch, College Guardian Name
- College Instructors: College Instructor Code, College Instructor Name, College Category, Education Management Owner, College Instructor Status, College Employee Number, College Subject, College Department
- College Course Batches: College CourseBatch Code, College CourseBatch Name, College Category, Education Management Owner, College CourseBatch Status, College Batch Code, College Course Name, College Schedule
- College Assessments: College Assessment Code, College Assessment Name, College Category, Education Management Owner, College Assessment Status, College Assessment Number, College Assessment Type, College Marks
- College Fee Ledgers: College FeeLedger Code, College FeeLedger Name, College Category, Education Management Owner, College FeeLedger Status, College Receipt Number, College Amount, College Payment Status
