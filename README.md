# Employee Management System

A production-ready full-stack web application built with React, Tailwind CSS, Node.js, Express, Neon PostgreSQL, and Firebase Authentication.

## Features

- **Authentication:** Email/Password and Google Sign-in via Firebase.
- **Employee Management:** Full CRUD (Create, Read, Update, Delete) operations.
- **Dashboard:** At-a-glance analytics, department breakdown, and recent hires.
- **UI/UX:** Fully responsive, modern styling with a dark navy & accent color scheme, and toast notifications.
- **Backend:** REST API built with Node.js/Express, guarded by Firebase Auth middleware.
- **Database:** PostgreSQL hosted on Neon DB.

## Folder Structure

\`\`\`
project-root/
├── client/                 # React frontend (Vite)
│   ├── public/
│   ├── src/
│   │   ├── components/     # UI Components (Sidebar, Layout, Modals)
│   │   ├── context/        # Auth Context
│   │   ├── pages/          # Pages (Dashboard, Employees, Login, Register)
│   │   ├── services/       # API Services
│   │   └── firebase.js     # Firebase config
│   └── package.json
└── server/                 # Express backend
    ├── controllers/        # Business logic for routes
    ├── db/                 # PostgreSQL Connection Pool
    ├── middleware/         # Auth verification
    ├── routes/             # API routes
    ├── server.js           # Entry point
    └── package.json
\`\`\`

## Setup Instructions

### 1. Database Setup (Neon PostgreSQL)

Create the employees table in your PostgreSQL database:

\`\`\`sql
CREATE TABLE employees (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  phone VARCHAR(20),
  department VARCHAR(50),
  position VARCHAR(100),
  salary NUMERIC(10, 2),
  date_of_joining DATE,
  status VARCHAR(10) DEFAULT 'Active',
  photo_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
\`\`\`

### 2. Backend Setup

1. Navigate to the \`server\` directory:
   \`\`\`bash
   cd server
   \`\`\`
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Create a \`.env\` file in the \`server\` directory (see Environment Variables).
4. Start the server:
   \`\`\`bash
   npm start
   # or for development (if nodemon is installed globally)
   nodemon server.js
   \`\`\`

### 3. Frontend Setup

1. Navigate to the \`client\` directory:
   \`\`\`bash
   cd client
   \`\`\`
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Create a \`.env\` file in the \`client\` directory (see Environment Variables).
4. Start the Vite development server:
   \`\`\`bash
   npm run dev
   \`\`\`

## Environment Variables

### Client (\`client/.env\`)

\`\`\`
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id

VITE_API_BASE_URL=http://localhost:5000/api
\`\`\`

### Server (\`server/.env\`)

\`\`\`
# PostgreSQL Connection URL
DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require

# Server Port
PORT=5000

# Firebase Admin SDK Credentials (Required for auth middleware)
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_CLIENT_EMAIL=your_firebase_client_email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\\nYOUR_PRIVATE_KEY\\n-----END PRIVATE KEY-----\\n"
\`\`\`

## API Endpoints

- \`GET /api/employees\` - Get all employees (supports pagination, search, filters)
- \`GET /api/employees/stats\` - Get dashboard statistics
- \`GET /api/employees/:id\` - Get single employee by ID
- \`POST /api/employees\` - Create a new employee
- \`PUT /api/employees/:id\` - Update an existing employee
- \`DELETE /api/employees/:id\` - Delete an employee
