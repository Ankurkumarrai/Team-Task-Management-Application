# Taskly Pro - Team Task Manager

Taskly Pro is a comprehensive, real-world team collaboration application built with the modern MERN-like stack (React, Node logic, and MongoDB structure). It features role-based access control, project tracking, and an advanced admin management system.

##  Key Features

###  Authentication & Security
*   **Role-Based Access Control (RBAC)**: Distinct permissions for `ADMIN` and `MEMBER` roles.
*   **Unique Credentials**: Enforced unique email addresses and individual passwords for all users.
*   **JWT-ready Simulation**: Secure-feeling login/signup flow with session persistence.

###  Admin Powers
*   **Team Management**: Add, remove, or edit any team member's ID and password.
*   **Role Promotion**: Instantly promote members to Admin or demote them.
*   **Project Oversight**: Create projects and assign them to specific team members.
*   **Task Control**: Create, delete, and assign tasks with specific deadlines.
*   **Urgent Alerts**: Send pulsing "Urgent Action" alerts to specific team members.

###  Member Experience
*   **Restricted View**: Members only see the projects and tasks they are assigned to.
*   **Task Updates**: Update task status (To Do, In Progress, Done).
*   **Alert Notifications**: Visual indicators for urgent tasks flagged by Admins.

##  Technology Stack
*   **Frontend**: React.js (Vite)
*   **Styling**: Tailwind CSS 4.0
*   **Icons**: Lucide React
*   **Routing**: React Router Dom v7
*   **Backend**: Node.js + Express.js
*   **Database**: MongoDB (Mongoose)

---

##  Local Environment Setup

Follow these steps to run Taskly Pro on your computer:

### 1. Prerequisites
*   Install **Node.js** (v18 or higher) from [nodejs.org](https://nodejs.org/).
*   (Optional) Install **MongoDB** if you wish to use a local database.

### 2. Installation
Extract the zip file and open the folder in VS Code. Open your terminal and run:
```bash
npm install
```

### 3. Setup Environment Variables (Optional)
Create a `.env` file in the root directory if you want to connect to a remote MongoDB:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4. Running the Project
You need to run **two** commands in two separate terminals:

**Terminal 1 (Frontend):**
```bash
npm run dev
```

**Terminal 2 (Backend):**
```bash
node server/index.js
```

### 5. Access the App
Open your browser and navigate to:
`http://localhost:5173`

---

##  Demo Accounts
| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@taskly.com` | `password123` |
| **Member** | `ankur@taskly.com` | `password123` |
| **Member** | `akash@taskly.com` | `password123` |
| **Member** | `binish@taskly.com` | `password123` |

---

## Deployment on Railway
1.  Push this code to a **GitHub** repository.
2.  Log in to [Railway.app](https://railway.app/).
3.  Click **"New Project"** > **"Deploy from GitHub repo"**.
4.  Select this repository.
5.  Railway will automatically detect the `package.json` and deploy both the frontend and backend.

