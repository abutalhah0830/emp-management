const employees = [
  {
    "id": 1,
    "firstName": "Aarav",
    "email": "employee1@example.com",
    "password": "123",
    "taskCount": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Prepare sales report",
        "description": "Compile sales data for Q1 and generate summary report.",
        "date": "2025-05-20",
        "category": "Reports"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Update client database",
        "description": "Ensure all client contact info is current.",
        "date": "2025-05-15",
        "category": "Data Entry"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Call supplier for restock",
        "description": "Call supplier XYZ to confirm inventory shipment.",
        "date": "2025-05-10",
        "category": "Operations"
      }
    ]
  },
  {
    "id": 2,
    "firstName": "Isha",
    "email": "employee2@example.com",
    "password": "123",
    "taskCount": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Design product flyer",
        "description": "Create a flyer for the new product launch campaign.",
        "date": "2025-05-21",
        "category": "Marketing"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Team meeting notes",
        "description": "Summarize and distribute team meeting notes.",
        "date": "2025-05-17",
        "category": "Communication"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Code review",
        "description": "Review and comment on junior developer's pull request.",
        "date": "2025-05-14",
        "category": "Development"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "title": "Client feedback analysis",
        "description": "Analyze feedback from last client survey.",
        "date": "2025-05-20",
        "category": "Customer Service"
      }
    ]
  },
  {
    "id": 3,
    "firstName": "Rohan",
    "email": "employee3@example.com",
    "password": "123",
    "taskCount": {
      "active": 2,
      "newTask": 2,
      "completed": 2,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Schedule interviews",
        "description": "Book slots for software developer candidates.",
        "date": "2025-05-20",
        "category": "HR"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Review resumes",
        "description": "Filter out resumes based on job description.",
        "date": "2025-05-18",
        "category": "HR"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Employee onboarding session",
        "description": "Conduct onboarding for new joiners.",
        "date": "2025-05-15",
        "category": "HR"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "File audit documents",
        "description": "Sort and file compliance documents.",
        "date": "2025-05-12",
        "category": "Compliance"
      },
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Policy update draft",
        "description": "Draft a revision of the company leave policy.",
        "date": "2025-05-20",
        "category": "HR"
      }
    ]
  },
  {
    "id": 4,
    "firstName": "Neha",
    "email": "employee4@example.com",
    "password": "123",
    "taskCount": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Deploy web update",
        "description": "Push latest frontend changes to production.",
        "date": "2025-05-20",
        "category": "IT"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Bug fix report",
        "description": "List and fix critical bugs from last sprint.",
        "date": "2025-05-16",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Server patching",
        "description": "Patch outdated servers on internal network.",
        "date": "2025-05-10",
        "category": "IT"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "title": "Monitor traffic logs",
        "description": "Analyze logs for anomalies.",
        "date": "2025-05-20",
        "category": "Security"
      }
    ]
  },
  {
    "id": 5,
    "firstName": "Kunal",
    "email": "employee5@example.com",
    "password": "123",
    "taskCount": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Backup user data",
        "description": "Initiate backup of all user data from Q2.",
        "date": "2025-05-20",
        "category": "IT"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Create user manuals",
        "description": "Draft how-to guides for the internal tool.",
        "date": "2025-05-14",
        "category": "Documentation"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Run training session",
        "description": "Conduct software training for new hires.",
        "date": "2025-05-13",
        "category": "Training"
      }
    ]
  }
];


const admin = [
  {
    "id": 1,
    "email": "admin@example.com",
    "password": "123"
  }
];
export const setLocalStorage =()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}
export const getLocalStorage=() =>{
    const employees=JSON.parse(localStorage.getItem('employees'))
    const admin=JSON.parse(localStorage.getItem('admin'))
    return {employees, admin}

}

