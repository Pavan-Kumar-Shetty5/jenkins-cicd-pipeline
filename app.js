const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
        <h1>Jenkins CI/CD Pipeline</h1>
        <p>Application deployed successfully!</p>
        <p>Docker + Jenkins + AWS EC2</p>
    `);
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});