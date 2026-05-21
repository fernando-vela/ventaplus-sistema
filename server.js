const mysql = require('mysql2');

// Crear la configuración de la conexión
const conexion = mysql.createConnection({
  host: 'localhost',       // Se queda como localhost si la base de datos está en tu PC
  user: 'root',            // Es el usuario por defecto de la mayoría de servidores locales
  password: '',            // Pon tu contraseña aquí. Si usas XAMPP, déjalo vacío ''
  database:'proyecto_db' // ¡MUY IMPORTANTE! Cambia esto por el nombre real de tu base de datos
});

// Conectar a MySQL
conexion.connect((error) => {
  if (error) {
    console.error('Error al conectar a MySQL:', error.message);
    return;
  }
  console.log('¡Conectado con éxito a la base de datos MySQL!');
});


const express = require('express');
const mysqlPromise = require('mysql2/promise'); // Usamos 'promise' para Async/Await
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

// ========================================================
// 📦 RUTA PARA OBTENER LOS PRODUCTOS DE VENTAPLUS
// ========================================================
app.get('/api/productos', (req, res) => {
    const query = 'SELECT * FROM productos';

    conexion.query(query, (error, resultados) => {
        if (error) {
            console.error('Error al consultar los productos:', error);
            return res.status(500).json({ error: 'Error en la base de datos' });
        }
        // Enviamos los productos en formato JSON a la página web
        res.json(resultados);
    });
});

// ========================================================
// 🛒 RUTA PARA REGISTRAR UNA NUEVA VENTA
// ========================================================
app.post('/api/ventas', (req, res) => {
    // Recibimos los datos desde la página web
    const { producto_id, cantidad, precio, usuario_id } = req.body;
    const subtotal = cantidad * precio;

    // 1. Primero creamos el "ticket" o cabecera de la venta (Usamos el cliente 1 por defecto para probar)
    const queryVenta = 'INSERT INTO ventas (cliente_id, usuario_id, total) VALUES (1, ?, ?)';

    conexion.query(queryVenta, [usuario_id, subtotal], (err, resultadoVenta) => {
        if (err) return res.status(500).json({ error: 'Error al crear la venta' });

        const id_de_la_venta = resultadoVenta.insertId; // Obtenemos el folio generado

        // 2. Luego metemos el producto al detalle de la venta
        // ¡AQUÍ ES DONDE TU TRIGGER DE MYSQL SE ACTIVARÁ SOLITO PARA RESTAR EL STOCK!
        const queryDetalle = 'INSERT INTO detalle_ventas (venta_id, producto_id, cantidad, precio_unitario, subtotal) VALUES (?, ?, ?, ?, ?)';

        conexion.query(queryDetalle, [id_de_la_venta, producto_id, cantidad, precio, subtotal], (err2, resultadoDetalle) => {
            if (err2) return res.status(500).json({ error: 'Error al guardar el detalle' });

            res.json({ mensaje: '¡Venta registrada con éxito! El stock se ha actualizado.' });
        });
    });
});

// ========================================================
// 📊 REQUISITO DE LA PROFE: LLAMAR AL STORED PROCEDURE (REPORTES)
// ========================================================
app.get('/api/reportes', (req, res) => {
    // Usamos CALL para ejecutar el procedimiento almacenado en MySQL
    const query = 'CALL ObtenerReporteVentas()';

    conexion.query(query, (error, resultados) => {
        if (error) {
            console.error('Error al ejecutar el procedimiento almacenado:', error);
            return res.status(500).json({ error: 'Error en la base de datos' });
        }
        
        // NOTA: Los Stored Procedures en MySQL devuelven los datos dentro de una matriz extra.
        // Por eso enviamos 'resultados[0]' para obtener solo las filas del reporte.
        res.json(resultados[0]);
    });
});

// ========================================================
// 📦 RUTA PARA SURTIR / REABASTECER STOCK DE UN PRODUCTO
// ========================================================
app.put('/api/productos/surtir', (req, res) => {
    const { producto_id, cantidad } = req.body;

    // Validación rápida de seguridad
    if (!producto_id || cantidad <= 0) {
        return res.status(400).json({ error: 'ID de producto o cantidad inválidos' });
    }

    // Consulta SQL que SUMA la nueva cantidad al stock actual
    const query = 'UPDATE productos SET stock = stock + ? WHERE id = ?';

    conexion.query(query, [cantidad, producto_id], (error, resultado) => {
        if (error) {
            console.error('Error al surtir stock en MySQL:', error);
            return res.status(500).json({ error: 'Error en la base de datos' });
        }
        
        res.json({ mensaje: '¡El inventario se ha reabastecido con éxito!' });
    });
});

// Iniciar el servidor Express
app.listen(PORT, () => {
    console.log(`🚀 Servidor Express corriendo en http://localhost:${PORT}`);
});