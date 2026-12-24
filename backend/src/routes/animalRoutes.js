const express = require('express');
const router = express.Router();

const {
    registrarAnimal,
    listarAnimales,
    consultarAnimal,
    actualizarAnimal,
    eliminarAnimal
} = require('../controllers/animalController');

// Registrar un animal
router.post('/', registrarAnimal);

// Listar todos los animales
router.get('/', listarAnimales);

// Consultar un animal por ID
router.get('/:id', consultarAnimal);

// Actualizar un animal
router.put('/:id', actualizarAnimal);

// Eliminar un animal
router.delete('/:id', eliminarAnimal);

module.exports = router;