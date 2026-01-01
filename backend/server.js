require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const connectDB = require("./config/db");
const User = require('./models/User');


const app = express();

// Middleware
app.use(express.json()); // Essential for parsing login/signup data [cite: 56]
app.use(cors()); // [cite: 130]

connectDB();

// Basic Route for testing
app.get('/', (req, res) => {
    res.send('Mini User Management API is running');
});

app.get("/test-db", async (req, res) => {
    const users = await User.find();
    res.json(users);
});


// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});