const User = require('../models/User');
const bcrypt = require('bcrypt');

// Get current user info [cite: 43, 49]
exports.getProfile = async (req, res) => {
    res.status(200).json(req.user);
};

// Update profile 
exports.updateProfile = async (req, res) => {
    const { fullName, email } = req.body;
    try {
        const user = await User.findByIdAndUpdate(
            req.user.id,
            { fullName, email },
            { new: true }
        ).select('-password');
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: "Update failed" });
    }
};

// Change Password
exports.changePassword = async (req, res) => {
    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword) {
        return res.status(400).json({ message: "Please provide old and new password" });
    }

    try {
        const user = await User.findById(req.user.id);

        // Match old password
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid old password" });
        }

        // Hash new password
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);

        await user.save();
        res.status(200).json({ message: "Password updated successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error updating password" });
    }
};