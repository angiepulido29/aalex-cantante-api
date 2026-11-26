const turnosService = require('../services/turnos.service');

// GET /api/turnos
const getTurnos = (req, res) => {
  const turnos = turnosService.obtenerTodos();
  return res.status(200).json(turnos);
};

// GET /api/turnos/:id
const getTurnoById = (req, res) => {
  const { id } = req.params;
  const turno = turnosService.obtenerPorId(id);

  if (!turno) {
    return res.status(404).json({
      error: `No se encontró ninguna reserva de evento con el ID ${id}.`
    });
  }

  return res.status(200).json(turno);
};

// POST /api/turnos
const createTurno = (req, res) => {
  const { cliente, formatoMusical, tipoEvento, fechaEvento, precioBase, prioritario } = req.body;

  // Validación 1: Campos obligatorios presentes
  if (!cliente || !formatoMusical || !tipoEvento || !fechaEvento || precioBase === undefined) {
    return res.status(400).json({
      error: 'Faltan campos obligatorios. Debe enviar: cliente, formatoMusical, tipoEvento, fechaEvento y precioBase.'
    });
  }

  // Validación 2: Precio base numérico y mayor a cero
  if (typeof precioBase !== 'number' || isNaN(precioBase) || precioBase <= 0) {
    return res.status(400).json({
      error: 'El campo precioBase debe ser un valor numérico mayor a cero.'
    });
  }

  // Validación 3: Si se envía 'prioritario', debe ser booleano
  if (prioritario !== undefined && typeof prioritario !== 'boolean') {
    return res.status(400).json({
      error: 'El campo prioritario debe ser un valor booleano (true o false).'
    });
  }

  const nuevoTurno = turnosService.crearTurno(req.body);
  return res.status(201).json(nuevoTurno);
};

module.exports = {
  getTurnos,
  getTurnoById,
  createTurno
};