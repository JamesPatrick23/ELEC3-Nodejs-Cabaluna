# ELEC 3 - Node.js Programming
## Set 2 Activities

**Student Name:** James Patrick Cabaluna  
**Section:** IV-BSIT-C  
**Course:** ELEC 3 - Node.js Programming  
**Academic Year:** 2026

---

## N4 - Basic HTTP Server

### Description
A basic HTTP server built using Node.js built-in HTTP module. It handles different URLs and displays web pages with the appropriate status codes and Content-Type headers.

### Pages and Routes

| URL | Description |
|---|---|
| `/` | Displays the Home Page with student name and section |
| `/about` | Displays a short description about the student |
| `/contact` | Displays contact information |
| Other URLs | Displays a 404 Page Not Found message |

### Technologies Used
- Node.js
- JavaScript
- Built-in HTTP Module
- Google Chrome

### How to Run
```bash
node server.js
```

**Server URL:** `http://localhost:8000`

### Screenshots
- Home Page
- About Page
- Contact Page
- 404 Page Not Found

---

## N5 - REST-Style API

### Description
A simple REST-style API for managing student records using Node.js built-in HTTP module and an in-memory array. It supports creating, retrieving, updating, and deleting student records.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieves all students |
| GET | `/api/students/:id` | Retrieves a student by ID |
| POST | `/api/students` | Adds a new student |
| PUT | `/api/students/:id` | Updates an existing student |
| DELETE | `/api/students/:id` | Deletes a student |

### Technologies Used
- Node.js
- JavaScript
- Built-in HTTP Module
- Postman

### How to Run
```bash
node index.js
```

**Server URL:** `http://localhost:8001`

### API Testing
All API endpoints were tested using Postman, including successful requests and error handling for non-existing student IDs.

---

## Learning Outcomes

Through these activities, I learned how to create a basic HTTP server, handle different URLs, build REST-style API endpoints, manage student records, and test API requests using Postman.