const User = require('../models/User');

// View all users with pagination
exports.getAllUsers = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = 10; // Required pagination limit 
        const skip = (page - 1) * limit;

        const users = await User.find()
            .select('-password')
            .skip(skip)
            .limit(limit);

        const total = await User.countDocuments();

        res.status(200).json({
            users,
            totalPages: Math.ceil(total / limit),
            currentPage: page
        });
    } catch (error) {
        res.status(500).json({ message: "Error fetching users" });
    }
};

// Activate or Deactivate user 
exports.updateUserStatus = async (req, res) => {
    try {
        const { status } = req.body; // 'active' or 'inactive'
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        ).select('-password');

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: "Error updating status" });
    }
};