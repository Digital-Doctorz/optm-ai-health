# OPTM Healthcare - AI-Powered Non-Surgical Pain Management

🌐 **Live Site:** https://www.optmhealthcare.com  
🏥 **Description:** India's leading non-surgical pain management clinic using AI diagnostics and advanced phytotherapy.

---

## 🚀 Tech Stack

- **Frontend:** React 18 + Vite
- **Styling:** Tailwind CSS + Radix UI
- **Routing:** React Router DOM
- **State Management:** React Query (TanStack Query)
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod validation
- **Deployment:** Netlify (recommended)

---

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/optm-healthcare.git
cd optm-healthcare

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to view the app.

---

## 🏗️ Build & Deploy

### Local Build
```bash
npm run build
npm run preview  # Preview production build locally
```

### Deploy to Netlify

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: OPTM Healthcare website"
   git remote add origin https://github.com/YOUR_USERNAME/optm-healthcare.git
   git push -u origin main
   ```

2. **Connect to Netlify:**
   - Go to [Netlify](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Select GitHub and choose your repository
   - Build settings (auto-detected from `netlify.toml`):
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Environment Variables (if needed):**
   - Go to Site Settings → Environment Variables
   - Add any variables from `.env.example`

---

## 🔧 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix linting errors |

---

## 🎯 SEO Features

✅ **Implemented:**
- Open Graph (OG) tags for social sharing
- Twitter Card tags
- JSON-LD structured data (MedicalBusiness, LocalBusiness, Organization)
- Sitemap.xml (35+ pages)
- Robots.txt
- PWA Manifest
- Geo-coordinates for local SEO
- Dynamic meta tags per page
- City-specific landing pages (Kolkata, Mohali, Delhi)

🔧 **To Complete Before Deploy:**
1. Replace `REPLACE-WITH-REAL-CODE` in `index.html` with your Google Search Console verification code
2. Replace `+919876543210` in `index.html` with your actual phone number
3. Submit sitemap to Google Search Console and Bing Webmaster Tools

---

## 📁 Project Structure

```
optm-healthcare/
├── public/
│   ├── robots.txt          # Search engine crawling rules
│   ├── sitemap.xml         # 35+ pages for indexing
│   ├── manifest.json       # PWA configuration
│   └── (other static assets)
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── delhi/         # Delhi-specific components
│   │   ├── kolkata/       # Kolkata-specific components
│   │   └── ...
│   ├── pages/              # Page components (30+ pages)
│   ├── entities/           # Data models (stubs for Base44 migration)
│   ├── api/                # API clients
│   ├── hooks/              # Custom React hooks
│   └── App.jsx             # Main app component
├── index.html              # Entry point with SEO meta tags
├── netlify.toml           # Netlify configuration
├── vite.config.js         # Vite configuration
└── package.json           # Dependencies
```

---

## 🐛 Known Issues Fixed

✅ **Build Errors:**
- Fixed missing Base44 entity files (created stubs)
- Fixed Base44 SDK initialization
- Build now succeeds (dist/ generated)

✅ **Linting:**
- Fixed all linting errors (0 errors)
- 91 warnings remain (unused variables - less critical)

⚠️ **Vulnerabilities:**
- 24 npm vulnerabilities detected (11 moderate, 12 high, 1 critical)
- Run `npm audit fix` to address

---

## 🌍 Local SEO Pages

The site includes city-specific pages for better local search rankings:

**Kolkata:**
- `/pain-management-kolkata`
- `/kolkata-osteoarthritis-clinic`
- `/frozen-shoulder-therapy-kolkata`
- `/knee-joint-degeneration-therapy-kolkata`
- `/chronic-back-pain-treatment-kolkata`
- `/rheumatoid-arthritis-relief-kolkata`
- `/urinary-incontinence-clinic-kolkata`
- `/varicose-vein-relief-kolkata`

**Mohali/Chandigarh:**
- `/pain-management-mohali`
- `/mohali-osteoarthritis-clinic`
- `/best-sports-injury-treatment-mohali`
- `/best-slipped-disc-treatment-panchkula`
- And more...

**Delhi:**
- `/pain-management-delhi`
- `/delhi-osteoarthritis-clinic`
- `/urinary-incontinence-clinic-delhi`
- And more...

---

## 📊 Performance

- **Lighthouse Score:** (Test after deployment)
- **Core Web Vitals:** 
  - LCP optimized via `<link rel="preload">` for hero image
  - Critical preconnects for Supabase and Google Fonts
  - Code splitting with React.lazy()

---

## 🔗 Important Links

- **Google Search Console:** https://search.google.com/search-console
- **Bing Webmaster Tools:** https://www.bing.com/webmasters
- **Netlify Dashboard:** https://app.netlify.com
- **Original Base44 App:** (Migrating away from Base44 to GitHub + Netlify)

---

## 👨‍⚕️ About OPTM Healthcare

**Founder:** Dr. Apurba Ganguly  
**Specialty:** Non-surgical pain management, AI diagnostics, phytotherapy  
**Locations:** Kolkata | Delhi | Panchkula (Mohali/Chandigarh)  
**Contact:** info@optmhealthcare.com  

---

## 📝 License

This project is private. All rights reserved to OPTM Healthcare.

---

**Last Updated:** May 7, 2026
