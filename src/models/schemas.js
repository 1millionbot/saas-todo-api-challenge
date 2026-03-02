const { z } = require('zod');

const createTodoSchema = z.object({
  body: z.object({
    title: z.string()
      .min(3, "El título debe tener al menos 3 caracteres")
      .max(100, "El título no puede pasar de 100"),
    description: z.string().max(500).optional()
  })
});

const queryTodoSchema = z.object({
  query: z.object({
    limit: z.string().optional()
      .transform((val) => parseInt(val || '10'))
      .pipe(z.number().min(1).max(100)), 
    page: z.string().optional()
      .transform((val) => parseInt(val || '1)'))
      .pipe(z.number().min(1))
  })
});

module.exports = { createTodoSchema, queryTodoSchema };