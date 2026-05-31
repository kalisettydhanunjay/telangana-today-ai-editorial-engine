# 📰 Telangana Today — AI Headline & SEO Suite
> **GenAI Internship Prototype Submission** | English News & Media digital publishing copilot.

This dashboard is a state-of-the-art **AI Headline & SEO Suite** built specifically for **Telangana Today**. It empowers editors and journalists to seamlessly transform long-form English articles into high-impact titles, search-optimized metadata, structural executive summaries, factual checklists, and category keyword tags in seconds.

---

## 🌟 Premium Features

### 1. Interactive Article Workspace
- **Heavy-Duty Text Field**: Dynamic character counter, word counter, and estimated reading time indicator.
- **Fast Clipboard Paste**: Integrates with the modern browser Clipboard API to import articles with one click.
- **Preloaded Telangana Today Presets**: seeded with real published stories (Hyderabad Tech Sector Boom, Kakatiya Ramappa Temple World Heritage Tourism, and Solar Energy Initiatives) for immediate 1-click testing.

### 2. Multi-Tone Editorial Profiler
Editors can toggle the generation style dynamically before running the Gemini pipeline to adapt content for specific platforms:
- **Standard News**: Balanced, objective, traditional editorial styling.
- **Breaking Alert**: Urgent, active voice, high immediacy.
- **Deep Editorial**: Authoritative, analytical, commentary-ready.
- **SEO Optimization**: Keyword dense, search-query matched.
- **Creative Hook**: Narrative-focused, curiosity-inducing, social-media ready.

### 3. Google SEO Compliance Engine (Google-Check)
Real-time, interactive compliance meters measure the length of generated metadata to avoid clipping on Google search index cards:
- **SEO Titles**: Live character counters and visual progress indicators colored dynamically (Green: **Perfect 50-60 Chars** | Orange: Acceptable | Red: Too Short / Too Long).
- **Meta Descriptions**: Visual color-coded bars measuring ideal Google search snippet display sizes (Green: **Perfect 140-160 Chars** | Orange: Acceptable | Red: Out of Range).

### 4. Interactive Live-Edit Board
- **In-Place Editing**: Click (or double-click) any generated headline, SEO title, meta description, or executive summary to refine it directly in the UI before copying.
- **Fact-Check Verification Checklist**: Key points are rendered as an interactive checklist. Editors can click items to cross-reference and check them off as facts are verified in the newsroom.
- **Tags Cloud**: One-click shortcuts to copy individual keywords or export the entire set as a comma-separated list.
- **Floating Toast Notifications**: Instant high-fidelity visual alerts for copy-to-clipboard actions.

### 5. Client-Side API Key Override
- Standard integration checks your local environment file (`.env`) for `VITE_GEMINI_API_KEY`.
- To make evaluator testing extremely simple, a secure top-right **API Settings Drawer** allows users to paste their private Gemini key directly in the browser. The key is securely preserved in browser `localStorage` and never transmitted elsewhere.

---

## 🛠️ Technology Stack
* **Framework**: React.js 19 (Vite SPA)
* **Language**: JavaScript (ES6+ Modules)
* **AI Model**: Google Gemini 2.0 Flash (`gemini-2.0-flash`)
* **SDK**: `@google/generative-ai`
* **Icons**: `lucide-react`
* **Styling**: Premium custom Vanilla CSS (dark-mode newsroom first, Outfit/Inter typography, fluid grid architectures, and hardware-accelerated animations)

---

## 🚀 Execution & Local Setup

### 1. Prerequisites
Ensure you have **Node.js** (v18.0.0 or higher) and **npm** installed.

### 2. Installation
Clone or navigate to the workspace directory and run:
```bash
npm install
```

### 3. Configuration
Duplicate the configuration template or edit `.env`:
```bash
cp .env.example .env
```
Open `.env` and configure your API key from Google AI Studio:
```env
VITE_GEMINI_API_KEY=AIzaSyYourGeminiApiKeyHere
```
*Note: If you leave this empty, you can still paste your API key directly inside the dashboard's "API Settings" gear panel.*

### 4. Run Development Server
Start the local server:
```bash
npm run dev
```
Open your browser and navigate to the printed local address (usually `http://localhost:5173`).

---

## 📦 Vercel Deployment Ready

This project is fully ready for zero-configuration, production-grade deployments on **Vercel**:

1. Install the Vercel CLI globally or use the dashboard:
   ```bash
   npm i -g vercel
   ```
2. Run deployment from the root directory:
   ```bash
   vercel
   ```
3. Set your environment variable during deployment:
   - Variable Name: `VITE_GEMINI_API_KEY`
   - Value: `[Your API Key]`
4. Promoted build will be instantly live on a secure, responsive custom domain!
