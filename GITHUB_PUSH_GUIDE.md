# GitHub Push Guide for Portfolio

## 🚀 Step-by-Step Instructions

Since PowerShell execution policies are preventing direct Git commands, follow these steps manually:

### 📋 Prerequisites
1. **Install Git for Windows**: Download from https://git-scm.com/download/win
2. **GitHub Account**: Ensure you have a GitHub account
3. **Repository**: Create new repository at https://github.com/new

### 🔄 Git Setup Steps

#### 1. Open Git Bash (Recommended)
- Install **Git Bash** for Windows (easier than PowerShell)
- Or use **GitHub Desktop** for GUI operations

#### 2. Initialize Repository
```bash
cd "c:/Users/Raghav Sood/Vibe code/Frontend UI"
git init
git add .
git commit -m "Initial commit: React SDET Portfolio"
```

#### 3. Connect to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git branch -M main
```

#### 4. Push to GitHub
```bash
git push -u origin main
```

### 🌐 Alternative: GitHub Desktop

1. **Download GitHub Desktop**
2. **File → Add Local Repository**
3. **Select**: `c:/Users/Raghav Sood/Vibe code/Frontend UI`
4. **Create repository** on GitHub.com
5. **Publish** from Desktop app

### 📁 Files to Include

All portfolio files are ready:
- ✅ React components (App.jsx, Hero.jsx, About.jsx, Projects.jsx, Skills.jsx, Contact.jsx)
- ✅ Styling (Tailwind CSS, dark mode)
- ✅ Assets (images in `/public/`)
- ✅ Configuration (package.json, vite.config.js)

### 🎯 Repository Structure建议

```
raghav-sood-portfolio/
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── contexts/
│   │   └── ThemeContext.jsx
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── public/
│   ├── favicon.ico
│   ├── raghav-photo.jpg
│   └── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

### ⚡ Quick Deploy Commands

Once Git is working:
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### 🔧 Troubleshooting

**If Git commands fail in PowerShell:**
- Use **Git Bash** instead
- Or use **VS Code integrated Git**
- Check **execution policy**: `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass`

**If favicon doesn't show:**
- Clear browser cache: Ctrl+F5
- Check file path: `/public/favicon.ico`
- Restart browser

### 📱 Final Steps

1. Create GitHub repository
2. Initialize Git locally
3. Add and commit files
4. Connect to remote
5. Push to GitHub
6. **Deploy** (optional): Netlify, Vercel, or GitHub Pages

---

**Portfolio is ready for deployment! 🎉**
