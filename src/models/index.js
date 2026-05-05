const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// 1. User Model (Student/Admin)
const User = sequelize.define('User', {
    user_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('student', 'admin'), defaultValue: 'student' },
    first_name: { type: DataTypes.STRING },
    last_name: { type: DataTypes.STRING }
});

// 2. Event Model
const Event = sequelize.define('Event', {
    event_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    location: { type: DataTypes.STRING },
    event_date: { type: DataTypes.DATE, allowNull: false },
    max_capacity: { type: DataTypes.INTEGER, allowNull: false }
});

// 3. Registration Model (Junction Table)
const Registration = sequelize.define('Registration', {
    registration_id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    status: { 
        type: DataTypes.ENUM('CONFIRMED', 'WAITLISTED', 'CANCELLED'), 
        defaultValue: 'CONFIRMED' 
    }
});

// Define Relationships (ERD Mapping)
User.hasMany(Registration, { foreignKey: 'user_id' });
Event.hasMany(Registration, { foreignKey: 'event_id' });
Registration.belongsTo(User, { foreignKey: 'user_id' });
Registration.belongsTo(Event, { foreignKey: 'event_id' });

module.exports = { sequelize, User, Event, Registration };