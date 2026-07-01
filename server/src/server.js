import 'dotenv/config';
import http from 'http';
import { Server } from 'socket.io';
import { createApp } from './app.js';
import { connectDatabase } from './config/db.js';

const app = createApp();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || 'http://127.0.0.1:5173', credentials: true }
});

app.set('io', io);

io.on('connection', (socket) => {
  socket.emit('notification', { title: 'EcoVerse connected', body: 'Live approvals and challenge updates are enabled.' });
});

const port = process.env.PORT || 8080;

await connectDatabase();
server.listen(port, () => console.log(`EcoVerse API running on http://127.0.0.1:${port}`));
