const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
require('dotenv').config();

const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// Route files
const authRoutes = require('./routes/auth');
const studioRoutes = require('./routes/studio');
const projectRoutes = require('./routes/projects');
const researchRoutes = require('./routes/research');
const publicationRoutes = require('./routes/publications');
const awardRoutes = require('./routes/awards');
const settingsRoutes = require('./routes/settings');
const uploadRoutes = require('./routes/upload');

// Models for sitemap
const Project = require('./models/Project');
const Research = require('./models/Research');

const checkAndAutoSeed = require('./utils/autoSeed');

const app = express();

// Connect to Database and auto-seed if empty
connectDB().then(() => {
  checkAndAutoSeed();
});

// Security HTTP headers (configured to allow inline styles/images for React app and Cloudinary)
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);

// CORS configuration
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'http://127.0.0.1:5173',
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, postman)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, true); // Allow all in dev/staging preview
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  })
);

// Body parsers
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));
app.use(cookieParser());

// Logging in development
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Serve local uploaded files statically if local fallback is active
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    service: 'ASADULLAH Architecture API',
  });
});

// Dynamic XML Sitemap for SEO (Phase 9 requirement)
app.get('/api/sitemap.xml', async (req, res, next) => {
  try {
    const baseUrl = process.env.CLIENT_URL || 'https://asadullah.com';
    const staticPages = [
      '',
      '/studio',
      '/works',
      '/research',
      '/publications',
      '/awards',
      '/contact',
    ];

    const [projects, researchItems] = await Promise.all([
      Project.find().select('slug updatedAt'),
      Research.find().select('slug updatedAt'),
    ]);

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    // Static routes
    staticPages.forEach((route) => {
      xml += `  <url>\n`;
      xml += `    <loc>${baseUrl}${route}</loc>\n`;
      xml += `    <changefreq>weekly</changefreq>\n`;
      xml += `    <priority>${route === '' ? '1.0' : '0.8'}</priority>\n`;
      xml += `  </url>\n`;
    });

    // Dynamic project detail pages
    projects.forEach((proj) => {
      xml += `  <url>\n`;
      xml += `    <loc>${baseUrl}/works/${proj.slug}</loc>\n`;
      xml += `    <lastmod>${proj.updatedAt ? proj.updatedAt.toISOString().split('T')[0] : new Date().toISOString().split('T')[0]}</lastmod>\n`;
      xml += `    <changefreq>monthly</changefreq>\n`;
      xml += `    <priority>0.9</priority>\n`;
      xml += `  </url>\n`;
    });

    // Dynamic research detail pages
    researchItems.forEach((resItem) => {
      xml += `  <url>\n`;
      xml += `    <loc>${baseUrl}/research/${resItem.slug}</loc>\n`;
      xml += `    <lastmod>${resItem.updatedAt ? resItem.updatedAt.toISOString().split('T')[0] : new Date().toISOString().split('T')[0]}</lastmod>\n`;
      xml += `    <changefreq>monthly</changefreq>\n`;
      xml += `    <priority>0.7</priority>\n`;
      xml += `  </url>\n`;
    });

    xml += `</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  } catch (err) {
    next(err);
  }
});

// Mount API routes
app.use('/api/auth', authRoutes);
app.use('/api/studio', studioRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/research', researchRoutes);
app.use('/api/publications', publicationRoutes);
app.use('/api/awards', awardRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/upload', uploadRoutes);

// Catch 404 API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API route ${req.originalUrl} not found.`,
  });
});

// Centralized Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`[Server] ASADULLAH API running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
  });
}

module.exports = app;
