# Yasara Gayanaka Dissanayake - Personal Portfolio Website

A personal portfolio website inspired by the award-winning **Matthew Personal Portfolio Website Animation** (by Muhammad Aseif / Plainthing Studio). Built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

---

## 🚀 Features

- **Clean Minimalist Aesthetic**: Deep dark theme (`#09090b`), sharp neutral typography, and a subtle sky blue accent complementing your portrait.
- **Fluid Motion & Micro-interactions**: Powered by Framer Motion, with smooth section transitions, floating status badges, and interactive bento cards.
- **Hero Showcase**: High-impact introduction, interactive availability badge, live stat counters (*First Class Honours, 1+ Yr Exp, 4+ DL Projects, 89.5% Accuracy*), and professional portrait frame.
- **Selected Works & Bento Grid**:
  - **InsightCast**: Multilingual Sentiment & Emotion Analytics Platform (PyTorch, XLM-RoBERTa, TextCNN, React, Flask, MongoDB, Power BI; 83.72% F1).
  - **TruthLens**: Multimodal Fake News Detection System (RoBERTa, ViT, CLIP, FastAPI, React; 89.53% Accuracy).
  - **Student Support Copilot**: Local-first RAG Chatbot (LangChain, Chroma, Gemini, Streamlit).
  - **Deep Learning Hate Speech Moderation**: BERT + CNN Hybrid Model (0.90 Macro-F1, 0.98 Weighted F1).
  - **Interactive Modal**: Click any project to open a detailed breakdown with benchmark metrics and engineering highlights.
- **Professional Experience**:
  - **Apps Technologies (Pvt) Ltd** (Software Engineering Intern)
  - **Ceylon Tobacco Company PLC (BAT)** (IT Intern)
- **Skills Matrix**: Categorized into Machine Learning & AI, Data & Analytics, Backend & APIs, Databases & Vector Stores, and Tools & Practices.
- **Education & Credentials**:
  - **Informatics Institute of Technology (IIT) / University of Westminster** (BSc Hons Computer Science, First Class Honours)
  - **Wisdom Business Academy** (CIMA Certificate in Business Accounting)
  - **Richmond College, Galle** (Primary & Secondary Education, Varsity Baseball, Badminton, Football, IT & Science Societies)
  - **Google Data Analytics Professional Certificate** (Coursera)
- **Interactive Contact**: One-click copy email button with toast feedback, direct email form, direct calling link, and social profiles.
- **Command Palette**: Press `Ctrl+K` / `Cmd+K` to jump to sections, open projects, copy the email, or download the CV.

---

## 🛠️ How to Run Locally

### 1. Development Mode
Run the development server with hot-reload:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Production Build
Create an optimized production build:
```bash
npm run build
```

### 3. Preview Production Build
```bash
npm run preview
```

---

## 📸 Profile Photo & Resume / CV

- **Profile Photo**: Placed at `public/yasara.jpg`. To update your photo, simply replace that file.
- **Resume / CV**: Place your PDF file at `public/Yasara_Dissanayake_CV.pdf`. In `src/data/contactConfig.js`, set `contactConfig.resume.available = true` to enable direct 1-click downloading!

---

## 📱 Centralized Contact & Social Links Configuration

All contact information and social URLs are now centralized in a single file:
```
src/data/contactConfig.js
```

You can update any of the following in **one place** without touching component code:
- **Email**: `email.address` & `email.mailto`
- **Phone**: `phone.display`, `phone.raw`, & `phone.tel`
- **GitHub**: `socials.github.url`
- **LinkedIn**: `socials.linkedin.url`
- **WhatsApp**: `socials.whatsapp.url`
- **Resume/CV**: `resume.url` & `resume.available`

Any update made here automatically updates the **Navbar**, **Hero Section**, **Contact Section**, **Footer**, and **Project Case Study Modals**!

---

## 🌐 Deploying to GitHub Pages

Deployment is automated by [.github/workflows/deploy.yml](.github/workflows/deploy.yml): every push to `main` builds the site with Vite and publishes `dist/` to GitHub Pages.

One-time setup: in the repository, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.

The live site is served at `https://yasarad.github.io/YasaraD-Portfolio-/`. Vite's `base: './'` keeps asset paths relative, so it works under this sub-path.
