const express = require('express');
const router = express.Router();
const turnosController = require('../controllers/turnos.controller');

router.get('/', turnosController.getTurnos);
router.get('/:id', turnosController.getTurnoById);
router.post('/', turnosController.createTurno);

module.exports = router;