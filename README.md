# ELEC 3 – Node.js Programming

**Student Name:** James Patrick Cabaluna  
**Section:** IV-BSIT-C  
**Course:** ELEC 3 – Node.js Programming  
**Academic Year:** 2026

---

## About This Repository

This repository contains my Node.js Programming activities for ELEC 3. It demonstrates my understanding of Node.js fundamentals, file management, HTTP servers, REST APIs, and middleware implementation.

---

# Set 2 Activities

## N4 – Basic HTTP Server

**Folder:** `SET2/n4-server/`

This activity demonstrates how to create a basic HTTP server using Node.js and the built-in HTTP module.

### Features
- Creates an HTTP server using the built-in `http` module.
- Runs on port 8000.
- Displays a Home Page with the student's name and section.
- Provides an About Page and Contact Page.
- Returns a 404 Page Not Found response for invalid URLs.
- Uses appropriate HTTP status codes and Content-Type headers.

### Available Routes

| URL | Description |
|---|---|
| `/` | Displays the Home Page |
| `/about` | Displays a short personal description |
| `/contact` | Displays contact information |
| Other URLs | Returns a 404 Page Not Found response |

### How to Run

```powershell
node .\SET2\n4-server\server.js
```

**Server URL:** `http://localhost:8000`

### Screenshots

**Home Page**

![N4 Home Page](SET2/n4-server/screenshots/home.png)

**About Page**

![N4 About Page](SET2/n4-server/screenshots/about.png)

**Contact Page**

![N4 Contact Page](SET2/n4-server/screenshots/contact.png)

**Invalid URL – 404 Page**

![N4 Invalid URL](SET2/n4-server/screenshots/invalid.png)

---

## N5 – REST-style API

**Folder:** `SET2/n5-api/`

This activity demonstrates how to create a REST-style API for managing student records using Node.js and the built-in HTTP module.

### Features
- Uses an in-memory array to store student records.
- Starts with three sample student records.
- Automatically generates an ID when adding a new student.
- Supports GET, POST, PUT, and DELETE methods.
- Returns JSON responses with appropriate HTTP status codes.
- Handles invalid student IDs and endpoints.

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieves all students |
| GET | `/api/students/:id` | Retrieves a student by ID |
| POST | `/api/students` | Adds a new student |
| PUT | `/api/students/:id` | Updates an existing student |
| DELETE | `/api/students/:id` | Deletes a student |

### How to Run

```powershell
node .\SET2\n5-api\index.js
```

**API URL:** `http://localhost:8001`

### Screenshots

**GET – All Students**

![N5 GET All Students](SET2/n5-api/screenshots/GET.png)

**GET – Student by ID**

![N5 GET Student](SET2/n5-api/screenshots/GET_1.png)

**POST – Add Student**

![N5 POST](SET2/n5-api/screenshots/POST.png)

**PUT – Update Student**

![N5 PUT](SET2/n5-api/screenshots/PUT.png)

**DELETE – Remove Student**

![N5 DELETE](SET2/n5-api/screenshots/DELETE.png)

---

## N6 – Middleware and API Testing

**Folder:** `SET2/n6-middleware/`

This activity extends the N5 Students REST API by implementing custom middleware functions to process incoming HTTP requests before they reach the route handlers.

### Features
- Uses the N5 Students API as the starting project.
- Implements a custom Logger Middleware.
- Logs the HTTP method, requested URL, and date/time of every incoming request.
- Implements a JSON Middleware that sets the Content-Type header to `application/json`.
- Uses `next()` to continue middleware execution.
- Tests API endpoints using Postman.

### Middleware Implemented

| Middleware | Description |
|---|---|
| Logger Middleware | Logs the HTTP method, URL, and date/time in the terminal |
| JSON Middleware | Sets the response Content-Type to `application/json` |

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieves all students |
| GET | `/api/students/:id` | Retrieves a student by ID |
| POST | `/api/students` | Adds a new student |
| PUT | `/api/students/:id` | Updates an existing student |
| DELETE | `/api/students/:id` | Deletes a student |

### How to Run

```powershell
node .\SET2\n6-middleware\index.js
```

**API URL:** `http://localhost:8001`

### Screenshots

**GET – All Students**

![N6 GET All Students](SET2/n6-middleware/screenshots/GET.png)

**GET – Student by ID**

![N6 GET Student](SET2/n6-middleware/screenshots/GET_1.png)

**POST – Add Student**

![N6 POST](SET2/n6-middleware/screenshots/POST.png)

**PUT – Update Student**

![N6 PUT](SET2/n6-middleware/screenshots/PUT.png)

**DELETE – Remove Student**

![N6 DELETE](SET2/n6-middleware/screenshots/DELETE.png)

### Written Explanation

See `SET2/n6-middleware/N6_answers.docx` for the written explanation about middleware and its role in the request-response cycle.

---

## Conclusion

Through these activities, I gained practical experience in creating HTTP servers, developing REST-style APIs, handling student records, and implementing middleware using Node.js. I also learned how to test API endpoints using Postman and organize my programming activities using Git and GitHub.