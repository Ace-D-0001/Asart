const mongoose = require('mongoose');

let memoryServer = null;

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (mongoUri && mongoUri.trim() !== '' && !mongoUri.includes('<password>')) {
      const conn = await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 8000,
      });
      console.log(`[MongoDB] Connected successfully: ${conn.connection.host}`);
      return;
    }

    // Development fallback to MongoMemoryServer if no URI is provided or URI is placeholder
    console.log('[MongoDB] No external MONGODB_URI configured. Initializing in-memory MongoDB for development...');
    const { MongoMemoryServer } = require('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    const uri = memoryServer.getUri();
    await mongoose.connect(uri);
    console.log(`[MongoDB] In-memory database connected at: ${uri}`);
    console.log('[MongoDB] NOTE: Data persists while server is running. Set MONGODB_URI in .env for persistent storage.');
  } catch (error) {
    console.error(`[MongoDB] Connection error: ${error.message}`);
    // If external URI failed, try in-memory fallback in development
    if (process.env.NODE_ENV !== 'production' && !memoryServer) {
      try {
        console.log('[MongoDB] Attempting fallback to in-memory MongoDB...');
        const { MongoMemoryServer } = require('mongodb-memory-server');
        memoryServer = await MongoMemoryServer.create();
        const uri = memoryServer.getUri();
        await mongoose.connect(uri);
        console.log(`[MongoDB] Fallback in-memory database connected at: ${uri}`);
        return;
      } catch (fallbackError) {
        console.error(`[MongoDB] Fallback failed: ${fallbackError.message}`);
      }
    }
    process.exit(1);
  }
};

module.exports = connectDB;
