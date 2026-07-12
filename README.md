# Studio_X - Premium Minimalist Portfolio Framework

This project is a premium personal portfolio website featuring a high-fidelity minimalist design system ("Achromatic Noir") built using **Next.js** for the frontend and **Express.js (Node.js)** for the backend, structured as a monorepo ready for GitHub and Vercel hosting.

---

## 📁 Repository Structure

```
├── frontend/                 # Next.js Frontend Application
│    ├── src/
│    │    ├── app/            # Next.js App Router (Layout, Pages, Styling)
│    │    ├── components/     # UI Components (Navbar, Hero, CustomCursor, Work, etc.)
│    │    └── styles/         # Global styles
│    ├── public/              # Images, icons, and logo assets
│    ├── next.config.mjs      # Next.js configuration
│    ├── tailwind.config.ts   # Custom Tailwind theme mapped to DESIGN.md
│    └── package.json         # Frontend dependencies (Next.js, Framer Motion, Tailwind)
│
├── backend/                  # Node.js + Express API Server
│    ├── src/
│    │    ├── index.js        # Server entry point
│    │    └── routes/         # API Endpoint controllers (Contact, Projects)
│    ├── .env.example         # Example environment configuration
│    └── package.json         # Backend dependencies (Express, CORS, dotenv)
│
├── .gitignore                # Root-level git rules for safety
├── package.json              # Monorepo task scripts
└── README.md                 # Project guide
```

---

## 🚀 Quick Start (Local Development)

To run this project locally, ensure you have **Node.js** (v18+ recommended) installed on your machine.

### 1. Install Dependencies
From the root directory, run the script to install dependencies for both the frontend and backend:
```bash
npm run install:all
```

### 2. Configure Environment Variables
Inside the `backend/` directory, copy `.env.example` to `.env`:
```bash
cp backend/.env.example backend/.env
```

### 3. Run Locally (Concurrent Dev Mode)
To spin up both the Next.js dev server (on `http://localhost:3000`) and the Express API server (on `http://localhost:5000`) concurrently:
```bash
npm run dev
```

---

## ☁️ Deployment Guide

### 1. Frontend (Vercel)
Deploying the frontend Next.js app to Vercel is extremely straightforward:
1. Log in to your [Vercel Dashboard](https://vercel.com).
2. Click **Add New Project** and connect your GitHub repository.
3. In the **Configure Project** step:
   - Change **Root Directory** to `frontend`.
   - Ensure the **Framework Preset** is set to **Next.js**.
4. Click **Deploy**. Vercel will automatically build and serve your Next.js application!

*(Optional: If you wish to host your server endpoints inside Next.js rather than a separate backend, you can use Next.js API Routes inside `frontend/src/app/api` which deploy out-of-the-box as serverless functions on Vercel).*

### 2. Backend (Render / Railway / Fly.io)
To deploy the separate `/backend` Express API server:
1. Choose a Node.js hosting platform (such as [Render](https://render.com) or [Railway](https://railway.app)).
2. Connect your GitHub repository.
3. Set the build command to `npm install` and start command to `node src/index.js` (with root directory pointing to `backend`).
4. Set your environment variables (e.g. `PORT=5000`, etc.).
5. Update your frontend environment variable `NEXT_PUBLIC_API_URL` to point to your live backend domain.

---

## 🎨 Design & Style Specifications
The system is built on a restricted achromatic palette with blush pink accents, 90-degree sharp angles, massive optical typography (`Hanken Grotesk`), and standard reading font (`Inter`).
For details, see [DESIGN.md](DESIGN.md).
