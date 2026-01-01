const User = require('../models/User');
const bcrypt = require('bcrypt');
const { generateToken } = require('../utils/authUtils');

// Email validation regex [cite: 1]
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Password validation: at least 6 chars [cite: 2]
const passwordRegex = /.{6,}/;

// Signup Logic
exports.signup = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        // Validation
        if (!fullName || !email || !password) {
            return res.status(400).json({ message: "Please provide all required fields" });
        }
        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: "Invalid email format" });
        }
        if (!passwordRegex.test(password)) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" });
        }

        // 1. Check if user already exists
        const userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ message: "User already exists" });

        // 2. Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Create User
        const user = await User.create({
            fullName,
            email,
            password: hashedPassword
        });

        // 4. Return Token
        res.status(201).json({
            token: generateToken(user._id),
            user: { id: user._id, fullName: user.fullName, email: user.email, role: user.role }
        });
    } catch (error) {
        console.error("AUTH ERROR:", error);
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// Login Logic
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Please provide email and password" });
        }

        // 1. Verify Credentials
        const user = await User.findOne({ email });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        // 2. Update lastLogin timestamp 
        user.lastLogin = Date.now();
        await user.save();

        // 3. Return Token
        res.status(200).json({
            token: generateToken(user._id),
            user: { id: user._id, fullName: user.fullName, role: user.role }
        });
    } catch (error) {
        console.error("AUTH ERROR:", error);
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// Logout Logic
exports.logout = (req, res) => {
    res.status(200).json({ message: "Logged out successfully" });
};