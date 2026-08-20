import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { authRouter } from './server/routes/auth.js';
import { documentsRouter } from './server/routes/documents.js';
import { chatRouter } from './server/routes/chat.js';
import { quizRouter } from './server/routes/quiz.js';
import { studyRouter } from './server/routes/study.js';
import { systemRouter } from './server/routes/system.js';
import { seedInitialDocuments } from './server/rag/seedData.js';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Basic middleware
  app.use(express.json({ limit: '25mb' }));
  app.use(express.urlencoded({ extended: true, limit: '25mb' }));

  // Seed standard university course materials if empty
  await seedInitialDocuments();

  // API Routes
  app.use('/api/auth', authRouter);
  app.use('/api/documents', documentsRouter);
  app.use('/api/chat', chatRouter);
  app.use('/api/quiz', quizRouter);
  app.use('/api/study', studyRouter);
  app.use('/api/system', systemRouter);

  // Vite development middleware vs production static files
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`StudyMate AI Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
