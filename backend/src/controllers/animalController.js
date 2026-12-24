const Animal = require('../models/Animal');
const mongoose = require('mongoose');

// Seleccionar únicamente los campos permitidos
const obtenerDatos = (datos) => {
    const campos = [
        'nombre',
        'edad',
        'especie',
        'categoria',
        'descripcion',
        'salud',
        'urgencia',
        'estado'
    ];

    const resultado = {};

    campos.forEach(campo => {
        if (Object.hasOwn(datos, campo)) {
            resultado[campo] = datos[campo];
        }
    });

    return resultado;
};

// Gestionar errores de validación y del servidor
const manejarError = (res, error) => {
    if (error.name === 'ValidationError') {
        return res.status(400).json({
            mensaje: 'Información incorrecta',
            errores: Object.values(error.errors).map(e => e.message)
        });
    }

    if (error.name === 'CastError') {
        return res.status(400).json({
            mensaje: 'Tipo de dato incorrecto'
        });
    }

    console.error(error.message);

    return res.status(500).json({
        mensaje: 'Error interno del servidor'
    });
};

// Registrar un animal
const registrarAnimal = async (req, res) => {
    try {
        const datos = obtenerDatos(req.body ?? {});

        const animal = await Animal.create(datos);

        res.status(201).json({
            mensaje: 'Animal registrado correctamente',
            animal
        });

    } catch (error) {
        manejarError(res, error);
    }
};

// Obtener todos los animales registrados
const listarAnimales = async (req, res) => {
    try {
        const animales = await Animal.find()
            .sort({ createdAt: -1 });

        res.status(200).json(animales);

    } catch (error) {
        manejarError(res, error);
    }
};

// Consultar un animal mediante su identificador
const consultarAnimal = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                mensaje: 'Identificador no válido'
            });
        }

        const animal = await Animal.findById(id);

        if (!animal) {
            return res.status(404).json({
                mensaje: 'Animal no encontrado'
            });
        }

        res.status(200).json(animal);

    } catch (error) {
        manejarError(res, error);
    }
};

// Actualizar los datos de un animal
const actualizarAnimal = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                mensaje: 'Identificador no válido'
            });
        }

        const datos = obtenerDatos(req.body ?? {});

        if (Object.keys(datos).length === 0) {
            return res.status(400).json({
                mensaje: 'Ingrese datos para actualizar'
            });
        }

        const animal = await Animal.findByIdAndUpdate(
            id,
            { $set: datos },
            {
                returnDocument: 'after',
                runValidators: true
            }
        );

        if (!animal) {
            return res.status(404).json({
                mensaje: 'Animal no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Información actualizada correctamente',
            animal
        });

    } catch (error) {
        manejarError(res, error);
    }
};

// Eliminar un registro
const eliminarAnimal = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                mensaje: 'Identificador no válido'
            });
        }

        const animal = await Animal.findByIdAndDelete(id);

        if (!animal) {
            return res.status(404).json({
                mensaje: 'Animal no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Registro eliminado correctamente',
            animal
        });

    } catch (error) {
        manejarError(res, error);
    }
};

// Exportar las funciones del controlador
module.exports = {
    registrarAnimal,
    listarAnimales,
    consultarAnimal,
    actualizarAnimal,
    eliminarAnimal
};