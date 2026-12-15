// src/server.ts
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { json, urlencoded } from 'body-parser';
import authRouter from './routes/auth';
import estimateRouter from './routes/estimates';
import { verifyToken } from './middleware/auth';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));

// Public routes
app.use('/auth', authRouter);

// Protected routes
app.use('/estimates', verifyToken, estimateRouter);

app.get('/', (req, res) => res.send('AI Estimator backend is running'));

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
