const { User } = require('../models');

// POST /api/users/register
exports.registerUser = async (req, res) => {
    try {
        const newUser = await User.create(req.body);
        res.status(201).json({ 
            status: 'success', 
            message: 'User successfully created',
            data: newUser 
        });
    } catch (error) {
        res.status(400).json({ status: 'error', message: error.message });
    }
};