# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class CollegeLearner {
    +learnerCode
    +name
    +category
    +ownerName
    +status
    +rollNo
  }
  class CollegeInstructor {
    +instructorCode
    +name
    +category
    +ownerName
    +status
    +employeeNo
  }
  class CollegeCourseBatch {
    +courseBatchCode
    +name
    +category
    +ownerName
    +status
    +batchCode
  }
  class CollegeAssessment {
    +assessmentCode
    +name
    +category
    +ownerName
    +status
    +assessmentNo
  }
  class CollegeFeeLedger {
    +feeLedgerCode
    +name
    +category
    +ownerName
    +status
    +receiptNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  CollegeLearner --> CollegeInstructor
  CollegeLearner --> CollegeCourseBatch
  CollegeLearner --> CollegeAssessment
  CollegeLearner --> CollegeFeeLedger
  User --> AuditLog
```
