// src/routers/user.js

const express = require('express');
const User = require('../models/user');
const auth = require('../middleware/auth');

const router = new express.Router();

// Signup — POST /users
router.post('/users', async (req, res) => {
    const user = new User(req.body);

    try {
        await user.save();
        const token = await user.generateAuthToken();
        res.status(201).send({ user, token });
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
});

// Login — POST /users/login
router.post('/users/login', async (req, res) => {
    try {
        const user = await User.findByCredentials(req.body.email, req.body.password);
        const token = await user.generateAuthToken();
        res.send({ user, token });
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
});

// Logout current session — POST /users/logout
router.post('/users/logout', auth, async (req, res) => {
    try {
        req.user.tokens = req.user.tokens.filter((tokenObj) => {
            return tokenObj.token !== req.token;
        });
        await req.user.save();
        res.send({ message: 'Logged out successfully' });
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

// Logout ALL sessions — POST /users/logoutAll
router.post('/users/logoutAll', auth, async (req, res) => {
    try {
        req.user.tokens = [];
        await req.user.save();
        res.send({ message: 'Logged out of all sessions' });
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

// Get own profile — GET /users/me
router.get('/users/me', auth, async (req, res) => {
    res.send(req.user);
});

// Update own profile — PATCH /users/me
router.patch('/users/me', auth, async (req, res) => {
    const updates = Object.keys(req.body);
    const allowedUpdates = ['name', 'email', 'password', 'age'];
    const isValidOperation = updates.every((update) => allowedUpdates.includes(update));

    if (!isValidOperation) {
        return res.status(400).send({ error: 'Invalid updates!' });
    }

    try {
        updates.forEach((update) => (req.user[update] = req.body[update]));
        await req.user.save(); // triggers pre('save') hash hook if password changed
        res.send(req.user);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
});

// Delete own profile — DELETE /users/me
router.delete('/users/me', auth, async (req, res) => {
    try {
        await req.user.deleteOne(); // triggers cascade delete of tasks
        res.send(req.user);
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

module.exports = router;
