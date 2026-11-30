import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Import route modules
import authRoutes from './routes/auth.js';
import establishmentRoutes from './routes/establishments.js';
import departmentRoutes from './routes/departments.js';
import programmeRoutes from './routes/programmes.js';
import guideRoutes from './routes/guides.js';
import progressRoutes from './routes/progress.js';
import announcementRoutes from './routes/announcements.js';
import importantDateRoutes from './routes/importantDates.js';
import faqRoutes from './routes/faqs.js';
import statsRoutes from './routes/stats.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static uploads
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/establishments', establishmentRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/programmes', programmeRoutes);
app.use('/api/guides', guideRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/important-dates', importantDateRoutes);
app.use('/api/faqs', faqRoutes);
app.use('/api/stats', statsRoutes);

// Root & Health Check
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    project: 'UB Student Navigator API',
    institution: 'University of Buea (The Place To Be)',
    version: '1.0.0',
    documentation: '/api/health',
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: `API route not found: ${req.originalUrl}` });
});

// Central Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(` UB Student Navigator API Server Running `);
  console.log(` Port: ${PORT}`);
  console.log(` Mode: ${process.env.NODE_ENV || 'development'}`);
  console.log(` Base URL: http://localhost:${PORT}/api`);
  console.log(`===============================================`);
});

export default app;
