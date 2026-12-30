// src/app.js

require('dotenv').config();

const express = require('express');
const connectDB = require('./db/mongoose');
const userRouter = require('./routers/user');
const taskRouter = require('./routers/task');

const app = express();

connectDB(); // <-- must be here and actually CALLED (with parentheses)

app.use(express.json());
app.use(userRouter);
app.use(taskRouter);

module.exports = app;