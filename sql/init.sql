-- sql/init.sql

-- Tabla de tareas diseñada para multi-tenancy (aislamiento por usuario)
CREATE TABLE IF NOT EXISTS todos (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ÍNDICE CRÍTICO: Para que la búsqueda por usuario no degrade el sistema
-- cuando la tabla alcance el millón de filas.
CREATE INDEX IF NOT EXISTS idx_todos_user_id ON todos(user_id);