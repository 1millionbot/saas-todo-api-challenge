const todoService = require('../services/todo.service');

class TodoController {
  async getTodos(req, res, next) {
    try {
      const userId = req.headers['x-user-id'] || 1; 
      const todos = await todoService.getAllTodos(userId, req.query);
      res.json({ status: 'success', data: todos });
    } catch (error) {
      next(error);
    }
  }

  async createTodo(req, res, next) {
    try {
      const userId = req.headers['x-user-id'] || 1;
      const newTodo = await todoService.createTodo(userId, req.body);
      res.status(201).json({ status: 'success', data: newTodo });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new TodoController();