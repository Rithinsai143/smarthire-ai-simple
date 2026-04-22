const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Routes
const resumeRoutes = require('./routes/resume');
const improveRoutes = require('./routes/improve');
const jobsRoutes = require('./routes/jobs');

app.use('/api', resumeRoutes);
app.use('/api', improveRoutes);
app.use('/api', jobsRoutes);

// Serve HTML files
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/app.html'));
});

app.get('/app.html', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/app.html'));
});

// Keep old routes for backward compatibility
app.get('/index.html', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.get('/resume.html', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/resume.html'));
});

app.get('/improve.html', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/improve.html'));
});

app.get('/jobs.html', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/jobs.html'));
});

// Only listen if not in Vercel serverless environment
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 SmartHire AI server running on http://localhost:${PORT}`);
    console.log(`🎯 All-in-One App: http://localhost:${PORT}`);
    console.log(`📄 Home (old): http://localhost:${PORT}/index.html`);
    console.log(`📝 Resume (old): http://localhost:${PORT}/resume.html`);
    console.log(`🤖 Improve (old): http://localhost:${PORT}/improve.html`);
    console.log(`🎯 Jobs (old): http://localhost:${PORT}/jobs.html`);
  });
}

// Export for Vercel
module.exports = app;