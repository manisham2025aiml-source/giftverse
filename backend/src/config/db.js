
const dns = require('node:dns');

// Use the working DNS server configured for your current network.
// Configure DNS_SERVER in .env.
if (process.env.DNS_SERVER) {
  dns.setServers([process.env.DNS_SERVER]);
  console.log('[DNS] Custom DNS resolver configured.');
}

const mongoose = require('mongoose');
const path = require('path');

let memoryServer = null;

async function connectDB() {
  const mongoUri = process.env.MONGO_URI;
  const allowFallback =
    process.env.USE_MEMORY_DB_FALLBACK === 'true';

  if (!mongoUri) {
    throw new Error('MONGO_URI is missing from the .env file.');
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 15000,
    });

    console.log('[DB] MongoDB Atlas connected successfully.');

    return { mode: 'external' };

  } catch (err) {
    console.error('[DB] MongoDB connection failed:', err.message);

    if (!allowFallback) {
      throw err;
    }

    console.warn('[DB] Starting in-memory MongoDB fallback...');

    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');

      const downloadDir = path.join(
        __dirname,
        '../../../.mongodb-binaries'
      );

      memoryServer = await MongoMemoryServer.create({
        binary: { downloadDir },
      });

      const memoryUri = memoryServer.getUri();

      await mongoose.connect(memoryUri);

      console.log('[DB] In-memory MongoDB connected successfully.');

      return { mode: 'memory' };

    } catch (memoryError) {
      console.error(
        '[DB] In-memory MongoDB startup failed:',
        memoryError.message
      );

      throw memoryError;
    }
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
