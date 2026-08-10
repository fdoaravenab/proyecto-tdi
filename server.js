const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Servir la carpeta 'public' donde estarán los HTML y el modelo 3D
app.use(express.static('public'));

io.on('connection', (socket) => {
    console.log('Nuevo dispositivo conectado: ' + socket.id);

    // El PC envía la configuración de la ruta o alertas
    socket.on('gps_event', (data) => {
        // Reenvía la información a todos los celulares conectados
        socket.broadcast.emit('gps_update', data); 
    });

    socket.on('disconnect', () => {
        console.log('Dispositivo desconectado');
    });
});

const PORT = 3000;
server.listen(PORT, '0.0.0.0', () => { // 0.0.0.0 permite que el celular se conecte por red local
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`En tu celular, ingresa a http://[TU_IP_LOCAL]:${PORT}/mobile.html`);
});