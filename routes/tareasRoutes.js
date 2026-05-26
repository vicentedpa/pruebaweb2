const express = require('express');
const router = express.Router();

const {
    obtenerTareas,
    crearTarea,
    completarTarea,
    eliminarTarea
} = require('../controllers/tareasController');

const {
    validarTarea
} = require('../middlewares/validationMiddleware');

// GET
router.get('/', obtenerTareas);

// POST
router.post('/', validarTarea, crearTarea);

// PUT
router.put('/:id', completarTarea);

// DELETE
router.delete('/:id', eliminarTarea);

module.exports = router;