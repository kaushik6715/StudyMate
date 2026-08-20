import path from 'path';
import express from 'express';
import { app } from './server/index';

const port = process.env.PORT || 3000;

// Serve static frontend assets from dist in production
const distPath = path.resolve(__dirname, 'dist');
app.use(express.static(distPath));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) {
    return next();
  }
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(port, () => {
  console.log(`StudyMate AI Server running on port ${port}`);
});
