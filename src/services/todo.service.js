const todoRepository = require('../repositories/todo.repository');

class TodoService {
  async getAllTodos(userId, query) {
    // Aquí aplicamos la lógica de "El Millón de Requests"
    const limit = Math.min(query.limit || 10, 100); // Nunca dejar que pidan más de 100
    const offset = ((query.page || 1) - 1) * limit;
    
    return await todoRepository.findAll(userId, limit, offset);
  }

  async createTodo(userId, todoData) {

    const count = await todoRepository.countActiveByUserId(userId);
    if (count >= 50) {
      const error = new Error('Límite de tareas alcanzado para el plan gratuito');
      error.statusCode = 403;
      throw error;
    }

    return await todoRepository.create({ ...todoData, userId });
  }

  async markAsCompleted(id, userId) {
    const todo = await todoRepository.findById(id, userId);
    
    if (!todo) {
      const error = new Error('Tarea no encontrada');
      error.statusCode = 404;
      throw error;
    }

    return await todoRepository.update(id, { completed: true });
  }
}

module.exports = new TodoService();