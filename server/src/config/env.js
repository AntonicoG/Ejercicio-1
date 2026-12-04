const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

if (!process.env.PORT) {
  throw new Error('El puerto no está definido');
}

const portNumber = Number(process.env.PORT);

if (Number.isNaN(portNumber) || portNumber <= 0) {
  throw new Error('PORT debe ser un número de puerto válido');
}

module.exports = {
  port: portNumber,
  nodeEnv: process.env.NODE_ENV || 'development',
};