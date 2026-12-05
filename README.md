# Meridian — AI-assisted MERN application

A responsive React + Express application with a persistent Gemini chatbot, dynamic MongoDB-backed pages, job applications, and contact inquiries.

## Requirements

- Node.js 20+
- MongoDB (local or Atlas)
- A Google Gemini API key for natural-language chat

## Setup

1. Copy `.env.example` to `.env` in the project root and set `MONGODB_URI` and `GEMINI_API_KEY`.
2. Install dependencies:

   ```sh
   npm install
   npm install --prefix backend
   npm install --prefix frontend
   ```

3. Start the API and Vite development server:

   ```sh
   npm run dev
   ```

4. Open `http://localhost:5173`. The API runs at `http://localhost:5000`.

The backend seeds the `menu`, `payment`, `career`, and `contact` page records on its first successful database connection. Seeding is idempotent and refreshes the sample page content when the server starts.

## Scripts

- `npm run dev` — start frontend and backend together
- `npm run build` — build the frontend for production
- `npm start` — start the production API

## API

- `GET /api/health` — service status
- `GET /api/pages/:slug` — full page content for a supported slug
- `POST /api/chat` — Gemini reply and optional page route (`{ "message": "..." }`)
- `POST /api/applications` — save a job application (`{ "name", "email", "role", "message" }`)
- `POST /api/inquiries` — save a support inquiry (`{ "name", "email", "subject", "message" }`)

Chat requests require `GEMINI_API_KEY`. Database-backed page reads and forms require the MongoDB service to be available.

## Project structure

```text
.
├── backend/
│   └── src/
│       ├── data/seed.js
│       ├── middleware/errorHandler.js
│       ├── models/{PageInfo,Application,Inquiry}.js
│       ├── routes/{pages,chat,submissions}.js
│       └── server.js
└── frontend/
    ├── index.html
    ├── tailwind.config.js
    ├── postcss.config.js
    └── src/
        ├── components/{ChatWidget,Layout,LoadingSkeleton,Navbar}.jsx
        ├── hooks/usePageInfo.js
        ├── lib/api.js
        ├── pages/{HomePage,MenuPage,PaymentPage,CareerPage,ContactPage,NotFoundPage}.jsx
        ├── App.jsx
        ├── index.css
        └── main.jsx
```
