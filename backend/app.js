import express from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import cors from 'cors';
import authRouter from './routes/auth.route.js';
import { connectDB } from './db/connectDB.js';

const app = express();

// Requests arrive through Vercel's proxy, so trust it. Without this,
// express-rate-limit reads the proxy's IP instead of the client's and
// blocks every request.
app.set('trust proxy', 1);

app.use(helmet());
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));
app.use(cookieParser());//allows us to parse cookies from the request object
app.use(express.json());//allows us to parse json data from the request body

// Open (or reuse) the MongoDB connection before handling the request.
// On serverless, every cold instance connects once and then reuses the pool.
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    }
    catch (err) {
        next(err);
    }
});

app.get('/', (req, res) => {
    res.send('Hello this is backend server');
});

// app  means our backend application
app.use("/api/auth", authRouter);

export default app;
