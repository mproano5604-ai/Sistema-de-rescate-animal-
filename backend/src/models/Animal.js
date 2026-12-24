const mongoose = require('mongoose');

// Definición del esquema de animales reportados
const animalSchema = new mongoose.Schema({

    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        trim: true,
        minlength: [2, 'El nombre debe tener al menos 2 caracteres'],
        maxlength: [80, 'El nombre no puede superar los 80 caracteres']
    },

    edad: {
        type: Number,
        required: [true, 'La edad es obligatoria'],
        min: [0, 'La edad no puede ser negativa']
    },

    especie: {
        type: String,
        required: [true, 'La especie es obligatoria'],
        enum: {
            values: ['perro', 'gato', 'fauna-silvestre', 'otro'],
            message: 'La especie seleccionada no es válida'
        }
    },

    categoria: {
        type: String,
        required: [true, 'La categoría es obligatoria'],
        enum: {
            values: [
                'abandonado',
                'herido',
                'maltratado',
                'extraviado',
                'otro'
            ],
            message: 'La categoría seleccionada no es válida'
        }
    },

    descripcion: {
        type: String,
        required: [true, 'La descripción es obligatoria'],
        trim: true,
        minlength: [10, 'Ingrese una descripción más detallada'],
        maxlength: [1000, 'La descripción es demasiado extensa']
    },

    salud: {
        type: String,
        required: [true, 'El estado de salud es obligatorio'],
        trim: true,
        minlength: [5, 'Describa el estado de salud del animal'],
        maxlength: [500, 'El estado de salud es demasiado extenso']
    },

    urgencia: {
        type: String,
        required: [true, 'El nivel de urgencia es obligatorio'],
        enum: {
            values: ['baja', 'media', 'alta'],
            message: 'El nivel de urgencia no es válido'
        }
    },

    estado: {
        type: String,
        enum: {
            values: [
                'Reportado',
                'Rescatado',
                'En tratamiento',
                'En adopción',
                'Adoptado'
            ],
            message: 'El estado del rescate no es válido'
        },
        default: 'Reportado'
    }

}, {
    timestamps: true,
    versionKey: false,
    collection: 'animales'
});

// Exportar el modelo
module.exports = mongoose.model('Animal', animalSchema);