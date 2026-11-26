
const express = require('express');
const turnosRoutes = require('./routes/turnos.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para interpretar JSON en el body
app.use(express.json());

// Conexión de rutas
app.use('/api/turnos', turnosRoutes);

// Levantar el servidor
app.listen(PORT, () => {
  console.log(`Servidor de AAlex Cantante API corriendo en http://localhost:${PORT}`);
});