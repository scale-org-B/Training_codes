// src/index.js
//
// Entry point: starts the actual HTTP server.
// Kept separate from src/app.js so tests can import the app
// without starting a real server.

const app = require('./app');

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is up and running on port ${port}`);
});
