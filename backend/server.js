require('dotenv').config();
const http = require('http');
const { Server } = require('socket.io');
const app = require('./src/app');
const { connectDB } = require('./src/config/db');
const { runSeed } = require('./src/seeds/seed');

const PORT = process.env.PORT || 5000;

async function startServer() {
  const dbInfo = await connectDB();

  // Auto-seed when using in-memory fallback or empty database
  if (dbInfo.mode === 'memory') {
    await runSeed({ closeAfter: false });
  }

  const server = http.createServer(app);

  const io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
      methods: ['GET', 'POST', 'PUT', 'DELETE'],
      credentials: true,
    },
  });

  app.set('io', io);

  io.on('connection', (socket) => {
    socket.on('join_room', (roomId) => {
      if (roomId) socket.join(roomId);
    });
  });

  server.listen(PORT, () => {
    console.log(`[Server] GIFTVERSE AI backend running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[Server] Fatal startup error:', err);
  process.exit(1);
});
