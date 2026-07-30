const http = require("http");

const PORT = 3000;
const HOST = "0.0.0.0";

const server = http.createServer((request, response) => {
    response.statusCode = 200;
    response.setHeader("Content-Type", "text/plain");
    response.end("Welcome to the Docker World!");
});

server.listen(PORT, HOST, () => {
    console.log(`Server is running on port ${PORT}`);
});
