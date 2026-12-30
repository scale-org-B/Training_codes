// src/models/user.js

const mongoose = require('mongoose');
const validator = require('validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 1. Define the User schema
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
            validate(value) {
                if (!validator.isEmail(value)) {
                    throw new Error('Email is invalid');
                }
            }
        },
        password: {
            type: String,
            required: true,
            trim: true,
            minlength: 7,
            validate(value) {
                if (value.toLowerCase().includes('password')) {
                    throw new Error('Password cannot contain "password"');
                }
            }
        },
        age: {
            type: Number,
            default: 0,
            validate(value) {
                if (value < 0) {
                    throw new Error('Age must be a positive number');
                }
            }
        },
        // Stores active JWTs so a user can be logged in on multiple
        // devices, and individual sessions can be logged out.
        tokens: [
            {
                token: {
                    type: String,
                    required: true
                }
            }
        ]
    },
    {
        timestamps: true
    }
);

// Virtual relationship: not stored in the DB, lets us populate
// all tasks that belong to this user (owner field on Task model).
userSchema.virtual('tasks', {
    ref: 'Task',
    localField: '_id',
    foreignField: 'owner'
});

// Hide sensitive fields whenever a user document is converted
// to JSON (e.g. res.send(user), JSON.stringify(user)).
userSchema.methods.toJSON = function () {
    const user = this;
    const userObject = user.toObject();

    delete userObject.password;
    delete userObject.tokens;

    return userObject;
};

// 3. Generate a JWT for this user and store it on the tokens array,
// so it can be invalidated later on logout.
userSchema.methods.generateAuthToken = async function () {
    const user = this;
    const token = jwt.sign({ _id: user._id.toString() }, process.env.JWT_SECRET, {
        expiresIn: '7 days'
    });

    user.tokens = user.tokens.concat({ token });
    await user.save();

    return token;
};

// Static method used at login time to find a user by credentials
// and verify the password against the stored hash.
userSchema.statics.findByCredentials = async (email, password) => {
    const user = await User.findOne({ email });

    if (!user) {
        throw new Error('Unable to login');
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new Error('Unable to login');
    }

    return user;
};

// 2. Ensure the password is hashed before saving —
// only re-hash if the password field was actually modified,
// so we don't re-hash an already-hashed password on unrelated updates.
userSchema.pre('save', async function (next) {
    const user = this;

    if (user.isModified('password')) {
        user.password = await bcrypt.hash(user.password, 8);
    }

    next();
});

// Cascade delete: when a user is removed, delete all of their tasks too.
userSchema.pre('deleteOne', { document: true, query: false }, async function (next) {
    const user = this;
    await mongoose.model('Task').deleteMany({ owner: user._id });
    next();
});

// 4. Model export
const User = mongoose.model('User', userSchema);

module.exports = User;
