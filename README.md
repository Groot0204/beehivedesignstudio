# 🐝 Bee Hive Design Studio — Interior Design Portfolio

<p align="center">
  <img src="images/BEEHIVE%20PNG.png" alt="Bee Hive Design Studio Logo" width="140" />
</p>

<p align="center">
  <strong>Luxury Interior Design Crafted Around How You Live and What You Love</strong>
</p>

<p align="center">
  <a href="https://beehivedesignstudio-groot.vercel.app/"><img src="https://img.shields.io/badge/Live%20Demo-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" /></a>
  <a href="https://github.com/Groot0204/beehivedesignstudio"><img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repo" /></a>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
</p>

---

## 📖 Overview

**Bee Hive Design Studio** is a premium, image-led interior design portfolio website for an elite interior architecture firm based in Mumbai, India. The website showcases bespoke interior design solutions across **Residential**, **Corporate Office**, **Retail & Healthcare**, **Hospitality & Cafes**, and **3D Architectural Visualizations**.

Engineered with modern vanilla web technologies, the platform delivers a high-contrast luxury visual experience, interactive project galleries, corporate client portfolio showcases, and a multi-step renovation project budget estimator.

---

## ✨ Key Features

- **🎨 Modern Luxury Aesthetics**: Signature dark-mode design system paired with warm gold accents (`#d4af37`), smooth preloader animations, glassmorphism UI overlays, and sleek micro-interactions.
- **🖼️ Image-Led Project Galleries**: Comprehensive project case-studies with high-resolution image lightboxes and interactive sliders.
- **🏢 Multi-Category Portfolio**: Organized galleries spanning corporate HQs, luxury master suites, boutique cafes, healthcare clinics, and 3D architectural renders.
- **💰 Instant Renovation Cost Calculator**: Real-time interactive budget estimator engine (`renovation-form.html`) featuring an interactive carpet area slider (sqft), luxury finishing tiers (Essential, Signature Luxury, Bespoke Masterpiece), turnkey scope toggles, live cost breakdown distribution, timeline estimation, and one-click WhatsApp quotation dispatch.
- **✉️ Serverless Contact Form**: Integrated with **Web3Forms API** and **Google reCAPTCHA** for reliable, spam-protected lead delivery directly to the design team.
- **📱 Fully Responsive Layout**: Fluid design engineered for mobile, tablet, desktop, and ultra-wide displays with an off-canvas mobile navigation overlay.
- **📈 Performance & Web Analytics**: Integrated **Vercel Web Analytics** and **Speed Insights** for monitoring visitor engagement and performance metrics.
- **⚡ Lightweight Execution**: Pure Vanilla JavaScript (v2.0) with zero heavy runtime framework overhead for near-instant page loads.
- **🖼️ Next-Gen Image Optimization**: Automated AVIF/WebP pipeline with responsive `srcset` (1200w, 800w, 400w), blur-up placeholders (LQIP), and zero CLS layout dimensions. Saves 50–92% image bandwidth on mobile devices.

---

## 🛠️ Technology Stack

| Category | Technology / Tool | Description |
| :--- | :--- | :--- |
| **Markup & Semantics** | HTML5 | Accessible, SEO-optimized markup with OpenGraph social metadata |
| **Styling & Layout** | CSS3 (Pure Custom Design System) | Modern CSS variables, flexbox & grid system, glassmorphism |
| **Scripting & Logic** | Vanilla JavaScript (ES6+) | Custom light-weight scripts (`js/new-design.js`) for sliders, counters & menus |
| **Media & Optimization** | WebP, AVIF, Pillow Pipeline | Responsive picture elements (`srcset`), LQIP blur-up placeholders, automated pipeline (`scripts/`) |
| **Forms & Security** | Web3Forms, Google reCAPTCHA | Serverless email form handling with reCAPTCHA anti-spam protection |
| **Analytics** | Vercel Insights | Real-time performance tracking and Web Analytics |
| **Deployment** | Vercel | Global CDN deployment with automatic SSL |

---

## 📂 Project Architecture

