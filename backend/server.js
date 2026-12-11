
require('dotenv').config();

const http = require('http');
const { Server } = require('socket.io');

const app = require('./src/app');
const { connectDB } = require('./src/config/db');
const { runSeed } = require('./src/seeds/seed');

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    // Connect to MongoDB before starting the server
    const dbInfo = await connectDB();

    // Seed only when using the in-memory database
    if (dbInfo.mode === 'memory') {
      console.log('[Seed] Running seed data...');
      await runSeed({ closeAfter: false });
    }

    // Create HTTP server
    const server = http.createServer(app);

    // Configure Socket.IO
    const io = new Server(server, {
      cors: {
        origin: process.env.CLIENT_URL || 'https://giftverse-frontend.vercel.app',
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        credentials: true,
      },
    });

    // Make Socket.IO available in Express routes
    app.set('io', io);

    // Socket.IO connection
    io.on('connection', (socket) => {
      console.log(`[Socket.IO] Connected: ${socket.id}`);

      socket.on('join_room', (roomId) => {
        if (roomId) {
          socket.join(roomId);
          console.log(`[Socket.IO] ${socket.id} joined room: ${roomId}`);
        }
      });

      socket.on('disconnect', () => {
        console.log(`[Socket.IO] Disconnected: ${socket.id}`);
      });
    });

    // Start backend
    server.listen(PORT, () => {
      console.log('======================================');
      console.log('       GIFTVERSE AI BACKEND');
      console.log('======================================');
      console.log(`[Server] Running on port ${PORT}`);
      console.log(`[Database] Mode: ${dbInfo.mode}`);
      console.log('======================================');
    });

  } catch (err) {
    console.error('[Server] Fatal startup error:', err.message);
    process.exit(1);
  }
}

startServer();
