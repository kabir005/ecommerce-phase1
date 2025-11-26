Ecommerce Phase-1 — Fullstack scaffold
=====================================
What you get:
- backend/: Node/Express API with /api/products endpoint (pagination + filters)
- frontend/: React app that lists 20 products per page, with category & price filters

To run locally:
1. Start MongoDB (local or Atlas).
2. Backend:
   cd backend
   cp .env.example .env
   # edit .env to set MONGODB_URI
   npm install
   npm run seed    # seeds 120 sample products
   npm run dev
3. Frontend:
   cd frontend
   npm install
   npm start
   # Open http://localhost:3000

Git push instructions:
  git init
  git add .
  git commit -m "Phase-1 ecommerce scaffold"
  git branch -M main
  git remote add origin <YOUR_GIT_REMOTE_URL>
  git push -u origin main
