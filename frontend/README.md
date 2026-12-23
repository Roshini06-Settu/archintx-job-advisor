# ArchintX – Job Apply & Skill-Gap Advisor

## 1. Project Overview

ArchintX Job Apply & Skill-Gap Advisor is a full-stack web application that helps candidates explore job opportunities and identify the skills they need to improve.

Candidates can browse available jobs, submit their details and resume text, and receive a skill-match percentage with matched and missing skills.

Staff members can log in to manage job postings and view submitted applications.

## 2. Technologies Used

**Frontend**
- React.js
- HTML
- CSS
- JavaScript
- React Router

**Backend**
- Node.js
- Express.js
- REST API
- JWT Authentication
- bcryptjs

**Database**
- MongoDB Atlas
- Mongoose

## 3. Main Features

- View available job opportunities.
- Apply for jobs using applicant details and resume text.
- Calculate skill-match percentage automatically.
- Display matched and missing skills.
- Staff login with authentication.
- Add new job postings.
- Edit existing job postings.
- Close job postings.
- View submitted applications and match scores.

## 4. Database Schema

The application uses MongoDB with three collections.

### Jobs Collection

| Field | Data Type | Description |
|---|---|---|
| title | String | Job title |
| track | String | Job category |
| requiredSkills | Array of Strings | Required skills |
| isOpen | Boolean | Job availability |

### Applications Collection

| Field | Data Type | Description |
|---|---|---|
| name | String | Applicant name |
| email | String | Applicant email |
| resumeText | String | Resume content |
| jobId | ObjectId | Reference to Jobs |
| matchedSkills | Array | Skills found |
| missingSkills | Array | Skills not found |
| matchScore | Number | Match percentage |

### Staff Collection

| Field | Data Type | Description |
|---|---|---|
| email | String | Staff email |
| password | String | Hashed password |

### Database Relationship

- One job can have multiple applications.
- Each application refers to one job using `jobId`.
- Staff members manage job postings and applications.

## 5. Skill Matching Logic

The skill-matching process is performed on the backend.

1. The applicant submits resume text and selects a job.
2. The backend retrieves the selected job's required skills.
3. Resume text is converted to lowercase.
4. Each required skill is checked against the resume text using keyword matching.
5. Skills found are stored in the matched skills list.
6. Skills not found are stored in the missing skills list.
7. The match percentage is calculated.

**Formula:**

Match Score = (Number of Matched Skills / Total Required Skills) × 100

**Example:**

Required Skills:
- Python
- SQL
- Git
- Java

Resume Skills:
- Python
- Git

Matched Skills: Python, Git

Missing Skills: SQL, Java

Match Score = (2 / 4) × 100 = **50%**

The calculated result is stored in the Applications collection.

## 6. Project Folder Structure

```text
archintx-job-advisor/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   │   ├── Job.js
│   │   ├── Application.js
│   │   └── Staff.js
│   ├── routes/
│   │   ├── jobRoutes.js
│   │   ├── applicationRoutes.js
│   │   └── authRoutes.js
│   ├── utils/
│   │   ├── matchSkills.js
│   │   └── createStaff.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
└── README.md
```

## 7. Installation and Setup

**Prerequisites**
- Node.js
- npm
- MongoDB Atlas account
- Visual Studio Code

**Backend Setup**

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_secret
```

Start the backend:

```bash
npm run dev
```

**Frontend Setup**

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend URL displayed in the terminal.

## 8. API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /jobs | View open jobs |
| POST | /jobs | Create a job (staff only) |
| PUT | /jobs/:id | Edit a job (staff only) |
| PATCH | /jobs/:id/close | Close a job (staff only) |
| POST | /applications | Submit an application |
| GET | /admin/applications | View applications (staff only) |
| POST | /auth/login | Staff authentication |

## 9. Security

- Staff passwords are hashed using bcryptjs.
- JWT authentication protects staff-only routes.
- Resume matching is calculated on the backend.
- Environment variables store database connection details and JWT secrets.

## 10. Conclusion

ArchintX Job Apply & Skill-Gap Advisor provides a platform for candidates to explore job opportunities and understand their skill gaps. It also allows staff members to manage job postings and review applications through a secure dashboard.