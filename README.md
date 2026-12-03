# ELEC 3 – Node.js Programming

**Student Name:** James Patrick Cabaluna  
**Section:** IV-BSIT-C  
**Course:** ELEC 3 – Node.js Programming  
**Academic Year:** 2026

---

## About This Repository

This repository contains my Node.js activities for ELEC 3. It includes basic Node.js programs, HTTP servers, REST APIs, and middleware.

---

# Set 2 Activities

## N4 – Basic HTTP Server

**Folder:** `SET2/n4-server/`

This activity uses Node.js to create a simple HTTP server.

### Features
- Uses the built-in `http` module.
- Runs on port 8000.
- Has Home, About, and Contact pages.
- Shows a 404 page for invalid URLs.

### Available Routes

| URL | Description |
|---|---|
| `/` | Home Page |
| `/about` | About Page |
| `/contact` | Contact Page |
| Other URLs | 404 Page |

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

**Invalid URL**

![N4 Invalid URL](SET2/n4-server/screenshots/invalid.png)

---

## N5 – REST-style API

**Folder:** `SET2/n5-api/`

This activity creates an API for adding, viewing, updating, and deleting student records.

### Features
- Stores student records in an array.
- Starts with three sample students.
- Automatically assigns an ID to new students.
- Supports GET, POST, PUT, and DELETE.
- Returns JSON responses.

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | View all students |
| GET | `/api/students/:id` | View one student |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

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

This activity adds middleware to the N5 Students API.

### Features
- Uses the N5 API as a starting point.
- Logs the request method, URL, and date/time.
- Sets the response type to JSON.
- Uses `next()` to continue to the next middleware.
- Tests the API using Postman.

### Middleware

| Middleware | Description |
|---|---|
| Logger Middleware | Displays request details in the terminal |
| JSON Middleware | Sets the response type to JSON |

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | View all students |
| GET | `/api/students/:id` | View one student |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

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

See `SET2/n6-middleware/N6_answers.docx` for my explanation about middleware.

---

## Conclusion