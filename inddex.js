const express = require('express');
const https = require('https');
const fs = require('fs');
const path = require('path');

const app = express();

// SSL/TLS certificates
const options = {
    key: fs.readFileSync('server.key'),
    cert: fs.readFileSync('server.cert')
};

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Middleware to parse query parameters
app.use(express.urlencoded({ extended: true }));

// Route to handle GET request from the form
app.get('/wellness.html/transmitting', (req, res) => {
    const email = req.query.email; // Get the email parameter from the query string
    res.send(`GET RESPONSE: Received email: ${email}`);
});

// Start the HTTPS server
const PORT = 5000;
https.createServer(options, app).listen(PORT, () => {
    console.log(`Server running at https://localhost:${PORT}`);
});
