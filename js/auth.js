document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    // --------------------------------------------------------
    // SECCIÓN CORREGIDA: Comunicación con el servidor Node.js
    // --------------------------------------------------------
    if (loginForm) {
        // La función es 'async' para poder usar 'await' y esperar la respuesta del servidor
        loginForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value.trim();
            const errorMessage = document.getElementById('errorMessage');
            errorMessage.textContent = ''; // Limpiar mensaje de error previo

            try {
                // Petición POST al endpoint de LOGIN del servidor Node.js (Puerto 3000)
                const response = await fetch('http://localhost:3000/api/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    // Enviamos los datos al servidor para que los verifique en MySQL
                    body: JSON.stringify({ username, password })
                });

                const data = await response.json();

                // Si el servidor responde OK (status 200) y success: true
                if (response.ok && data.success) {
                    console.log('Login exitoso (verificado por Node.js/DB)');

                    // Guardar sesión en sessionStorage
                    const sessionData = {
                        username: data.username,
                        loggedIn: true,
                        loginTime: new Date().getTime()
                    };
                    sessionStorage.setItem('userSession', JSON.stringify(sessionData));

                    // Redirección al dashboard (dashboard.html)
                    window.location.href = 'dashboard.html';
                } else {
                    // Mostrar el mensaje de error enviado por el servidor o un genérico
                    errorMessage.textContent = data.message || 'Usuario o contraseña incorrectos.';
                }

            } catch (error) {
                // Error si no se pudo conectar al servidor
                console.error('Error al conectar con el servidor:', error);
                errorMessage.textContent = 'No se pudo conectar al servidor. Asegúrate que esté ejecutándose.';
            }
        });
    }

    // --------------------------------------------------------
    // SECCIÓN DE DASHBOARD Y CIERRE DE SESIÓN (Rutas Corregidas)
    // --------------------------------------------------------
    const usernameDisplay = document.getElementById('usernameDisplay');
    const logoutButton = document.getElementById('logoutButton');
    if (usernameDisplay && logoutButton) {
        const sessionData = JSON.parse(sessionStorage.getItem('userSession'));
        if (sessionData && sessionData.loggedIn) {
            const fondo = document.body;
            fondo.style.backgroundSize = "cover";
            fondo.style.backgroundPosition = "center";
            fondo.style.backgroundRepeat = "no-repeat";
            const cabecera = document.querySelector('.dashboard-header');
            const titulo = document.querySelector('.dashboard-header h1');
            const nombre_usuario = document.getElementById('usernameDisplay');
            const boton_cerrar = document.getElementById('logoutButton');
            const bloque_info = document.querySelector('.dashboard-content');
            const info = document.querySelector('.dashboard-content p');
            const puntos = document.querySelector('.dashboard-content ul');

            switch (sessionData.username) {
                ///////////////////////////////////////////// USUARIO: Dafne_Mtz /////////////////////////////////////////////
                case 'Dafne_Mtz':
                    // **FONDO ASIGNADO: 1 (Ruta Corregida)**
                    fondo.style.backgroundImage = "url('fondos/inicio_sesion1.jpeg')";
                    cabecera.style.backgroundColor = "rgba(255, 182, 193, 0.9)";
                    titulo.style.color = "rgba(255, 255, 255, 1)";
                    nombre_usuario.textContent = 'Dafne Martínez';
                    nombre_usuario.style.color = "rgba(234, 54, 189, 1)";
                    boton_cerrar.style.backgroundColor = "rgba(255, 182, 193, 1)";
                    boton_cerrar.style.color = "black";
                    boton_cerrar.onmouseenter = () => {
                        boton_cerrar.style.backgroundColor = "rgba(255, 105, 180, 0.9)";
                        boton_cerrar.style.color = "white";
                    };
                    boton_cerrar.onmouseleave = () => {
                        boton_cerrar.style.backgroundColor = "rgba(255, 182, 193, 1)";
                        boton_cerrar.style.color = "black";
                    };
                    bloque_info.style.backgroundColor = "rgba(255, 240, 245, 0.85)";
                    info.style.color = "rgba(255, 105, 180, 1)";
                    puntos.style.color = "rgba(255, 105, 180, 1)";
                    break;

                ///////////////////////////////////////////// USUARIO: Suzy /////////////////////////////////////////////
                case 'Suzy':
                    // **FONDO ASIGNADO: 2 (Ruta Corregida)**
                    fondo.style.backgroundImage = "url('fondos/inicio_sesion2.jpeg')";
                    cabecera.style.backgroundColor = "rgba(90, 0, 30, 0.9)";
                    titulo.style.color = "white";
                    nombre_usuario.textContent = 'Suzy';
                    nombre_usuario.style.color = "rgba(220, 20, 60, 1)";
                    boton_cerrar.style.backgroundColor = "rgba(139, 0, 0, 1)";
                    boton_cerrar.style.color = "white";
                    boton_cerrar.onmouseenter = () => {
                        boton_cerrar.style.backgroundColor = "rgba(90, 0, 30, 0.9)";
                        boton_cerrar.style.color = "gold";
                    };
                    boton_cerrar.onmouseleave = () => {
                        boton_cerrar.style.backgroundColor = "rgba(139, 0, 0, 1)";
                        boton_cerrar.style.color = "white";
                    };
                    bloque_info.style.backgroundColor = "rgba(60, 0, 20, 0.8)";
                    info.style.color = "white";
                    puntos.style.color = "rgba(255, 192, 203, 1)";
                    break;

                ///////////////////////////////////////////// USUARIO: Jenn_Mer /////////////////////////////////////////////
                case 'Jenn_Mer':
                    // **FONDO ASIGNADO: 3 (Ruta Corregida)**
                    fondo.style.backgroundImage = "url('fondos/inicio_sesion3.jpeg')";
                    cabecera.style.backgroundColor = "rgba(255, 20, 147, 0.9)";
                    titulo.style.color = "white";
                    nombre_usuario.textContent = 'Jennifer Mer';
                    nombre_usuario.style.color = "rgba(255, 105, 180, 1)";
                    boton_cerrar.style.backgroundColor = "rgba(255, 20, 147, 1)";
                    boton_cerrar.style.color = "white";
                    boton_cerrar.onmouseenter = () => {
                        boton_cerrar.style.backgroundColor = "rgba(255, 105, 180, 1)";
                    };
                    boton_cerrar.onmouseleave = () => {
                        boton_cerrar.style.backgroundColor = "rgba(255, 20, 147, 1)";
                    };
                    bloque_info.style.backgroundColor = "rgba(255, 240, 245, 0.8)";
                    info.style.color = "rgba(255, 20, 147, 1)";
                    puntos.style.color = "rgba(255, 20, 147, 1)";
                    break;

                ///////////////////////////////////////////// USUARIO: Araceli_Morales /////////////////////////////////////////////
                case 'Araceli_Morales':
                    // **FONDO ASIGNADO: 4 (Ruta Corregida)**
                    fondo.style.backgroundImage = "url('fondos/inicio_sesion4.jpeg')";
                    cabecera.style.backgroundColor = "rgba(255, 215, 0, 0.9)";
                    titulo.style.color = "rgba(139, 69, 19, 1)";
                    nombre_usuario.textContent = 'Araceli Morales';
                    nombre_usuario.style.color = "rgba(184, 134, 11, 1)";
                    boton_cerrar.style.backgroundColor = "rgba(218, 165, 32, 1)";
                    boton_cerrar.style.color = "black";
                    boton_cerrar.onmouseenter = () => {
                        boton_cerrar.style.backgroundColor = "rgba(255, 228, 181, 1)";
                    };
                    boton_cerrar.onmouseleave = () => {
                        boton_cerrar.style.backgroundColor = "rgba(218, 165, 32, 1)";
                    };
                    bloque_info.style.backgroundColor = "rgba(255, 239, 190, 0.85)";
                    info.style.color = "rgba(139, 69, 19, 1)";
                    puntos.style.color = "rgba(139, 69, 19, 1)";
                    break;

                ///////////////////////////////////////////// USUARIO: ChaviChaidez /////////////////////////////////////////////
                case 'ChaviChaidez':
                    // **FONDO ASIGNADO: 5 (Ruta Corregida)**
                    fondo.style.backgroundImage = "url('fondos/inicio_sesion5.jpeg')";
                    cabecera.style.backgroundColor = "rgba(0, 0, 255, 0.7)";
                    titulo.style.color = "rgba(255, 0, 0, 1)";
                    nombre_usuario.textContent = 'Chavi Chaidez';
                    nombre_usuario.style.color = "rgba(255, 255, 255, 1)";
                    boton_cerrar.style.backgroundColor = "rgba(255, 0, 0, 1)";
                    boton_cerrar.style.color = "white";
                    boton_cerrar.onmouseenter = () => {
                        boton_cerrar.style.backgroundColor = "rgba(0, 0, 255, 1)";
                    };
                    boton_cerrar.onmouseleave = () => {
                        boton_cerrar.style.backgroundColor = "rgba(255, 0, 0, 1)";
                    };
                    bloque_info.style.backgroundColor = "rgba(0, 0, 139, 0.7)";
                    info.style.color = "white";
                    puntos.style.color = "white";
                    break;

                ///////////////////////////////////////////// USUARIO: Vela0765 /////////////////////////////////////////////
                case 'Vela0765':
                    // **FONDO ASIGNADO: 6 (Ruta Corregida)**
                    fondo.style.backgroundImage = "url('fondos/inicio_sesion6.jpeg')";
                    cabecera.style.backgroundColor = "rgba(210, 180, 140, 0.9)";
                    titulo.style.color = "rgba(0, 0, 0, 1)";
                    nombre_usuario.textContent = 'Vela';
                    nombre_usuario.style.color = "rgba(47, 47, 47, 1)";
                    boton_cerrar.style.backgroundColor = "rgba(0, 0, 0, 1)";
                    boton_cerrar.style.color = "white";
                    boton_cerrar.onmouseenter = () => {
                        boton_cerrar.style.backgroundColor = "rgba(210, 180, 140, 1)";
                        boton_cerrar.style.color = "black";
                    };
                    boton_cerrar.onmouseleave = () => {
                        boton_cerrar.style.backgroundColor = "rgba(0, 0, 0, 1)";
                        boton_cerrar.style.color = "white";
                    };
                    bloque_info.style.backgroundColor = "rgba(210, 180, 140, 0.8)";
                    info.style.color = "black";
                    puntos.style.color = "black";
                    break;

                ///////////////////////////////////////////// USUARIO: AndyTorres /////////////////////////////////////////////
                case 'AndyTorres':
                    // **FONDO ASIGNADO: 7 (Ruta Corregida)**
                    fondo.style.backgroundImage = "url('fondos/inicio_sesion7.jpeg')";
                    cabecera.style.backgroundColor = "rgba(0, 0, 0, 0.9)";
                    titulo.style.color = "white";
                    nombre_usuario.textContent = 'Andy Torres';
                    nombre_usuario.style.color = "white";
                    boton_cerrar.style.backgroundColor = "rgba(255, 255, 255, 1)";
                    boton_cerrar.style.color = "black";
                    boton_cerrar.onmouseenter = () => {
                        boton_cerrar.style.backgroundColor = "rgba(0, 0, 0, 1)";
                        boton_cerrar.style.color = "white";
                    };
                    boton_cerrar.onmouseleave = () => {
                        boton_cerrar.style.backgroundColor = "rgba(255, 255, 255, 1)";
                        boton_cerrar.style.color = "black";
                    };
                    bloque_info.style.backgroundColor = "rgba(245, 245, 245, 0.85)";
                    info.style.color = "black";
                    puntos.style.color = "black";
                    break;

                ///////////////////////////////////////////// USUARIO: fabianclz /////////////////////////////////////////////
                case 'fabianclz':
                    // **FONDO ASIGNADO: 8 (Ruta Corregida)**
                    fondo.style.backgroundImage = "url('fondos/inicio_sesion8.jpeg')";
                    cabecera.style.backgroundColor = "rgba(0, 128, 0, 0.8)";
                    titulo.style.color = "rgba(255, 255, 0, 1)";
                    nombre_usuario.textContent = 'Fabián Calzada';
                    nombre_usuario.style.color = "rgba(255, 255, 0, 1)";
                    boton_cerrar.style.backgroundColor = "rgba(0, 128, 0, 1)";
                    boton_cerrar.style.color = "white";
                    boton_cerrar.onmouseenter = () => {
                        boton_cerrar.style.backgroundColor = "rgba(154, 205, 50, 1)";
                    };
                    boton_cerrar.onmouseleave = () => {
                        boton_cerrar.style.backgroundColor = "rgba(0, 128, 0, 1)";
                    };
                    bloque_info.style.backgroundColor = "rgba(0, 100, 0, 0.8)";
                    info.style.color = "rgba(255, 255, 0, 1)";
                    puntos.style.color = "rgba(255, 255, 0, 1)";
                    break;

                ///////////////////////////////////////////// USUARIO: Pablogg /////////////////////////////////////////////
                case 'Pablogg':
                    // **FONDO ASIGNADO: 9 (Ruta Corregida)**
                    fondo.style.backgroundImage = "url('fondos/inicio_sesion9.jpeg')";
                    cabecera.style.backgroundColor = "rgba(173, 216, 230, 0.9)";
                    titulo.style.color = "rgba(0, 0, 139, 1)";
                    nombre_usuario.textContent = 'Pablo Gómez';
                    nombre_usuario.style.color = "rgba(0, 0, 139, 1)";
                    boton_cerrar.style.backgroundColor = "rgba(0, 0, 139, 1)";
                    boton_cerrar.style.color = "white";
                    boton_cerrar.onmouseenter = () => {
                        boton_cerrar.style.backgroundColor = "rgba(173, 216, 230, 1)";
                        boton_cerrar.style.color = "black";
                    };
                    boton_cerrar.onmouseleave = () => {
                        boton_cerrar.style.backgroundColor = "rgba(0, 0, 139, 1)";
                        boton_cerrar.style.color = "white";
                    };
                    bloque_info.style.backgroundColor = "rgba(173, 216, 230, 0.8)";
                    info.style.color = "rgba(0, 0, 139, 1)";
                    puntos.style.color = "rgba(0, 0, 139, 1)";
                    break;

                ///////////////////////////////////////////// USUARIO: Carlos_H /////////////////////////////////////////////
                case 'Carlos_H':
                    // **FONDO ASIGNADO: 10 (Ruta Corregida)**
                    fondo.style.backgroundImage = "url('fondos/inicio_sesion10.jpeg')";
                    cabecera.style.backgroundColor = "rgba(128, 0, 128, 0.85)";
                    titulo.style.color = "rgba(230, 190, 255, 1)";
                    nombre_usuario.textContent = 'Carlos Hernández';
                    nombre_usuario.style.color = "rgba(230, 190, 255, 1)";
                    boton_cerrar.style.backgroundColor = "rgba(230, 190, 255, 1)";
                    boton_cerrar.style.color = "black";
                    boton_cerrar.onmouseenter = () => {
                        boton_cerrar.style.backgroundColor = "rgba(128, 0, 128, 1)";
                        boton_cerrar.style.color = "white";
                    };
                    boton_cerrar.onmouseleave = () => {
                        boton_cerrar.style.backgroundColor = "rgba(230, 190, 255, 1)";
                        boton_cerrar.style.color = "black";
                    };
                    bloque_info.style.backgroundColor = "rgba(230, 190, 255, 0.85)";
                    info.style.color = "rgba(75, 0, 130, 1)";
                    puntos.style.color = "rgba(75, 0, 130, 1)";
                    break;

                default:
                    break;
            }
        } else {
            // REDIRECCIÓN CORREGIDA si la sesión expiró o no existe
            window.location.href = 'index (3).html';
        }

        logoutButton.addEventListener('click', () => {
            sessionStorage.removeItem('userSession');
            console.log('Sesión cerrada.');
            // REDIRECCIÓN CORREGIDA al cerrar sesión
            window.location.href = 'index (3).html';
        });
    }
});