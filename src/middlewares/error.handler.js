const errorHandler = (err, req, res, next) => {
  console.error(`[Error]: ${err.message}`);

  if (err.name === 'ZodError' || err.errors) {
    return res.status(400).json({
      status: 'error',
      message: 'Datos de entrada inválidos',
      errors: err.errors || err.message
    });
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Error interno del servidor';

  res.status(statusCode).json({
    status: 'error',
    message: statusCode === 500 ? 'Algo salió mal en nuestros servidores' : message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};

module.exports = errorHandler;