const express = require('express');
const tasksRoutes = require('./routes/tasks.routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());
app.use('/tasks', tasksRoutes);
app.use(errorHandler);

module.exports = app;