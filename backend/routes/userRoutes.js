const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/roleMiddleware');
const adminCtrl = require('../controllers/adminController');
const userCtrl = require('../controllers/userController');

// User routes (Authenticated only)
router.get('/me', protect, userCtrl.getProfile);
router.put('/update', protect, userCtrl.updateProfile);
router.put('/change-password', protect, userCtrl.changePassword);

// Admin routes (Authenticated AND Admin only) [cite: 99]
router.get('/admin/users', protect, adminOnly, adminCtrl.getAllUsers);
router.patch('/admin/users/:id/status', protect, adminOnly, adminCtrl.updateUserStatus);

module.exports = router;