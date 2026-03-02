const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const todoRoutes = require('./routes/todo.routes');
const errorHandler = require('./middlewares/error.handler');

const app = express();

app.use(helmet()); 
app.use(cors());
app.use(express.json());

app.use('/api/v1/todos', todoRoutes);


app.use(errorHandler);

module.exports = app;