```text
Bee Hive Design Studio/
├── 📄 index.html                      # Primary Landing Page (Hero, Services, Process, Projects)
├── 📄 contact.html                    # Contact Hub & Inquiry Form
├── 📄 renovation-form.html            # Multi-Step Renovation Budget & Quote Estimator
│
├── 📂 category-hubs/                  # Category Hubs & Project Galleries
│   ├── 📄 residential-project.html          # Residential Design Overview Hub
│   ├── 📄 corporate.projects.html           # Corporate & Commercial Hub
│   ├── 📄 corporate-office-project.html     # Corporate Office Showcase
│   ├── 📄 retails-healthcare-project.html   # Retail & Healthcare Hub
│   ├── 📄 restaurent-cafe-project.html      # Restaurant & Cafe Design Hub
│   └── 📄 3d-work.html                      # 3D Renders & Virtual Walkthroughs Hub
│
├── 📂 case-studies/                   # Case Study Pages
│   ├── 📄 3d-residential.projects.html     # 3D Residential Renderings Gallery
│   ├── 📄 abloy.projects.html              # ASSA ABLOY Corporate Office
│   ├── 📄 brakefree-cafe.html              # BrakeFree Automotive Cafe
│   ├── 📄 cafe-vile-parle.html             # Vile Parle Specialty Cafe
│   ├── 📄 dispensary.projects.html         # Healthcare Clinic / Dispensary
│   ├── 📄 ness.projects.html               # Ness Digital Engineering HQ
│   ├── 📄 p4c.projects.html                # P4C Retail Space
│   ├── 📄 providence.projects.html         # Providence Global Center
│   ├── 📄 pune.projects.html               # Pune Villa Residential Project
│   ├── 📄 shipping.projects.html           # Maritime Corporate Office
│   ├── 📄 title-waves.projects.html        # Title Waves Retail Bookstore
│   ├── 📄 ttec.projects.html               # TTEC Corporate Campus
│   ├── 📄 vanity.projects.html             # Luxury Master Suite Case Study
│   └── 📄 wipro.projects.html              # Wipro Corporate Office Gallery
│
├── 📂 css/                            # Stylesheets
│   └── 📄 new-design.css              # Core Design Tokens, Utilities & Theme Styles (Zero-bloat)
│
├── 📂 js/                             # Frontend Logic
│   └── 📄 new-design.js               # Main Application Script (Vanilla JS v2.0)
│
├── 📂 scripts/                        # Build & Image Optimization Scripts
│   ├── 📄 optimize_images.py          # Automated AVIF/WebP & responsive srcset generator
│   └── 📄 update_html_images.py       # Responsive <picture> & blur-up HTML updater
│
└── 📂 images/                         # Project Imagery & Graphic Assets
    ├── 📄 BEEHIVE Header LOGO.png
    ├── 📄 BEEHIVE PNG.png
    ├── 📂 background/                 # Header & Subheader Backgrounds
    ├── 📂 company-logo/               # Client Corporate Logos
    ├── 📂 project/                    # Case Study Photographs & Renderings
    ├── 📂 projects_lux/               # High-Resolution Luxury Portfolio Media
    ├── 📂 slider/                     # Landing Page Hero Slider Images
    └── 📂 ui/                         # UI Icons & Controls
```

---

## 🌐 Page & Portfolio Directory

| Domain | Page File | Description |
| :--- | :--- | :--- |
| **Home** | `index.html` | Studio philosophy, full services list, process overview, featured projects, and client testimonials |
| **Contact** | `contact.html` | Interactive studio location map, contact details, and direct messaging form |
| **Estimator** | `renovation-form.html` | Interactive budget, room requirement, and project estimation tool |
| **Residential** | `category-hubs/residential-project.html` | Luxury home interiors, living room layouts, and master suite showcases |
| | `case-studies/pune.projects.html` | Pune private residence architectural design |
| | `case-studies/vanity.projects.html` | Bespoke master bedroom & luxury dressing room suite |
| **Corporate** | `case-studies/wipro.projects.html` | Wipro corporate workspace redesign |
| | `case-studies/abloy.projects.html` | ASSA ABLOY regional office interiors |
| | `case-studies/ness.projects.html` | Ness Digital Engineering tech workspace |
| | `case-studies/ttec.projects.html` | TTEC enterprise operations facility |
| | `case-studies/providence.projects.html` | Providence Global Center India office |
| | `case-studies/shipping.projects.html` | Maritime logistics corporate headquarters |
| **Retail & Care** | `case-studies/title-waves.projects.html` | Title Waves flagship bookstore interior |
| | `case-studies/p4c.projects.html` | P4C retail experience store |
| | `case-studies/dispensary.projects.html` | Modern medical dispensary & wellness clinic |
| **Hospitality** | `case-studies/cafe-vile-parle.html` | Boutique urban cafe in Vile Parle, Mumbai |
| | `case-studies/brakefree-cafe.html` | Industrial automotive-themed specialty cafe |
| **3D Renders** | `category-hubs/3d-work.html` | Photorealistic 3D architectural renderings and spatial modeling |
| | `case-studies/3d-residential.projects.html` | 3D residential concept visualizations |

---

## 🚀 Local Development Setup

To run and preview the website locally without any build step:

### Option 1: Python HTTP Server (Built-in)
```bash
# Clone the repository
git clone https://github.com/Groot0204/beehivedesignstudio.git

# Navigate into the project directory
cd Interior-Designer-Portfolio

# Start a local web server on port 4173
python -m http.server 4173
```
Then visit [`http://localhost:4173`](http://localhost:4173) in your browser.

### Option 2: Node.js Serve / Live-Server
```bash
# Using npx serve
npx serve ./

# Or using npx live-server with hot reloading
npx live-server ./
```

### Option 3: VS Code Live Server
1. Open the project folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and select **Open with Live Server**.

---

## ☁️ Deployment

The project is pre-configured for instant static hosting on **Vercel**:

1. Push your changes to GitHub.
2. Import the repository into your **Vercel Dashboard**.
3. Keep default settings (`Build Command: empty`, `Output Directory: ./`).
4. Click **Deploy**.

Production URL: **[beehivedesignstudio-groot.vercel.app](https://beehivedesignstudio-groot.vercel.app/)**

---

## 👨‍💻 Developer & Credits

Designed and developed for **Bee Hive Design Studio**.

- **Developer**: Rupesh — *Web & Python Developer*
- **GitHub**: [@Groot0204](https://github.com/Groot0204)
- **Portfolio Live Site**: [beehivedesignstudio-groot.vercel.app](https://beehivedesignstudio-groot.vercel.app)

---

<p align="center">
  <sub>© 2026 Bee Hive Design Studio. All rights reserved.</sub>
</p>

