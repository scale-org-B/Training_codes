// src/routers/task.js

const express = require('express');
const Task = require('../models/task');
const auth = require('../middleware/auth');

const router = new express.Router();

// Create a task — POST /tasks
// Task is automatically linked to the authenticated user as owner.
router.post('/tasks', auth, async (req, res) => {
    const task = new Task({
        ...req.body,
        owner: req.user._id
    });

    try {
        await task.save();
        res.status(201).send(task);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
});

// Get tasks with filtering, pagination, and sorting — GET /tasks
//
// Query params supported:
//   completed=true|false          -> filter by completion status
//   limit=10&skip=0                -> pagination
//   sortBy=createdAt:desc          -> sorting (field:asc or field:desc)
//
// Example:
//   GET /tasks?completed=false&limit=5&skip=0&sortBy=createdAt:desc
router.get('/tasks', auth, async (req, res) => {
    const match = {};
    const sort = {};

    // Filtering
    if (req.query.completed) {
        match.completed = req.query.completed === 'true';
    }

    // Sorting
    if (req.query.sortBy) {
        const parts = req.query.sortBy.split(':');
        sort[parts[0]] = parts[1] === 'desc' ? -1 : 1;
    }

    try {
        await req.user.populate({
            path: 'tasks',
            match,
            options: {
                limit: parseInt(req.query.limit) || undefined,
                skip: parseInt(req.query.skip) || undefined,
                sort
            }
        });

        res.send(req.user.tasks);
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

// Get a single task by id — GET /tasks/:id
// Only returns the task if it belongs to the authenticated user.
router.get('/tasks/:id', auth, async (req, res) => {
    const _id = req.params.id;

    try {
        const task = await Task.findOne({ _id, owner: req.user._id });

        if (!task) {
            return res.status(404).send({ error: 'Task not found' });
        }

        res.send(task);
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

// Update a task — PATCH /tasks/:id
router.patch('/tasks/:id', auth, async (req, res) => {
    const updates = Object.keys(req.body);
    const allowedUpdates = ['description', 'completed'];
    const isValidOperation = updates.every((update) => allowedUpdates.includes(update));

    if (!isValidOperation) {
        return res.status(400).send({ error: 'Invalid updates!' });
    }

    try {
        const task = await Task.findOne({ _id: req.params.id, owner: req.user._id });

        if (!task) {
            return res.status(404).send({ error: 'Task not found' });
        }

        updates.forEach((update) => (task[update] = req.body[update]));
        await task.save();

        res.send(task);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
});

// Delete a task — DELETE /tasks/:id
router.delete('/tasks/:id', auth, async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!task) {
            return res.status(404).send({ error: 'Task not found' });
        }

        res.send(task);
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

module.exports = router;
