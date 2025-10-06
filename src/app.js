// src/app.js
require('dotenv').config();
const express = require('express');
const path = require('path');
const helmet = require('helmet');
const cors = require('cors');
const sequelize = require('./config/database');

const app = express();

// middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// servir carpeta pública (frontend)
app.use(express.static(path.join(__dirname, '../public')));

// servir imágenes estáticas
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// rutas API (según tu estructura real)
app.use('/api/cursos', require('./routes/cursos'));
app.use('/api/materiales', require('./routes/materiales'));

// ruta base: abre automáticamente el listado
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/list.html'));
});

// error handler sencillo
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Error del servidor' });
});

// arrancar servidor y sincronizar DB
const PORT = process.env.PORT || 3000;
(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true }); // en dev, en prod usar migraciones
    app.listen(PORT, () => console.log(`🚀 Servidor en http://localhost:${PORT}`));
  } catch (err) {
    console.error('❌ Error inicializando la DB', err);
  }
})();
