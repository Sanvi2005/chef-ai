# ChefAI 🍳

[![Deploy to Render](https://render.com/images/deploy-to-render.svg)](https://render.com/deploy?repo=https://github.com/Sanvi2005/chef-ai)

ChefAI is a production-ready, interactive recipe generator that transforms the contents of your fridge into curated culinary guides. Built as a demonstration of robust AI integrations and resilient React architectures, the system handles unstructured user inputs, enforces schema validation, manages slow networks, and defends against AI output failures.

---

## 🚀 Project Overview

The application accepts ingredient lists (unstructured text separated by commas or newlines), passes them to an Express backend which queries Gemini 1.5 Flash using strict JSON schemas, validates the output, and returns it to an interactive React frontend. 

Crucially, **ChefAI is not a chatbot**. Raw markdown, explanations, and code fences are filtered out. Everything rendered on the screen is parsed from structured JSON into customized React components.

---

## ✨ Features

- **Fridge Ingredient Parser**: Users can type ingredients in any format (new lines, trailing spaces, commas).
- **Dynamic Servings Adjuster**: Dynamically scales recipe quantities using a customized fractional math parser on the frontend, handling mixed fractions (e.g., `1 1/2 cups` scales cleanly to `3 cups`).
- **Interactive Steps Checklist**: Toggle cooking steps with line-through visual indicators that persist in React state.
- **Substitution Swaps**: Recommends smart ingredient alternatives if the user is missing a component.
- **Collapsible Descriptions**: Sleek description toggling for clean mobile viewing.
- **Resilient AI Safety Net**:
  - **Timeout Control**: Aborts requests taking longer than 30 seconds.
  - **API Failure Handling**: Graceful, friendly screens for server offline or API issues with visual retries.
  - **Malformed JSON Recovery**: Catches schema parsing errors, reporting them cleanly without breaking the client.
  - **Concurrent Request Aborting**: Uses `AbortController` to cancel redundant, overlapping requests. Older network responses never overwrite newer ones.
  - **Insufficient Ingredient State**: Detects nonsense inputs (like "rocks" or "water") and returns a clean advice panel instead of crashing.

---

## 🏗️ Architecture

```mermaid
graph TD
  User([User enters ingredients]) --> Client[Vite React Frontend]
  Client -->|Axios POST /api/recipe + AbortSignal| Server[Express Backend]
  Server -->|Structured prompt + JSON mode| Gemini[Gemini 1.5 Flash API]
  Gemini -->|Raw JSON| Server
  Server -->|JSON.parse + Schema validation| Validator{validateRecipe}
  Validator -->|Valid Recipe| Client
  Validator -->|Insufficient Ingredients| Client
  Validator -->|Malformed / Invalid JSON| Client
```

---

## 📂 Folder Structure

```
chef-ai/
├── backend/
│   ├── controllers/
│   │   └── recipeController.js    # Timeout race, try/catch, response packaging
│   ├── prompts/
│   │   └── recipePrompt.js        # Strict prompt engineering & format schemas
│   ├── routes/
│   │   └── recipe.js              # Express Router POST endpoint
│   ├── services/
│   │   └── geminiService.js       # Google Generative AI config (JSON mode)
│   ├── utils/
│   │   └── validateRecipe.js      # Strict schema runtime checks
│   ├── .env.example               # Template environment settings
│   ├── server.js                  # App bootstrap & global error handling
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── assets/                # Media and styling icons
│   │   ├── components/            # Atomic UI components
│   │   │   ├── EmptyState.jsx     # Pre-generation banner
│   │   │   ├── ErrorState.jsx     # Handles network/validation errors
│   │   │   ├── Footer.jsx
│   │   │   ├── Hero.jsx           # Landing intro
│   │   │   ├── IngredientInput.jsx# Textarea & submit button
│   │   │   ├── IngredientList.jsx # Dynamic scaling renderer
│   │   │   ├── Loader.jsx         # Skeleton loaders
│   │   │   ├── Navbar.jsx
│   │   │   ├── RecipeCard.jsx     # Container layout
│   │   │   ├── ServingAdjuster.jsx# Incrementor controls
│   │   │   ├── StepChecklist.jsx  # Interactive task lists
│   │   │   └── SwapSuggestions.jsx# Substitutions
│   │   ├── services/
│   │   │   └── api.js             # Axios client config with AbortController
│   │   ├── utils/
│   │   │   └── parser.js          # Mixed fraction arithmetic & normalization
│   │   ├── App.jsx                # Main state controller (race condition guard)
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
├── README.md
└── .gitignore
```

---

## 🛠️ Tech Stack

- **Frontend**: React (Vite), TailwindCSS, Axios, Lucide Icons
- **Backend**: Node.js, Express, `@google/generative-ai` SDK, dotenv
- **Deployment**: Vercel (Frontend), Render (Backend)

---

## ⚙️ Setup Instructions

### Environment Variables

Rename `backend/.env.example` to `backend/.env` and insert your API credentials:
```env
PORT=5000
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

### Running Locally

Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

1. **Clone and Install Dependencies**:
   ```bash
   # Navigate to backend and install
   cd backend
   npm install

   # Navigate to frontend and install
   cd ../frontend
   npm install
   ```

2. **Start the Development Servers**:
   - **Backend**:
     ```bash
     cd backend
     npm run dev # Runs nodemon on port 5000
     ```
   - **Frontend**:
     ```bash
     cd frontend
     npm run dev # Runs Vite dev server on port 3000
     ```
   - Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ☁️ Deployment Guide

### Backend → Render

1. Create a new **Web Service** on Render.
2. Link your Git repository.
3. Configure settings:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
4. Add **Environment Variables** in Render's dashboard:
   - `GEMINI_API_KEY` = `your_actual_gemini_api_key_here`
   - `PORT` = `5000` (Render allocates this dynamically)

### Frontend → Vercel

1. Create a new project in Vercel.
2. Link your Git repository.
3. Configure settings:
   - **Root Directory**: `frontend`
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add **Environment Variables** in Vercel's settings:
   - `VITE_API_URL` = `https://your-render-backend-url.onrender.com/api` (the URL of your Render service + `/api`)

---

## 🧠 AI Usage Disclosure

- Gemini 1.5 Flash was selected for its fast performance, cost-efficiency, and native JSON mode configuration support.
- Custom system prompt configurations enforce strict formatting, preventing the model from including preamble sentences (e.g. "Here is your recipe...") or code blocks (` ```json `).

---

## ⚠️ Known Limitations & Future Improvements

1. **Fraction Scaling Math**: The quantity parser works on common culinary units (e.g., `1/2`, `3/4`, `1.5`, integers). Exotic fraction structures like `3/8` or double ranges (`1 to 2 cups`) default gracefully to string representation instead of scaling, preventing screen distortions. A full AST parser could be added to support complex range scaling.
2. **Offline Support**: Currently relies completely on active backend services. A simple local storage cache could preserve the last successfully generated recipe for offline inspection.

---

## ⏱️ Time Spent

- **Research & API Setup**: 1 hour
- **Express Backend & Prompt Engineering**: 1.5 hours
- **React Frontend & Responsive Component Styling**: 2.5 hours
- **Error Handling & AbortController integration**: 1 hour
- **Documentation & Review**: 0.5 hours
- **Total Duration**: 6.5 hours
