exports.requireAuth = (req, res, next) => {
    // MOCK: Simulating a decoded JWT token for a student
    req.user = { user_id: 1, role: 'student' }; 
    next();
};