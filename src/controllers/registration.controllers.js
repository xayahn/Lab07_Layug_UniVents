const RegistrationService = require('../services/registration.service');

exports.registerForEvent = async (req, res) => {
    try {
        // Assume req.user is set by our JWT Authentication Middleware
        const userId = req.user.user_id; 
        const { event_id } = req.body;

        const result = await RegistrationService.processRegistration(userId, event_id);

        res.status(201).json({
            status: 'success',
            message: `Registration processed. Status: ${result.status}`,
            data: result
        });
    } catch (error) {
        res.status(400).json({ status: 'error', message: error.message });
    }
};

exports.getEventRoster = async (req, res) => {
    try {
        const { id } = req.params; // Event ID from URL
        const roster = await RegistrationService.getEventRoster(id);
        
        res.status(200).json({ status: 'success', data: roster });
    } catch (error) {
        res.status(500).json({ status: 'error', message: "Failed to fetch roster" });
    }
};