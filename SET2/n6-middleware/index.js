
// Name: James Patrick Cabaluna
// Section: IV-BSIT-C
// Activity: N6 - Middleware
// Date: December 3, 2026

const http = require("http");

const PORT = 8001;

// Sample student records
let students = [
    { id: 1, name: "James Patrick Cabaluna", course: "BSIT" },
    { id: 2, name: "Kurt Bryan Del Rosario", course: "BSHM" },
    { id: 3, name: "Adrian Gamueda", course: "BSBA" }
];

// Middleware 1: Logger Middleware
function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString();

    console.log(
        `[${dateTime}] ${req.method} ${req.url}`
    );

    next();
}

// Middleware 2: JSON Middleware
function jsonMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json");

    next();
}

// List of middlewares
const middlewares = [
    loggerMiddleware,
    jsonMiddleware
];

// Execute middlewares one by one
function runMiddlewares(req, res, middlewares, finalHandler) {
    let index = 0;

    function next() {
        if (index < middlewares.length) {
            const middleware = middlewares[index++];
            middleware(req, res, next);
        } else {
            finalHandler();
        }
    }

    next();
}

// Main API routes
function handleRequest(req, res) {
    const urlParts = req.url.split("/");
    const method = req.method;

    // GET all students
    if (req.url === "/api/students" && method === "GET") {
        res.writeHead(200);
        res.end(JSON.stringify(students, null, 2));

    // GET one student by ID
    } else if (
        urlParts[1] === "api" &&
        urlParts[2] === "students" &&
        urlParts[3] &&
        method === "GET"
    ) {
        const id = parseInt(urlParts[3]);
        const student = students.find(s => s.id === id);

        if (student) {
            res.writeHead(200);
            res.end(JSON.stringify(student, null, 2));
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({ message: "Student not found" }));
        }

    // POST a new student
    } else if (req.url === "/api/students" && method === "POST") {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const newStudent = JSON.parse(body);

                if (!newStudent.name || !newStudent.course) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        message: "Name and course are required"
                    }));
                    return;
                }

                const student = {
                    id: students.length > 0
                        ? Math.max(...students.map(s => s.id)) + 1
                        : 1,
                    name: newStudent.name,
                    course: newStudent.course
                };

                students.push(student);

                res.writeHead(201);
                res.end(JSON.stringify(student, null, 2));

            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({
                    message: "Invalid JSON body"
                }));
            }
        });

    // PUT update student
    } else if (
        urlParts[1] === "api" &&
        urlParts[2] === "students" &&
        urlParts[3] &&
        method === "PUT"
    ) {
        const id = parseInt(urlParts[3]);
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const student = students.find(s => s.id === id);

                if (!student) {
                    res.writeHead(404);
                    res.end(JSON.stringify({
                        message: "Student not found"
                    }));
                    return;
                }

                const updatedData = JSON.parse(body);

                if (!updatedData.name || !updatedData.course) {
                    res.writeHead(400);
                    res.end(JSON.stringify({
                        message: "Name and course are required"
                    }));
                    return;
                }

                student.name = updatedData.name;
                student.course = updatedData.course;

                res.writeHead(200);
                res.end(JSON.stringify(student, null, 2));

            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({
                    message: "Invalid JSON body"
                }));
            }
        });

    // DELETE a student
    } else if (
        urlParts[1] === "api" &&
        urlParts[2] === "students" &&
        urlParts[3] &&
        method === "DELETE"
    ) {
        const id = parseInt(urlParts[3]);
        const index = students.findIndex(s => s.id === id);

        if (index !== -1) {
            const deletedStudent = students.splice(index, 1)[0];

            res.writeHead(200);
            res.end(JSON.stringify({
                message: "Student deleted successfully",
                student: deletedStudent
            }, null, 2));
        } else {
            res.writeHead(404);
            res.end(JSON.stringify({
                message: "Student not found"
            }));
        }

    // Invalid endpoint
    } else {
        res.writeHead(404);
        res.end(JSON.stringify({
            message: "Endpoint not found"
        }));
    }
}

// Create HTTP server
const server = http.createServer((req, res) => {
    runMiddlewares(req, res, middlewares, () => {
        handleRequest(req, res);
    });
});

// Start server
server.listen(PORT, () => {
    console.log(`Students API with Middleware is running at http://localhost:${PORT}`);
});
