// src/models/task.js

const mongoose = require('mongoose');

// Schema Definition: structure of a Task document
const taskSchema = new mongoose.Schema(
    {
        description: {
            type: String,
            required: true,
            trim: true
        },
        completed: {
            type: Boolean,
            default: false
        },
        // Links each task to the user who created it.
        // Enables filtering "my tasks only" and cascade delete.
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User'
        }
    },
    {
        // Middleware hook (built into Mongoose): automatically adds
        // and maintains createdAt / updatedAt fields on every save/update.
        timestamps: true
    }
);

// Model Export: makes the Task model available to routers/controllers
const Task = mongoose.model('Task', taskSchema);

module.exports = Task;
