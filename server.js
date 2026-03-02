require('dotenv').config();
const app = require('./src/app');
const logger = require('pino')();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  logger.info(`Servidor corriendo en puerto ${PORT} - Modo: ${process.env.NODE_ENV}`);
});