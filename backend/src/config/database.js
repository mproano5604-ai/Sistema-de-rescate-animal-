const mongoose = require('mongoose');

// Establecer la conexión con MongoDB
const conectarBaseDatos = async () => {
    try {
        const conexion = await mongoose.connect(
            process.env.MONGODB_URI,
            {
                dbName: 'adopta_mascota'
            }
        );

        console.log('Conexión establecida con MongoDB');
        console.log('Base de datos:', conexion.connection.name);

    } catch (error) {
        console.error('Error al conectar con MongoDB:', error.message);
        process.exit(1);
    }
};

module.exports = conectarBaseDatos;