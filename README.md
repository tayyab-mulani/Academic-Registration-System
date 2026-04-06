# Academic Registration System (ARS)

A full-stack web application for managing university course registration. Supports three user roles — **Student**, **Faculty**, and **Admin** — each with dedicated dashboards and workflows.

---

## Tech Stack

| Layer    | Technology                              |
|----------|-----------------------------------------|
| Backend  | Java 17, Spring Boot 3.3.6, REST API    |
| Frontend | React 18, Material-UI, Axios            |
| Database | MongoDB (Atlas)                         |
| Build    | Maven (backend), npm (frontend)         |

---

## Prerequisites

- Java 17+
- Maven (or use the included `./mvnw` wrapper)
- Node.js 18+ and npm
- A MongoDB Atlas account (free tier is sufficient)

---

## Database Setup

1. Create a free cluster at [cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a database user with read/write access
3. Under **Network Access**, add your IP (or `0.0.0.0/0` for development)
4. Click **Connect → Drivers** and copy your connection string
5. Open `backend/src/main/resources/application.properties` and set:

```properties
spring.data.mongodb.uri=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/ARS?retryWrites=true&w=majority&appName=Cluster0
```

---

## Running the Application

### Backend (runs on port 8080)

```bash
cd backend
./mvnw spring-boot:run
```

> On first run, Maven will download dependencies — this may take a minute.

### Frontend (runs on port 3000)

```bash
cd frontend
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Importing Sample Data

CSV files are included in the project root for bulk imports via the Admin dashboard:

| File            | Import page                        |
|-----------------|------------------------------------|
| `students.csv`  | Admin → Users → Import from CSV    |
| `faculties.csv` | Admin → Users → Import from CSV    |
| `courses.csv`   | Admin → Courses → Import from CSV  |

---

## User Roles

### Admin
- Full CRUD on users (students and faculty) and courses
- Approve or deny faculty course requests
- Bulk import via CSV

### Faculty
- Submit course creation requests (pending admin approval)
- Edit assigned courses (schedule, description, classroom)
- View enrolled students per course

### Student
- Browse and register for available courses
- Time-conflict and prerequisite validation on registration
- Drop enrolled courses
- View course details and schedule

---

## Role Permission Summary

| Action                    | Admin | Faculty             | Student              |
|---------------------------|-------|---------------------|----------------------|
| Add / Delete Users        | Yes   | No                  | No                   |
| Add / Modify / Delete Course | Yes | Request approval   | View / Register / Drop |
| Manage Prerequisites      | Yes   | Request approval    | No                   |
| View Enrolled Students    | Yes   | Yes (own courses)   | No                   |
| Approve Course Requests   | Yes   | No                  | No                   |

---

## Project Structure

```
.
├── backend/                        # Spring Boot application
│   ├── src/main/java/edu/neu/csye6200/
│   │   ├── controller/             # REST controllers
│   │   ├── model/                  # User, Student, Faculty, Course
│   │   ├── repository/             # Spring Data MongoDB repositories
│   │   ├── service/                # Business logic
│   │   ├── config/                 # CORS configuration
│   │   └── utils/                  # Time parsing utilities
│   └── src/main/resources/
│       └── application.properties  # DB connection & server config
│
├── frontend/                       # React application
│   └── src/
│       ├── api.js                  # Centralized Axios API client
│       ├── App.js                  # Route definitions
│       └── components/
│           ├── Admin/
│           ├── Faculty/
│           ├── Student/
│           ├── Login/
│           └── Register/
│
├── courses.csv                     # Sample course data
├── students.csv                    # Sample student data
└── faculties.csv                   # Sample faculty data
```

---

## API Endpoints

### Users (`/users`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/users/login` | Authenticate user |
| POST | `/users/register` | Register new user |
| POST | `/users/addstudent` | Add a single student |
| POST | `/users/addfaculty` | Add a single faculty member |
| POST | `/users/addstudentbatch` | Bulk import students (CSV) |
| POST | `/users/addfacultybatch` | Bulk import faculty (CSV) |
| POST | `/users/update-password` | Change password |
| GET  | `/users/allstudents` | List all students |
| GET  | `/users/allfaculties` | List all faculty |
| PUT  | `/users/updatestudentbystudentId` | Update student |
| PUT  | `/users/updatefacultybyemployeeId` | Update faculty |
| DELETE | `/users/deletestudent/{id}` | Delete student |
| DELETE | `/users/deletefaculty/{id}` | Delete faculty |

### Courses (`/courses`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/courses/add` | Add a single course |
| POST | `/courses/batchadd` | Bulk import courses (CSV) |
| POST | `/courses/registercourse` | Student registers for course |
| POST | `/courses/dropcourse` | Student drops a course |
| GET  | `/courses` | List all courses (sortBy, order params) |
| GET  | `/courses/get/{CRN}` | Get course by CRN |
| PUT  | `/courses/update` | Update course |
| PUT  | `/courses/approve` | Approve or deny a course |
| DELETE | `/courses/delete/{CRN}` | Delete course |
