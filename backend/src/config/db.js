const mongoose = require('mongoose');
const path = require('path');

let memoryServer = null;

/**
 * Connect to MongoDB using MONGO_URI.
 * Falls back to mongodb-memory-server in development if USE_MEMORY_DB_FALLBACK=true
 * and no external MongoDB instance is reachable.
 */
async function connectDB() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/giftverse_ai';
  const allowFallback = process.env.USE_MEMORY_DB_FALLBACK !== 'false';

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 2500,
    });
    console.log(`[DB] Connected to MongoDB at ${mongoUri}`);
    return { mode: 'external', uri: mongoUri };
  } catch (err) {
    if (!allowFallback) {
      console.error('[DB] Failed to connect to MongoDB:', err.message);
      throw err;
    }

    console.warn(`[DB] External MongoDB unreachable (${err.message}). Starting in-memory MongoDB fallback...`);
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const downloadDir = path.join(__dirname, '../../.mongodb-binaries');
    memoryServer = await MongoMemoryServer.create({
      binary: {
        downloadDir,
      },
    });
    const memUri = memoryServer.getUri();
    await mongoose.connect(memUri);
    console.log(`[DB] Connected to in-memory MongoDB at ${memUri}`);
    return { mode: 'memory', uri: memUri };
  }
}

async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}

module.exports = { connectDB, disconnectDB };
