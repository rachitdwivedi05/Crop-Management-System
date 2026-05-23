import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server } from 'socket.io';
import app from './app.js';
import { connectDB } from './config/db.js';

dotenv.config();

const PORT = process.env.PORT || 5000;
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5174',
    credentials: true,
  },
});

app.set('io', io);

io.on('connection', (socket) => {
  socket.on('chat:join', (chatId) => socket.join(chatId));
  socket.on('disconnect', () => {});
});

connectDB()
  .then(() => {
    httpServer.listen(PORT, () => console.log(`AgroPulse API running on port ${PORT}`));
  })
  .catch((error) => {
    console.error(`Database connection failed: ${error.message}`);
    process.exit(1);
  });
