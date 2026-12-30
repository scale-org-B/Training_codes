// src/db/mongoose.js

const mongoose = require('mongoose');

// Creates a MongoDB connection using promises.
// Resolves on successful connection, logs and exits process on failure
// (since the app cannot function without a database connection).
const connectDB = () => {
    return mongoose
        .connect(process.env.MONGODB_URL)
        .then(() => {
            console.log('Connected to MongoDB successfully!');
        })
        .catch((error) => {
            console.error('Failed to connect to MongoDB:', error.message);
            // Exit the process — there's no point running a server
            // that can't reach its database.
            process.exit(1);
        });
};

module.exports = connectDB;
