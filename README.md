# Product Management App — Starter Kit

This repository includes a **Node.js + Express + MongoDB** backend and a **React (Vite)** frontend that meet the required specs.

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB running locally or a connection string (MongoDB Atlas)

---

## Backend

**Path:** `backend/`

### Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and set MONGO_URI
npm run dev
```
Server runs at **http://localhost:5000** by default.

### API Routes
- `GET /products` — list all products
- `GET /products/:id` — get single product
- `POST /products` — create product
- `PUT /products/:id` — update product
- `DELETE /products/:id` — delete product

### Notes
- Basic validation included (required fields, numeric price/stock).
- CORS enabled for local frontend dev.

---

## Frontend

**Path:** `frontend/` (Vite + React)

### Setup
```bash
cd frontend
npm install
npm run dev
```
App runs at **http://localhost:5173** (Vite default). It points to backend at `http://localhost:5000` via `src/api.js`.

### Pages / Components
- Product List (view + delete + link to edit)
- Create Product form
- Edit Product form
- Product Details (optional)

---

## Nice-to-have (Optional)
- Simple auth (placeholder in `frontend/src/api.js` and comments)
- Image URL support on product
- Search & filter by category (basic examples included)
- Responsive design with minimal CSS

---

## Troubleshooting
- If you see `MongooseServerSelectionError`, ensure MongoDB is running and `MONGO_URI` is correct in `.env`.
- If frontend can't load products, check that backend is on port 5000 and CORS is enabled.
- For Windows users, use PowerShell or Git Bash for commands above.

**Happy Coding! 🧑‍💻**
"# Product-Management" 
"# Product-Management" 
"# Product-Management" 
