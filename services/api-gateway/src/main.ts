import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();
const PORT = 4000;

// Security and CORS
app.use(helmet());
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`[Gateway] ${req.method} ${req.url}`);
  res.on('finish', () => {
    console.log(`[Gateway] ${req.method} ${req.url} -> ${res.statusCode}`);
  });
  next();
});

// Proxy Rules
app.use('/api/auth', createProxyMiddleware({
  target: 'http://localhost:3003/auth',
  changeOrigin: true,
}));

app.use('/api/student', createProxyMiddleware({
  target: 'http://localhost:3002',
  changeOrigin: true,
  pathRewrite: {
    '^/api/student': '', // student service routes at /passports etc. We will rewrite it. wait, if the frontend asks for /api/student/passports, we rewrite to /passports
  },
}));

app.use('/api/institution', createProxyMiddleware({
  target: 'http://localhost:3001',
  changeOrigin: true,
  pathRewrite: {
    '^/api/institution': '',
  },
}));

app.use('/api/timetable', createProxyMiddleware({
  target: 'http://localhost:3004/api/v1/timetables',
  changeOrigin: true,
}));

app.use('/api/examination', createProxyMiddleware({
  target: 'http://localhost:3005/api/v1/examinations',
  changeOrigin: true,
}));

app.use('/api/finance', createProxyMiddleware({
  target: 'http://localhost:3006/api/v1/finance',
  changeOrigin: true,
}));

app.listen(PORT, () => {
  console.log(`🚀 Unified API Gateway running on http://localhost:${PORT}`);
});
