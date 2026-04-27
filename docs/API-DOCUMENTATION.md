# API Documentation

The backend exposes REST APIs for College Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/CollegeLearner` | List College Learners |
| POST | `/api/domain/CollegeLearner` | Create College Learners entry |
| GET | `/api/domain/CollegeInstructor` | List College Instructors |
| POST | `/api/domain/CollegeInstructor` | Create College Instructors entry |
| GET | `/api/domain/CollegeCourseBatch` | List College Course Batches |
| POST | `/api/domain/CollegeCourseBatch` | Create College Course Batches entry |
| GET | `/api/domain/CollegeAssessment` | List College Assessments |
| POST | `/api/domain/CollegeAssessment` | Create College Assessments entry |
| GET | `/api/domain/CollegeFeeLedger` | List College Fee Ledgers |
| POST | `/api/domain/CollegeFeeLedger` | Create College Fee Ledgers entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```
