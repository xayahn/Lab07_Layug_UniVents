const express = require('express');
const router = express.Router();
const UserController = require('../controllers/user.controller');

// Connect the URL to the controller function
router.post('/register', UserController.registerUser);

module.exports = router;