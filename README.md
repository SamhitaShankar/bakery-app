# Bakery Bliss

Bakery Bliss is a small full-stack bakery ordering application built with React and Express. The app lets users browse bakery items, add products to a cart, and place an order through a simple checkout flow.

## Tech Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Styling: Plain CSS
- API communication: Fetch API

## Project Structure
- `frontend/` contains the React user interface
- `backend/` contains the Express API and in-memory bakery data

## Features
- Product listing
- Category filter
- Cart management
- Order summary
- Basic checkout flow
- Featured items section

## Run Locally

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and the backend runs on `http://localhost:5000`.

## Notes
This project uses in-memory data for simplicity, so orders reset when the backend restarts.
