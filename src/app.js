const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const registrationRoutes = require('./routes/registration.routes');
const eventRoutes = require('./routes/event.routes'); // <-- UNCOMMENTED THIS
const userRoutes = require('./routes/user.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/registrations', registrationRoutes);
app.use('/api/events', eventRoutes); // <-- UNCOMMENTED THIS
app.use('/api/users', userRoutes);

sequelize.sync({ alter: true })
    .then(() => console.log('Database synced successfully.'))
    .catch(err => console.error('Database sync failed:', err));

module.exports = app;