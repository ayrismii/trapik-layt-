const express = require('express');
const http = require('http');
const { SerialPort } = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// CHANGE THIS to your Arduino port
const port = new SerialPort({ path: 'COM3', baudRate: 9600 });
const parser = port.pipe(new ReadlineParser({ delimiter: '\r\n' }));

app.use(express.static('public'));

parser.on('data', data => {
    console.log(data);
    io.emit('phase', data);
});

server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});