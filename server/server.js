import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import tournamentRoutes from './routes/tournamentRoutes.js';

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '10kb' }));
app.use('/api/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }), authRoutes);
app.use('/api/tournaments', tournamentRoutes);
app.get('/api/health', (req, res) => res.json({ status: 'ok', app: 'ArenaHub API' }));
app.use((req, res) => res.status(404).json({ message: 'Route not found.' }));
app.use((err, req, res, next) => { console.error(err); res.status(500).json({ message: 'Unexpected server error.' }); });

const port = process.env.PORT || 5000;
connectDB().then(() => app.listen(port, () => console.log(`ArenaHub API listening on http://localhost:${port}`)))
  .catch((error) => { console.error('Startup failed:', error.message); process.exit(1); });
