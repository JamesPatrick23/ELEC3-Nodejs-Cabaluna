
// Name: James Patrick Cabaluna
// Section: IV-BSIT-C
// Activity: N4 - Basic HTTP Server

const http = require("http");

const PORT = 8000;

const server = http.createServer((req, res) => {
    const url = req.url;

    if (url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>Welcome to My Home Page!</h1>
            <p>Name: James Patrick Cabaluna</p>
            <p>Section: IV-BSIT-C</p>
        `);

    } else if (url === "/about") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>About Me</h1>
            <p>Hello! I am James Patrick Cabaluna, a BSIT student.</p>
            <p>I am currently learning Node.js programming.</p>
        `);

    } else if (url === "/contact") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>Contact Me</h1>
            <p>Name: James Patrick Cabaluna</p>
            <p>Email: jamespatrick@example.com</p>
        `);

    } else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end(`
            <h1>404 - Page Not Found</h1>
            <p>Page not found</p>
        `);
    }
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
