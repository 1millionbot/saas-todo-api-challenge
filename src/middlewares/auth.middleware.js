const authMiddleware = (req, res, next) => {

  const userId = req.headers['x-user-id'];

  if (!userId) {
    return res.status(401).json({
      status: 'error',
      message: 'No autorizado. Se requiere x-user-id en los headers (Simulando JWT).'
    });
  }

  req.user = { id: parseInt(userId) };
  next();
};

module.exports = authMiddleware;