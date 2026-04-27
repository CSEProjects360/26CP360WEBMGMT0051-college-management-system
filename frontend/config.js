window.PROJECT_CONFIG = {
  "projectName": "college-management-system",
  "displayName": "College Management",
  "shortDescription": "College Management for education management workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready college management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Academic Admin",
    "Teacher",
    "Student Coordinator",
    "Account Clerk"
  ],
  "useCases": [
    "Manage college learners for College Management",
    "Track college instructors and operational ownership",
    "Run enroll learner workflow",
    "Generate college reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "split-console",
  "visualIdentity": {
    "icon": "GraduationCap",
    "heroTitle": "College Management Workspace",
    "heroSubtitle": "College Management workspace for college learners, college instructors, college course batches, college assessments, guided workflows, reports, and audit history.",
    "vectorTitle": "College Management vector dashboard",
    "vectorMotifs": [
      "College Learners",
      "College Instructors",
      "College Course Batches",
      "College Assessments",
      "College Fee Ledgers"
    ],
    "badge": "Academic Major Project",
    "vectorStyle": "education-workflow"
  },
  "sidebarGroups": [
    {
      "group": "Academic Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "GraduationCap",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "College Learners",
          "icon": "UsersRound",
          "route": "/college-learners",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "College Instructors",
          "icon": "UserRoundCheck",
          "route": "/college-instructors",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "College Course Batches",
          "icon": "BookOpen",
          "route": "/college-course-batches",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "College Assessments",
          "icon": "ClipboardCheck",
          "route": "/college-assessments",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "College Fee Ledgers",
          "icon": "Receipt",
          "route": "/college-fee-ledgers",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Enroll Learner",
          "icon": "ClipboardCheck",
          "route": "/college-workflows/enroll-learner",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Record Attendance",
          "icon": "ClipboardCheck",
          "route": "/college-workflows/record-attendance",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Publish Academic Report",
          "icon": "ClipboardCheck",
          "route": "/college-workflows/publish-academic-report",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "FileBarChart",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "CollegeLearner",
      "plural": "College Learners",
      "route": "/college-learners",
      "icon": "UsersRound",
      "fields": [
        {
          "name": "learnerCode",
          "label": "College Learner Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "College Learner Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "College Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "College Learner Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "rollNo",
          "label": "College Roll Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "className",
          "label": "College Class / Batch",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "guardianName",
          "label": "College Guardian Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "College Learners",
        "createAction": "Add College Learner",
        "intro": "College Management uses college learners to handle college operations with domain-specific tracking.",
        "searchPlaceholder": "Search college learners by code, name, category, owner, or status...",
        "emptyState": "No college learners have been added yet.",
        "successMessage": "College Learner saved successfully.",
        "validationMessage": "Please enter valid college learners details."
      },
      "seed": [
        {
          "learnerCode": "CL-2026-0001",
          "name": "Aarav Sharma",
          "category": "College Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "rollNo": "CL-2026-0001",
          "className": "Class 8-A",
          "guardianName": "Aarav Sharma",
          "title": "College Semester Enrollment File"
        },
        {
          "learnerCode": "CL-2026-0002",
          "name": "Diya Patel",
          "category": "College Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "rollNo": "CL-2026-0002",
          "className": "Class 9-B",
          "guardianName": "Diya Patel",
          "title": "College Scholarship Review List"
        },
        {
          "learnerCode": "CL-2026-0003",
          "name": "Rohan Mehta",
          "category": "College Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "rollNo": "CL-2026-0003",
          "className": "Batch 2026",
          "guardianName": "Rohan Mehta",
          "title": "College Certificate Issue Queue"
        },
        {
          "learnerCode": "CL-2026-0004",
          "name": "Ananya Rao",
          "category": "College Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "rollNo": "CL-2026-0004",
          "className": "Grade 10-C",
          "guardianName": "Ananya Rao",
          "title": "College Class 10 Science Batch"
        },
        {
          "learnerCode": "CL-2026-0005",
          "name": "Kabir Singh",
          "category": "College Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "rollNo": "CL-2026-0005",
          "className": "Class 8-A",
          "guardianName": "Kabir Singh",
          "title": "College Semester Enrollment File"
        },
        {
          "learnerCode": "CL-2026-0006",
          "name": "Isha Nair",
          "category": "College Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "rollNo": "CL-2026-0006",
          "className": "Class 9-B",
          "guardianName": "Isha Nair",
          "title": "College Scholarship Review List"
        },
        {
          "learnerCode": "CL-2026-0007",
          "name": "Arjun Verma",
          "category": "College Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "rollNo": "CL-2026-0007",
          "className": "Batch 2026",
          "guardianName": "Arjun Verma",
          "title": "College Certificate Issue Queue"
        },
        {
          "learnerCode": "CL-2026-0008",
          "name": "Meera Iyer",
          "category": "College Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "rollNo": "CL-2026-0008",
          "className": "Grade 10-C",
          "guardianName": "Meera Iyer",
          "title": "College Class 10 Science Batch"
        },
        {
          "learnerCode": "CL-2026-0009",
          "name": "Vivaan Joshi",
          "category": "College Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "rollNo": "CL-2026-0009",
          "className": "Class 8-A",
          "guardianName": "Vivaan Joshi",
          "title": "College Semester Enrollment File"
        },
        {
          "learnerCode": "CL-2026-0010",
          "name": "Sara Khan",
          "category": "College Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "rollNo": "CL-2026-0010",
          "className": "Class 9-B",
          "guardianName": "Sara Khan",
          "title": "College Scholarship Review List"
        }
      ]
    },
    {
      "name": "CollegeInstructor",
      "plural": "College Instructors",
      "route": "/college-instructors",
      "icon": "UserRoundCheck",
      "fields": [
        {
          "name": "instructorCode",
          "label": "College Instructor Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "College Instructor Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "College Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "College Instructor Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "employeeNo",
          "label": "College Employee Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "subject",
          "label": "College Subject",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "department",
          "label": "College Department",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "College Instructors",
        "createAction": "Manage College Instructor",
        "intro": "College Management uses college instructors to handle college operations with domain-specific tracking.",
        "searchPlaceholder": "Search college instructors by code, name, category, owner, or status...",
        "emptyState": "No college instructors have been added yet.",
        "successMessage": "College Instructor saved successfully.",
        "validationMessage": "Please enter valid college instructors details."
      },
      "seed": [
        {
          "instructorCode": "CI-2026-0001",
          "name": "Aarav Sharma",
          "category": "College Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "employeeNo": "CI-2026-0001",
          "subject": "Northstar Operations College Instructor",
          "department": "College Operations",
          "title": "College Semester Enrollment File"
        },
        {
          "instructorCode": "CI-2026-0002",
          "name": "Diya Patel",
          "category": "College Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "employeeNo": "CI-2026-0002",
          "subject": "Greenfield Services College Instructor",
          "department": "College Service",
          "title": "College Scholarship Review List"
        },
        {
          "instructorCode": "CI-2026-0003",
          "name": "Rohan Mehta",
          "category": "College Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "employeeNo": "CI-2026-0003",
          "subject": "BluePeak Solutions College Instructor",
          "department": "College Review",
          "title": "College Certificate Issue Queue"
        },
        {
          "instructorCode": "CI-2026-0004",
          "name": "Ananya Rao",
          "category": "College Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "employeeNo": "CI-2026-0004",
          "subject": "MetroCare Group College Instructor",
          "department": "College Support",
          "title": "College Class 10 Science Batch"
        },
        {
          "instructorCode": "CI-2026-0005",
          "name": "Kabir Singh",
          "category": "College Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "employeeNo": "CI-2026-0005",
          "subject": "Sunrise Associates College Instructor",
          "department": "College Operations",
          "title": "College Semester Enrollment File"
        },
        {
          "instructorCode": "CI-2026-0006",
          "name": "Isha Nair",
          "category": "College Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "employeeNo": "CI-2026-0006",
          "subject": "Vertex Admin Office College Instructor",
          "department": "College Service",
          "title": "College Scholarship Review List"
        }
      ]
    },
    {
      "name": "CollegeCourseBatch",
      "plural": "College Course Batches",
      "route": "/college-course-batches",
      "icon": "BookOpen",
      "fields": [
        {
          "name": "courseBatchCode",
          "label": "College CourseBatch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "College CourseBatch Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "College Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "College CourseBatch Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "batchCode",
          "label": "College Batch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "courseName",
          "label": "College Course Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "schedule",
          "label": "College Schedule",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "College Course Batches",
        "createAction": "Manage College CourseBatch",
        "intro": "College Management uses college course batches to handle college operations with domain-specific tracking.",
        "searchPlaceholder": "Search college course batches by code, name, category, owner, or status...",
        "emptyState": "No college course batches have been added yet.",
        "successMessage": "College Course Batch saved successfully.",
        "validationMessage": "Please enter valid college course batches details."
      },
      "seed": [
        {
          "courseBatchCode": "CCB-2026-0001",
          "name": "Class 8-A",
          "category": "College Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "batchCode": "CCB-2026-0001",
          "courseName": "Aarav Sharma",
          "schedule": "Northstar Operations College Course Batche 1",
          "title": "College Semester Enrollment File"
        },
        {
          "courseBatchCode": "CCB-2026-0002",
          "name": "Class 9-B",
          "category": "College Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "batchCode": "CCB-2026-0002",
          "courseName": "Diya Patel",
          "schedule": "Greenfield Services College Course Batche 2",
          "title": "College Scholarship Review List"
        },
        {
          "courseBatchCode": "CCB-2026-0003",
          "name": "Batch 2026",
          "category": "College Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "batchCode": "CCB-2026-0003",
          "courseName": "Rohan Mehta",
          "schedule": "BluePeak Solutions College Course Batche 3",
          "title": "College Certificate Issue Queue"
        },
        {
          "courseBatchCode": "CCB-2026-0004",
          "name": "Grade 10-C",
          "category": "College Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "batchCode": "CCB-2026-0004",
          "courseName": "Ananya Rao",
          "schedule": "MetroCare Group College Course Batche 4",
          "title": "College Class 10 Science Batch"
        },
        {
          "courseBatchCode": "CCB-2026-0005",
          "name": "Class 8-A",
          "category": "College Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "batchCode": "CCB-2026-0005",
          "courseName": "Kabir Singh",
          "schedule": "Sunrise Associates College Course Batche 5",
          "title": "College Semester Enrollment File"
        },
        {
          "courseBatchCode": "CCB-2026-0006",
          "name": "Class 9-B",
          "category": "College Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "batchCode": "CCB-2026-0006",
          "courseName": "Isha Nair",
          "schedule": "Vertex Admin Office College Course Batche 6",
          "title": "College Scholarship Review List"
        }
      ]
    },
    {
      "name": "CollegeAssessment",
      "plural": "College Assessments",
      "route": "/college-assessments",
      "icon": "ClipboardCheck",
      "fields": [
        {
          "name": "assessmentCode",
          "label": "College Assessment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "College Assessment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "College Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "College Assessment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "assessmentNo",
          "label": "College Assessment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "assessmentType",
          "label": "College Assessment Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "marks",
          "label": "College Marks",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "College Assessments",
        "createAction": "Manage College Assessment",
        "intro": "College Management uses college assessments to handle college operations with domain-specific tracking.",
        "searchPlaceholder": "Search college assessments by code, name, category, owner, or status...",
        "emptyState": "No college assessments have been added yet.",
        "successMessage": "College Assessment saved successfully.",
        "validationMessage": "Please enter valid college assessments details."
      },
      "seed": [
        {
          "assessmentCode": "CA-2026-0001",
          "name": "Aarav Sharma",
          "category": "College Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "assessmentNo": "CA-2026-0001",
          "assessmentType": "College Operations",
          "marks": "Northstar Operations College Assessment 1",
          "title": "College Semester Enrollment File"
        },
        {
          "assessmentCode": "CA-2026-0002",
          "name": "Diya Patel",
          "category": "College Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "assessmentNo": "CA-2026-0002",
          "assessmentType": "College Service",
          "marks": "Greenfield Services College Assessment 2",
          "title": "College Scholarship Review List"
        },
        {
          "assessmentCode": "CA-2026-0003",
          "name": "Rohan Mehta",
          "category": "College Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "assessmentNo": "CA-2026-0003",
          "assessmentType": "College Review",
          "marks": "BluePeak Solutions College Assessment 3",
          "title": "College Certificate Issue Queue"
        },
        {
          "assessmentCode": "CA-2026-0004",
          "name": "Ananya Rao",
          "category": "College Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "assessmentNo": "CA-2026-0004",
          "assessmentType": "College Support",
          "marks": "MetroCare Group College Assessment 4",
          "title": "College Class 10 Science Batch"
        },
        {
          "assessmentCode": "CA-2026-0005",
          "name": "Kabir Singh",
          "category": "College Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "assessmentNo": "CA-2026-0005",
          "assessmentType": "College Operations",
          "marks": "Sunrise Associates College Assessment 5",
          "title": "College Semester Enrollment File"
        },
        {
          "assessmentCode": "CA-2026-0006",
          "name": "Isha Nair",
          "category": "College Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "assessmentNo": "CA-2026-0006",
          "assessmentType": "College Service",
          "marks": "Vertex Admin Office College Assessment 6",
          "title": "College Scholarship Review List"
        }
      ]
    },
    {
      "name": "CollegeFeeLedger",
      "plural": "College Fee Ledgers",
      "route": "/college-fee-ledgers",
      "icon": "Receipt",
      "fields": [
        {
          "name": "feeLedgerCode",
          "label": "College FeeLedger Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "College FeeLedger Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "College Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "College FeeLedger Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "receiptNo",
          "label": "College Receipt Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "College Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "College Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "College Fee Ledgers",
        "createAction": "Manage College FeeLedger",
        "intro": "College Management uses college fee ledgers to handle college operations with domain-specific tracking.",
        "searchPlaceholder": "Search college fee ledgers by code, name, category, owner, or status...",
        "emptyState": "No college fee ledgers have been added yet.",
        "successMessage": "College Fee Ledger saved successfully.",
        "validationMessage": "Please enter valid college fee ledgers details."
      },
      "seed": [
        {
          "feeLedgerCode": "CFL-2026-0001",
          "name": "Aarav Sharma",
          "category": "College Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "receiptNo": "CFL-2026-0001",
          "amount": 1250,
          "paymentStatus": "Active",
          "title": "College Semester Enrollment File"
        },
        {
          "feeLedgerCode": "CFL-2026-0002",
          "name": "Diya Patel",
          "category": "College Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "receiptNo": "CFL-2026-0002",
          "amount": 2500,
          "paymentStatus": "Pending Review",
          "title": "College Scholarship Review List"
        },
        {
          "feeLedgerCode": "CFL-2026-0003",
          "name": "Rohan Mehta",
          "category": "College Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "receiptNo": "CFL-2026-0003",
          "amount": 3750,
          "paymentStatus": "Approved",
          "title": "College Certificate Issue Queue"
        },
        {
          "feeLedgerCode": "CFL-2026-0004",
          "name": "Ananya Rao",
          "category": "College Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "receiptNo": "CFL-2026-0004",
          "amount": 5000,
          "paymentStatus": "In Progress",
          "title": "College Class 10 Science Batch"
        },
        {
          "feeLedgerCode": "CFL-2026-0005",
          "name": "Kabir Singh",
          "category": "College Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "receiptNo": "CFL-2026-0005",
          "amount": 6250,
          "paymentStatus": "Closed",
          "title": "College Semester Enrollment File"
        },
        {
          "feeLedgerCode": "CFL-2026-0006",
          "name": "Isha Nair",
          "category": "College Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "receiptNo": "CFL-2026-0006",
          "amount": 7500,
          "paymentStatus": "Escalated",
          "title": "College Scholarship Review List"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "EnrollLearner",
      "label": "Enroll Learner",
      "description": "Enroll Learner for college management with clear steps, ownership, and audit-ready status updates.",
      "route": "/college-workflows/enroll-learner",
      "steps": [
        "Verify Admission Details",
        "Assign Batch",
        "Collect Documents",
        "Confirm Enrollment"
      ],
      "actions": [
        "Verify Admission Details",
        "Assign Batch",
        "Collect Documents",
        "Confirm Enrollment"
      ],
      "serviceMethod": "enrollLearner",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "RecordAttendance",
      "label": "Record Attendance",
      "description": "Record Attendance for college management with clear steps, ownership, and audit-ready status updates.",
      "route": "/college-workflows/record-attendance",
      "steps": [
        "Select Batch",
        "Mark Present Learners",
        "Review Absentees",
        "Save Attendance"
      ],
      "actions": [
        "Select Batch",
        "Mark Present Learners",
        "Review Absentees",
        "Save Attendance"
      ],
      "serviceMethod": "recordAttendance",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "PublishAcademicReport",
      "label": "Publish Academic Report",
      "description": "Publish Academic Report for college management with clear steps, ownership, and audit-ready status updates.",
      "route": "/college-workflows/publish-academic-report",
      "steps": [
        "Collect Assessments",
        "Calculate Result",
        "Review Performance",
        "Publish Report"
      ],
      "actions": [
        "Collect Assessments",
        "Calculate Result",
        "Review Performance",
        "Publish Report"
      ],
      "serviceMethod": "publishAcademicReport",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "education-college",
    "sidebarTitle": "College Management for education management workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "college-management-system",
    "displayName": "College Management",
    "domain": "education-college",
    "designTemplateId": "education-split-console",
    "designTemplateName": "College Management Split Console",
    "style": "education-major-project",
    "styleDescription": "College Management layout with education-workflow visuals and domain-specific controls.",
    "colors": {
      "primary": "#2563eb",
      "accent": "#f59e0b",
      "background": "#f8fafc",
      "surface": "#ffffff",
      "muted": "#dbeafe",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "education-workflow",
    "vectorFamily": "education-college",
    "illustration": {
      "title": "College Management visual",
      "motifs": [
        "College Learners",
        "College Instructors",
        "College Course Batches",
        "College Assessments"
      ]
    },
    "sidebarVariant": "split-console",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "split-console"
    }
  },
  "dashboardTitle": "College Management Command Center",
  "dashboardIntro": "College Management shows college learners, college instructors, college course batches, college assessments, workflows, alerts, and reports.",
  "workflowPanelTitle": "College Management Workflow Board",
  "tableSearchPlaceholder": "Search college learners, college instructors, college course batches...",
  "emptyState": "No college learners found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "GraduationCap",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/college-learners",
      "label": "College Learners",
      "icon": "UsersRound",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/college-instructors",
      "label": "College Instructors",
      "icon": "UserRoundCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/college-course-batches",
      "label": "College Course Batches",
      "icon": "BookOpen",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/college-assessments",
      "label": "College Assessments",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/college-fee-ledgers",
      "label": "College Fee Ledgers",
      "icon": "Receipt",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/college-workflows/enroll-learner",
      "label": "Enroll Learner",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/college-workflows/record-attendance",
      "label": "Record Attendance",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/college-workflows/publish-academic-report",
      "label": "Publish Academic Report",
      "icon": "ClipboardCheck",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "FileBarChart",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Academic Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:CollegeLearner",
      "title": "Total Learners",
      "helper": "count metric from CollegeLearner",
      "sourceEntity": "CollegeLearner",
      "metric": "count",
      "value": "43"
    },
    {
      "key": "domain:CollegeInstructor",
      "title": "Active Instructors",
      "helper": "pendingCount metric from CollegeInstructor",
      "sourceEntity": "CollegeInstructor",
      "metric": "pendingCount",
      "value": "14"
    },
    {
      "key": "domain:CollegeCourseBatch",
      "title": "Open Assessments",
      "helper": "sumValue metric from CollegeCourseBatch",
      "sourceEntity": "CollegeCourseBatch",
      "metric": "sumValue",
      "value": "36"
    },
    {
      "key": "domain:CollegeAssessment",
      "title": "Pending Fees",
      "helper": "todayCount metric from CollegeAssessment",
      "sourceEntity": "CollegeAssessment",
      "metric": "todayCount",
      "value": "32"
    }
  ],
  "domainModules": [
    {
      "title": "College Learners",
      "description": "College Learners module with College Learner Code, College Learner Name, College Category, Education Management Owner.",
      "metric": "35",
      "tone": "blue"
    },
    {
      "title": "College Instructors",
      "description": "College Instructors module with College Instructor Code, College Instructor Name, College Category, Education Management Owner.",
      "metric": "13",
      "tone": "emerald"
    },
    {
      "title": "College Course Batches",
      "description": "College Course Batches module with College CourseBatch Code, College CourseBatch Name, College Category, Education Management Owner.",
      "metric": "13",
      "tone": "amber"
    },
    {
      "title": "College Assessments",
      "description": "College Assessments module with College Assessment Code, College Assessment Name, College Category, Education Management Owner.",
      "metric": "32",
      "tone": "rose"
    },
    {
      "title": "College Fee Ledgers",
      "description": "College Fee Ledgers module with College FeeLedger Code, College FeeLedger Name, College Category, Education Management Owner.",
      "metric": "21",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Verify Admission Details",
    "Assign Batch",
    "Collect Documents",
    "Confirm Enrollment"
  ],
  "quickActions": [
    "Enroll Learner",
    "Record Attendance",
    "Publish Academic Report"
  ],
  "insightPanels": [
    {
      "title": "Enroll Learner",
      "value": "21",
      "description": "Enroll Learner for college management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Record Attendance",
      "value": "15",
      "description": "Record Attendance for college management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Publish Academic Report",
      "value": "12",
      "description": "Publish Academic Report for college management with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "learnerCode",
      "label": "College Learner Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "College Learner Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "College Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Education Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "College Learner Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "rollNo",
      "label": "College Roll Number",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "className",
      "label": "College Class / Batch",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "guardianName",
      "label": "College Guardian Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "CollegeLearner",
    "title": "College Learners",
    "route": "/college-learners",
    "createAction": "Add College Learner",
    "intro": "College Management uses college learners to handle college operations with domain-specific tracking.",
    "searchPlaceholder": "Search college learners by code, name, category, owner, or status...",
    "emptyState": "No college learners have been added yet.",
    "fields": [
      {
        "name": "learnerCode",
        "label": "College Learner Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "College Learner Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "College Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Education Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "College Learner Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "rollNo",
        "label": "College Roll Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "className",
        "label": "College Class / Batch",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "guardianName",
        "label": "College Guardian Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "learnerCode",
        "label": "College Learner Code"
      },
      {
        "key": "name",
        "label": "College Learner Name"
      },
      {
        "key": "category",
        "label": "College Category"
      },
      {
        "key": "ownerName",
        "label": "Education Management Owner"
      },
      {
        "key": "status",
        "label": "College Learner Status"
      },
      {
        "key": "rollNo",
        "label": "College Roll Number"
      },
      {
        "key": "className",
        "label": "College Class / Batch"
      },
      {
        "key": "guardianName",
        "label": "College Guardian Name"
      }
    ]
  },
  "transactionPage": {
    "entityName": "CollegeInstructor",
    "title": "College Instructors",
    "route": "/college-instructors",
    "createAction": "Manage College Instructor",
    "intro": "College Management uses college instructors to handle college operations with domain-specific tracking.",
    "searchPlaceholder": "Search college instructors by code, name, category, owner, or status...",
    "emptyState": "No college instructors have been added yet.",
    "fields": [
      {
        "name": "instructorCode",
        "label": "College Instructor Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "College Instructor Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "College Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Education Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "College Instructor Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "employeeNo",
        "label": "College Employee Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "subject",
        "label": "College Subject",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "department",
        "label": "College Department",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      }
    ],
    "columns": [
      {
        "key": "instructorCode",
        "label": "College Instructor Code"
      },
      {
        "key": "name",
        "label": "College Instructor Name"
      },
      {
        "key": "category",
        "label": "College Category"
      },
      {
        "key": "ownerName",
        "label": "Education Management Owner"
      },
      {
        "key": "status",
        "label": "College Instructor Status"
      },
      {
        "key": "employeeNo",
        "label": "College Employee Number"
      },
      {
        "key": "subject",
        "label": "College Subject"
      },
      {
        "key": "department",
        "label": "College Department"
      }
    ]
  },
  "entityPages": {
    "CollegeLearner": {
      "entityName": "CollegeLearner",
      "title": "College Learners",
      "route": "/college-learners",
      "createAction": "Add College Learner",
      "intro": "College Management uses college learners to handle college operations with domain-specific tracking.",
      "searchPlaceholder": "Search college learners by code, name, category, owner, or status...",
      "emptyState": "No college learners have been added yet.",
      "fields": [
        {
          "name": "learnerCode",
          "label": "College Learner Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "College Learner Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "College Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "College Learner Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "rollNo",
          "label": "College Roll Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "className",
          "label": "College Class / Batch",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "guardianName",
          "label": "College Guardian Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "learnerCode",
          "label": "College Learner Code"
        },
        {
          "key": "name",
          "label": "College Learner Name"
        },
        {
          "key": "category",
          "label": "College Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "College Learner Status"
        },
        {
          "key": "rollNo",
          "label": "College Roll Number"
        },
        {
          "key": "className",
          "label": "College Class / Batch"
        },
        {
          "key": "guardianName",
          "label": "College Guardian Name"
        }
      ]
    },
    "CollegeInstructor": {
      "entityName": "CollegeInstructor",
      "title": "College Instructors",
      "route": "/college-instructors",
      "createAction": "Manage College Instructor",
      "intro": "College Management uses college instructors to handle college operations with domain-specific tracking.",
      "searchPlaceholder": "Search college instructors by code, name, category, owner, or status...",
      "emptyState": "No college instructors have been added yet.",
      "fields": [
        {
          "name": "instructorCode",
          "label": "College Instructor Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "College Instructor Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "College Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "College Instructor Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "employeeNo",
          "label": "College Employee Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "subject",
          "label": "College Subject",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "department",
          "label": "College Department",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "instructorCode",
          "label": "College Instructor Code"
        },
        {
          "key": "name",
          "label": "College Instructor Name"
        },
        {
          "key": "category",
          "label": "College Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "College Instructor Status"
        },
        {
          "key": "employeeNo",
          "label": "College Employee Number"
        },
        {
          "key": "subject",
          "label": "College Subject"
        },
        {
          "key": "department",
          "label": "College Department"
        }
      ]
    },
    "CollegeCourseBatch": {
      "entityName": "CollegeCourseBatch",
      "title": "College Course Batches",
      "route": "/college-course-batches",
      "createAction": "Manage College CourseBatch",
      "intro": "College Management uses college course batches to handle college operations with domain-specific tracking.",
      "searchPlaceholder": "Search college course batches by code, name, category, owner, or status...",
      "emptyState": "No college course batches have been added yet.",
      "fields": [
        {
          "name": "courseBatchCode",
          "label": "College CourseBatch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "College CourseBatch Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "College Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "College CourseBatch Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "batchCode",
          "label": "College Batch Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "courseName",
          "label": "College Course Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "schedule",
          "label": "College Schedule",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "courseBatchCode",
          "label": "College CourseBatch Code"
        },
        {
          "key": "name",
          "label": "College CourseBatch Name"
        },
        {
          "key": "category",
          "label": "College Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "College CourseBatch Status"
        },
        {
          "key": "batchCode",
          "label": "College Batch Code"
        },
        {
          "key": "courseName",
          "label": "College Course Name"
        },
        {
          "key": "schedule",
          "label": "College Schedule"
        }
      ]
    },
    "CollegeAssessment": {
      "entityName": "CollegeAssessment",
      "title": "College Assessments",
      "route": "/college-assessments",
      "createAction": "Manage College Assessment",
      "intro": "College Management uses college assessments to handle college operations with domain-specific tracking.",
      "searchPlaceholder": "Search college assessments by code, name, category, owner, or status...",
      "emptyState": "No college assessments have been added yet.",
      "fields": [
        {
          "name": "assessmentCode",
          "label": "College Assessment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "College Assessment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "College Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "College Assessment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "assessmentNo",
          "label": "College Assessment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "assessmentType",
          "label": "College Assessment Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "marks",
          "label": "College Marks",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "assessmentCode",
          "label": "College Assessment Code"
        },
        {
          "key": "name",
          "label": "College Assessment Name"
        },
        {
          "key": "category",
          "label": "College Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "College Assessment Status"
        },
        {
          "key": "assessmentNo",
          "label": "College Assessment Number"
        },
        {
          "key": "assessmentType",
          "label": "College Assessment Type"
        },
        {
          "key": "marks",
          "label": "College Marks"
        }
      ]
    },
    "CollegeFeeLedger": {
      "entityName": "CollegeFeeLedger",
      "title": "College Fee Ledgers",
      "route": "/college-fee-ledgers",
      "createAction": "Manage College FeeLedger",
      "intro": "College Management uses college fee ledgers to handle college operations with domain-specific tracking.",
      "searchPlaceholder": "Search college fee ledgers by code, name, category, owner, or status...",
      "emptyState": "No college fee ledgers have been added yet.",
      "fields": [
        {
          "name": "feeLedgerCode",
          "label": "College FeeLedger Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "College FeeLedger Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "College Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Education Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "College FeeLedger Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "receiptNo",
          "label": "College Receipt Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "College Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "College Payment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "feeLedgerCode",
          "label": "College FeeLedger Code"
        },
        {
          "key": "name",
          "label": "College FeeLedger Name"
        },
        {
          "key": "category",
          "label": "College Category"
        },
        {
          "key": "ownerName",
          "label": "Education Management Owner"
        },
        {
          "key": "status",
          "label": "College FeeLedger Status"
        },
        {
          "key": "receiptNo",
          "label": "College Receipt Number"
        },
        {
          "key": "amount",
          "label": "College Amount"
        },
        {
          "key": "paymentStatus",
          "label": "College Payment Status"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready college management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage college learners for College Management, Track college instructors and operational ownership, Run enroll learner workflow, Generate college reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "College Management domain modelling, Education Management CRUD and dashboard design, College workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "College Management needs a focused system for college learners, college instructors, college course batches, college assessments, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "College Management domain modelling",
      "Education Management CRUD and dashboard design",
      "College workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  },
  "frontendType": "html-tailwind",
  "frontendName": "HTML + Tailwind",
  "frontendMode": "pure-html"
};

window.API_URL = 'http://localhost:18080/api';
