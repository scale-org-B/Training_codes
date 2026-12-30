// app.js

const mongoose = require('mongoose');
require('dotenv').config();

console.log("Mongo URL loaded:", process.env.MONGO_URL);

mongoose.connect(process.env.MONGO_URL)
   .then(() => console.log('MongoDB connected successfully!'))
   .catch(err => console.error('MongoDB connection error:', err.message));

const userSchema = new mongoose.Schema({
   name: String,
   age: Number,
   email: { type: String, required: true }
});

const User = mongoose.model('User', userSchema);

const newUser = new User({
   name: 'Monika',
   age: 20,
   email: 'monika@example.com'
});

newUser.save()
   .then(() => console.log('User saved successfully!'))
   .catch(err => console.error('Save error:', err.message));