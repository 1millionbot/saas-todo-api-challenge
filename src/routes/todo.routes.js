const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todo.controller');
const validate = require('../middlewares/validator');
const { createTodoSchema, queryTodoSchema } = require('../models/schemas');

router.get('/', validate(queryTodoSchema), todoController.getTodos);
router.post('/', validate(createTodoSchema), todoController.createTodo);

module.exports = router;