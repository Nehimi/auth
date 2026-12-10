import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const uri = process.env.MONGODB_URI;

// Cached so a reused serverless instance doesn't reconnect on every request.
let connectionPromise = null;

export const connectDB = async () => {
    if (mongoose.connection.readyState === 1) return mongoose.connection;

    if (!connectionPromise) {
        console.log("Connecting to MongoDB...");
        connectionPromise = mongoose.connect(uri)
            .then(() => {
                console.log("MongoDB connected successfully");
            })
            .catch((err) => {
                // Clear the cache so the next request can retry.
                connectionPromise = null;
                throw err;
            });
    }

    await connectionPromise;
    return mongoose.connection;
}
