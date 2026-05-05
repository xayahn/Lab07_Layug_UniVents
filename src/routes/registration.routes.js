const express = require('express');
const router = express.Router();
const RegistrationController = require('../controllers/registration.controllers');
const { requireAuth } = require('../middlewares/auth');

// POST /api/registrations - Register for an event
router.post('/', requireAuth, RegistrationController.registerForEvent);

// GET /api/registrations/events/:id/roster - Get roster
router.get('/events/:id/roster', RegistrationController.getEventRoster);

module.exports = router;