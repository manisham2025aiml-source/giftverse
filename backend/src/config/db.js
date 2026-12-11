
const dns = require('node:dns');
const mongoose = require('mongoose');
const path = require('path');

// Configure custom DNS only for local development.
// Render will use its own default DNS resolver.
if (
  process.env.NODE_ENV !== 'production' &&
  process.env.DNS_SERVER
) {
  dns.setServers([process.env.DNS_SERVER]);
  console.log('[DNS] Local custom DNS resolver configured.');
}

let memoryServer = null;

/**
 * Connect to MongoDB Atlas.
 * In-memory fallback is enabled only when
 * USE_MEMORY_DB_FALLBACK=true.
 */
async function connectDB() {
  const mongoUri = process.env.MONGO_URI;

  const allowFallback =
    process.env.USE_MEMORY_DB_FALLBACK === 'true';

  if (!mongoUri) {
    throw new Error(
      'MONGO_URI is missing from the environment variables.'
    );
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 15000,
    });

    console.log('[DB] MongoDB Atlas connected successfully.');

    return {
      mode: 'external',
    };

  } catch (err) {
    console.error(
      '[DB] MongoDB connection failed:',
      err.message
    );

    // Do not use temporary storage in production.
    if (!allowFallback || process.env.NODE_ENV === 'production') {
      throw err;
    }

    console.warn(
      '[DB] Atlas unavailable. Starting in-memory MongoDB fallback...'
    );

    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');

      const downloadDir = path.join(
        __dirname,
        '../../../.mongodb-binaries'
      );

      memoryServer = await MongoMemoryServer.create({
        binary: {
          downloadDir,
        },
      });

      const memoryUri = memoryServer.getUri();

      await mongoose.connect(memoryUri);

      console.log(
        '[DB] In-memory MongoDB connected successfully.'
      );

      return {
        mode: 'memory',
      };

    } catch (memoryError) {
      console.error(
        '[DB] In-memory MongoDB startup failed:',
        memoryError.message
      );

      throw memoryError;
    }
  }
}

/**
 * Disconnect MongoDB and stop the memory server.
 */
async function disconnectDB() {
  try {
    await mongoose.disconnect();

    if (memoryServer) {
      await memoryServer.stop();
      memoryServer = null;
    }

    console.log('[DB] MongoDB disconnected successfully.');

  } catch (err) {
    console.error(
      '[DB] MongoDB disconnect error:',
      err.message
    );

    throw err;
  }
}

module.exports = {
  connectDB,
  disconnectDB,
};
