import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { connectToDatabase } from './config/database.js';
import taskRoutes from './routes/tasks.js';

const app = express();
const port = Number(process.env.PORT) || 5000;

app.use(express.json());
app.use(cors());
app.use('/api/tasks', taskRoutes);

app.get('/api/health', (_request, response) => {
  const connectionStates = ['disconnected', 'connected', 'connecting', 'disconnecting'];

  response.status(200).json({
    server: 'ok',
    database: {
      configured: Boolean(process.env.MONGODB_URI?.trim()),
      status: connectionStates[mongoose.connection.readyState] ?? 'unknown',
    },
  });
});

app.get('/', (_request, response) => {
  response.send('Student Task Manager server is running.');
});

app.listen(port, () => {
  console.log(`Student Task Manager server listening on port ${port}`);
});

void connectToDatabase();
