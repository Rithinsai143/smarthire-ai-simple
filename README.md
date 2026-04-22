# SmartHire AI - Simple Version

A simple resume builder and job matching application with basic AI features.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Open in browser:**
   - **All-in-One App**: http://localhost:3000 ⭐ (Recommended)
   - Individual pages:
     - Resume Builder: http://localhost:3000/resume.html
     - Resume Improver: http://localhost:3000/improve.html
     - Job Matcher: http://localhost:3000/jobs.html

## 📁 Project Structure

```
SmartHire-AI/
├── frontend/
│   ├── index.html          # Home page
│   ├── resume.html         # Resume builder
│   ├── improve.html        # Resume improver
│   ├── jobs.html           # Job matcher
│   ├── style.css           # Shared styles
│   └── script.js           # Shared JavaScript
├── backend/
│   ├── server.js           # Express server
│   └── routes/
│       ├── resume.js       # Resume generation API
│       ├── improve.js      # Resume improvement API
│       └── jobs.js         # Job matching API
├── package.json
└── README.md
```

## 🎯 Features

- **Resume Builder**: Create formatted resumes with basic AI formatting
- **Resume Improver**: Get simple suggestions for improvement
- **Job Matcher**: Find jobs based on skills (dummy data)
- **Dark Mode**: Toggle between light and dark themes
- **Download**: Save resume as text file
- **Resume Score**: Basic scoring based on content completeness
- **All-in-One Interface**: All tools in a single tabbed application

## 🌐 Deploy to Vercel

Deploy your SmartHire AI app to Vercel in minutes! 

### Quick Deploy Button (Easiest)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyour-username%2Fsmarthire-ai-simple)

### Manual Deployment
See [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for step-by-step instructions.

**Features:**
- ✅ Free hosting on Vercel
- ✅ Automatic deployments on push
- ✅ Custom domain support
- ✅ SSL/HTTPS included

## 🔧 API Endpoints

- `POST /api/generate-resume` - Generate formatted resume
- `POST /api/improve-resume` - Get improvement suggestions
- `POST /api/match-jobs` - Find matching jobs

## 🛠️ Technologies

- **Frontend**: HTML, CSS, JavaScript (Vanilla)
- **Backend**: Node.js, Express
- **Data**: JSON (no database required)