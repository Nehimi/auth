// Vercel entry point: runs the Express app as a single serverless function.
// An Express app is itself a (req, res) handler, so it can be exported directly.
import app from '../backend/app.js';

export default app;
