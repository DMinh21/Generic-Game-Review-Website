# GameVerse Reviews (`customweb`)

A Vue 3 and Vite game discovery and community review web application with Bootstrap 5. 


## Tech Stack

- **Frontend**: Vue 3 (`^3.5.39`), Vite (`^8.1.1`), Vue Router 5 (hash history), Vuex 4 (`^4.1.0`), Bootstrap 5 (`^5.3.8`)
- **Game Data API**: FreeToGame public API (`src/services/apiService.js`), with an earlier RAWG API module available in `src/services/apiLegacy.js`
- **Backend API**: PHP endpoints configured via `VITE_DATABASE_URL` (`login.php`, `logout.php`, `register.php`, `getReviews.php`, `submitReview.php`, `deleteReview.php`, `favoriteReview.php`)

## Project Structure

```text
CustomWeb/
├── public/                 # Static assets (favicon, icons, images)
├── src/
│   ├── assets/             # Bundled image/SVG assets
│   ├── components/         # Reusable UI components (GameDetails, NewsCard, ReviewCard, ReviewForm, ReviewList)
│   ├── data/               # Static JSON data (news.json)
│   ├── router/             # Vue Router configuration (hash history)
│   ├── services/           # API, auth, and review service modules
│   ├── store/              # Vuex store with localStorage user persistence
│   ├── views/              # Page views (Home, News, About, Login, Register, GameEntry)
│   ├── App.vue             # Root layout and navigation bar
│   ├── main.js             # App entry point, Bootstrap imports, v-click-outside directive
│   └── style.css           # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js and npm installed.

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root (`CustomWeb/.env`):

```env
VITE_DATABASE_URL=https://your-backend-host/api
VITE_RAWG_API_KEY=your_rawg_api_key
```

- `VITE_DATABASE_URL` — Base URL for the PHP authentication and reviews backend (required for login, registration, and reviews).
- `VITE_RAWG_API_KEY` — Optional API key only required if using `src/services/apiLegacy.js` instead of `src/services/apiService.js`.

### 
Login creds
POST https://domain/api/login.php

{
    "username":"admin",
    "password":"root"
}

### Available Scripts

- `npm run dev` — Start the Vite development server.
- `npm run build` — Build the production bundle into `dist/`.
- `npm run preview` — Preview the production build locally.


