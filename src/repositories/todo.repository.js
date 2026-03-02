const pool = require('../config/db');

class TodoRepository {
  async findAll(userId, limit, offset) {
    const query = 'SELECT * FROM todos WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3';
    const { rows } = await pool.query(query, [userId, limit, offset]);
    return rows;
  }

  async countActiveByUserId(userId) {
    const query = 'SELECT COUNT(*) FROM todos WHERE user_id = $1 AND completed = false';
    const { rows } = await pool.query(query, [userId]);
    return parseInt(rows[0].count);
  }

  async create(data) {
    const { title, description, userId } = data;
    const query = 'INSERT INTO todos (title, description, user_id) VALUES ($1, $2, $3) RETURNING *';
    const { rows } = await pool.query(query, [title, description, userId]);
    return rows[0];
  }
}

module.exports = new TodoRepository();