const express = require('express');
const router = express.Router();
const EventController = require('../controllers/event.controllers'); 

// Connect the URLs to the controller functions
router.get('/', EventController.getAllEvents);
router.post('/', EventController.createEvent);

module.exports = router;