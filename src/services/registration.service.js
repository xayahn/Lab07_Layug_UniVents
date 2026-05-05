const { Event, Registration, User } = require('../models');

class RegistrationService {
    static async processRegistration(userId, eventId) {
        // 1. Validate Event Exists
        const event = await Event.findByPk(eventId);
        if (!event) throw new Error("Event not found");

        // 2. Check for Duplicate Registration
        const existing = await Registration.findOne({ where: { user_id: userId, event_id: eventId } });
        if (existing) throw new Error("You are already registered for this event");

        // 3. CAPACITY CHECK LOGIC (Event Full / Waitlist)
        const currentCount = await Registration.count({ 
            where: { event_id: eventId, status: 'CONFIRMED' } 
        });

        let assignedStatus = 'CONFIRMED';
        if (currentCount >= event.max_capacity) {
            assignedStatus = 'WAITLISTED';
        }

        // 4. Save to Database
        const registration = await Registration.create({
            user_id: userId,
            event_id: eventId,
            status: assignedStatus
        });

        // (Mock) Send Email Notification here
        // EmailService.sendConfirmation(user.email, event.title, assignedStatus);

        return registration;
    }

    static async getEventRoster(eventId) {
        return await Registration.findAll({
            where: { event_id: eventId },
            include: [{ model: User, attributes: ['first_name', 'last_name', 'email'] }]
        });
    }
}

module.exports = RegistrationService;