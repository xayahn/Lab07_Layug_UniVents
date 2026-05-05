const { Event } = require('../models');

// GET /api/events
exports.getAllEvents = async (req, res) => {
    try {
        const events = await Event.findAll();
        res.status(200).json({ status: 'success', data: events });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

// POST /api/events
exports.createEvent = async (req, res) => {
    try {
        const newEvent = await Event.create(req.body);
        res.status(201).json({ status: 'success', data: newEvent });
    } catch (error) {
        res.status(400).json({ status: 'error', message: error.message });
    }
};