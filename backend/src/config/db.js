
const dns = require('node:dns');
const mongoose = require('mongoose');
const path = require('path');

// Use custom DNS ONLY during local development.
if (
  process.env.NODE_ENV === 'development' &&
  process.env.DNS_SERVER
) {
  dns.setServers([process.env.DNS_SERVER]);
  console.log('[DNS] Local development DNS configured.');
} else {
  console.log('[DNS] Using default DNS resolver.');
}

let memoryServer = null;

async function connectDB() {
  const mongoUri = process.env.MONGO_URI;
  const allowFallback =
    process.env.USE_MEMORY_DB_FALLBACK === 'true';

  if (!mongoUri) {
    throw new Error('MONGO_URI is missing.');
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 20000,
    });

    console.log('[DB] MongoDB Atlas connected successfully.');

    return { mode: 'external' };

  } catch (err) {
    console.error('[DB] MongoDB connection failed:', err.message);

    if (
      !allowFallback ||
      process.env.NODE_ENV === 'production'
    ) {
      throw err;
    }

    console.warn('[DB] Starting in-memory MongoDB fallback...');

    const { MongoMemoryServer } = require('mongodb-memory-server');

    const downloadDir = path.join(
      __dirname,
      '../../../.mongodb-binaries'
    );

    memoryServer = await MongoMemoryServer.create({
      binary: { downloadDir },
    });

    await mongoose.connect(memoryServer.getUri());

    console.log('[DB] In-memory MongoDB connected.');

    return { mode: 'memory' };
  }
}

async function disconnectDB() {
  await mongoose.disconnect();

  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }

  console.log('[DB] MongoDB disconnected.');
}

module.exports = {
  connectDB,
  disconnectDB,
};
