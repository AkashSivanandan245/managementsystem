# 🎓 Student Management System

Full-stack CRUD app — React + Express + PostgreSQL.

## Live Link :
https://managementsystem1.onrender.com

## Features
- Add, view, edit, delete students
- Search by name, email, course
- Grade badges + dashboard stats

## Tech Stack
- **Frontend**: React, Axios → deployed on Render (Static Site)
- **Backend**: Node.js, Express → deployed on Render (Web Service)
- **Database**: PostgreSQL → Render managed DB

## Folder Structure
```
student-management/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/index.html
│   └── src/
│       ├── App.js
│       ├── api.js
│       ├── index.js / index.css
│       └── components/
│           ├── StudentForm.js
│           └── StudentTable.js
└── README.md
```

## Local Setup

### Prerequisites
- Node.js 18+
- PostgreSQL running locally

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your local DB credentials
npm run dev
```

### Frontend
```bash
cd frontend
npm install
# Create .env with: REACT_APP_API_URL=http://localhost:5000
npm start
```

## Environment Variables

### Backend
| Variable | Example | Description |
|----------|---------|-------------|
| PORT | 5000 | Server port |
| DATABASE_URL | postgresql://... | PostgreSQL connection string |
| NODE_ENV | development | Environment |

### Frontend
| Variable | Example | Description |
|----------|---------|-------------|
| REACT_APP_API_URL | https://your-backend.onrender.com | Backend URL |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/students | Get all students |
| GET | /api/students/:id | Get one student |
| POST | /api/students | Create student |
| PUT | /api/students/:id | Update student |
| DELETE | /api/students/:id | Delete student |

## Deployment (Render)
See deployment steps in DEPLOY.md

## Screenshots
<img width="1900" height="906" alt="image" src="https://github.com/user-attachments/assets/8cee896e-19df-4aa5-b4ca-c65cce318133" />


