// src/middleware/auth.js

const jwt = require('jsonwebtoken');
const User = require('../models/user');

const auth = async (req, res, next) => {
    try {
        // Expect header: Authorization: Bearer <token>
        const authHeader = req.header('Authorization');

        if (!authHeader) {
            throw new Error('No authorization header provided');
        }

        const token = authHeader.replace('Bearer ', '');
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Only accept the token if it belongs to this user AND
        // still exists in their tokens array (i.e. they haven't logged out).
        const user = await User.findOne({
            _id: decoded._id,
            'tokens.token': token
        });

        if (!user) {
            throw new Error('User not found or session expired');
        }

        // Attach the token and user to the request so route handlers
        // (and logout) can use them without re-querying.
        req.token = token;
        req.user = user;

        next();
    } catch (error) {
        res.status(401).send({ error: 'Please authenticate.' });
    }
};

module.exports = auth;
