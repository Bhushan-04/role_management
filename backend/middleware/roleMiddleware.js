const adminOnly = (req, res, next) => {
    // req.user is populated by the 'protect' middleware from Phase 2
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ message: "Access denied. Admin privileges required." });
    }
};

module.exports = { adminOnly };