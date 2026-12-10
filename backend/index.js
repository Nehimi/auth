import 'dotenv/config';
import app from './app.js';
import { connectDB } from './db/connectDB.js';

const PORT = process.env.PORT || 5000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error("Failed to start the server", err);
        process.exit(1);
    });
