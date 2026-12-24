// Cargar las variables de entorno
require('dotenv').config();

const express = require('express');
const cors = require('cors');

const conectarBaseDatos = require('./config/database');
const animalRoutes = require('./routes/animalRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Configurar los orígenes permitidos
const origenes = [
    'http://localhost:4200',
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: origenes
}));

// Procesar solicitudes en formato JSON
app.use(express.json({ limit: '100kb' }));

// Ruta de comprobación del servidor
app.get('/', (req, res) => {
    res.status(200).json({
        sistema: 'Adopta una Mascota',
        mensaje: 'API REST funcionando correctamente',
        version: '1.0.0'
    });
});

// Rutas para la gestión de animales
app.use('/api/animales', animalRoutes);

// Gestionar rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        mensaje: 'La ruta solicitada no existe'
    });
});

// Gestionar errores de solicitudes
app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({
            mensaje: 'El formato JSON es incorrecto'
        });
    }

    if (error.type === 'entity.too.large') {
        return res.status(413).json({
            mensaje: 'La solicitud supera el tamaño permitido'
        });
    }

    res.status(500).json({
        mensaje: 'Error interno del servidor'
    });
});

// Iniciar el servidor
const iniciarServidor = async () => {
    await conectarBaseDatos();

    app.listen(PORT, '0.0.0.0', () => {
        console.log('Sistema Adopta una Mascota');
        console.log(`Servidor iniciado en el puerto ${PORT}`);
        console.log(`http://localhost:${PORT}/api/animales`);
    });
};

iniciarServidor();