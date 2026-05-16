const express = require('express');
const mysql = require('mysql2/promise'); // Usamos 'promise' para Async/Await
const cors = require('cors');

const app = express();
const PORT = 3000; // El puerto donde correrá el servidor de backend

// Middleware para permitir que el frontend se comunique con el servidor
app.use(cors()); 

// Middleware para procesar el cuerpo de las peticiones JSON
app.use(express.json()); 

// ➡️ LÍNEA NUEVA: Servir los archivos HTML, CSS y JS de tu proyecto automáticamente
app.use(express.static(__dirname)); 

// --- Configuración de la Base de Datos ---
// ¡IMPORTANTE! REEMPLAZA ESTOS VALORES con tus credenciales de MySQL Workbench
const dbConfig = {
    host: 'localhost',
    user: 'root', // ⬅️ CONFIRMADO: El usuario es 'root'
    password: 'elferny23', // ⬅️ Debes poner la contraseña que usas para entrar a MySQL Workbench
    database: 'proyecto_db' // Nombre de la DB que creaste
};

// ----------------------------------------------------------------------
// RUTA DE LOGIN (API Endpoint: http://localhost:3000/api/login)
// ----------------------------------------------------------------------
app.post('/api/login', async (req, res) => {
    // Extrae el usuario y contraseña enviados desde auth.js
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ success: false, message: 'Faltan usuario o contraseña.' });
    }

    let connection;
    try {
        // 1. Establecer conexión con la DB
        connection = await mysql.createConnection(dbConfig);

        // 2. Consulta SQL parametrizada para prevenir inyección SQL
        // Busca el usuario donde coincidan ambos campos (username y password)
        const query = 'SELECT username FROM usuarios WHERE username = ? AND password = ?';
        
        // 3. Ejecutar la consulta con los datos del usuario
        const [rows] = await connection.execute(query, [username, password]);

        if (rows.length > 0) {
            // Login exitoso
            return res.json({ success: true, username: rows[0].username });
        } else {
            // Credenciales incorrectas
            return res.status(401).json({ success: false, message: 'Usuario o contraseña incorrectos.' });
        }

    } catch (error) {
        console.error('Error al intentar iniciar sesión o conectar DB:', error);
        // Error de servidor (ej. la base de datos no está encendida)
        return res.status(500).json({ success: false, message: 'Error interno del servidor.' });
    } finally {
        // 4. Asegurarse de cerrar la conexión
        if (connection) connection.end();
    }
});

// Iniciar el servidor Express
app.listen(PORT, () => {
    console.log(`🚀 Servidor Express corriendo en http://localhost:${PORT}`);
});