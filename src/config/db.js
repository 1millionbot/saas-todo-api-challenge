require('dotenv').config(); // IMPORTANTE: Esto debe estar arriba de todo
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  // Forzamos String por si acaso el pass empieza por números o es null
  password: String(process.env.DB_PASSWORD || ''), 
  port: parseInt(process.env.DB_PORT || '5432'),
  max: 20,
  idleTimeoutMillis: 30000,
});

module.exports = pool;

pool.on('connect', () => {
  console.log('PostgreSQL: Pool de conexiones establecido');
});

pool.on('error', (err) => {
  console.error('PostgreSQL: Error inesperado en el pool', err);
});

