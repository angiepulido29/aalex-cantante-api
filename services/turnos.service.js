const fs = require('fs');
const path = require('path');

// Ruta absoluta al archivo turnos.json en la raíz
const filePath = path.join(__dirname, '../turnos.json');

// Parámetro del equipo N = 7 -> Recargo del 14%
const N = 7;
const PORCENTAJE_RECARGO = N * 2; // 14

// Función auxiliar para leer los registros desde turnos.json
const leerTurnos = () => {
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
};

// Función auxiliar para guardar los registros en turnos.json
const guardarTurnos = (turnos) => {
  fs.writeFileSync(filePath, JSON.stringify(turnos, null, 2), 'utf-8');
};

// 1. Obtener todos los turnos (reservas de eventos)
const obtenerTodos = () => {
  return leerTurnos();
};

// 2. Obtener un turno por su ID
const obtenerPorId = (id) => {
  const turnos = leerTurnos();
  return turnos.find((turno) => turno.id === Number(id));
};

// 3. Crear una nueva reserva y aplicar la regla de negocio
const crearTurno = (datos) => {
  const turnos = leerTurnos();

  // Generar ID autoincremental
  const nuevoId = turnos.length > 0 ? turnos[turnos.length - 1].id + 1 : 1;

  const precioBase = Number(datos.precioBase);
  const esPrioritario = Boolean(datos.prioritario);

  // Cálculo de tarifa según regla de negocio (N = 7 -> 14%)
  let totalPagar = precioBase;
  let recargoAplicado = 0;

  if (esPrioritario) {
    recargoAplicado = PORCENTAJE_RECARGO;
    totalPagar = precioBase + (precioBase * (PORCENTAJE_RECARGO / 100));
  }

  const nuevoTurno = {
    id: nuevoId,
    cliente: datos.cliente.trim(),
    formatoMusical: datos.formatoMusical.trim(),
    tipoEvento: datos.tipoEvento.trim(),
    fechaEvento: datos.fechaEvento.trim(),
    precioBase: precioBase,
    prioritario: esPrioritario,
    porcentajeRecargo: recargoAplicado,
    totalPagar: totalPagar
  };

  turnos.push(nuevoTurno);
  guardarTurnos(turnos);

  return nuevoTurno;
};

module.exports = {
  obtenerTodos,
  obtenerPorId,
  crearTurno
};