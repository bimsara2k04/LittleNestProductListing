# LittleNest 🛍️

A polished, full-stack **product browsing application** built as an internship showcase. Includes a **Next.js** web app, a **React Native (Expo)** mobile app, and a **Node.js/Express** backend proxy — all powered by the [DummyJSON](https://dummyjson.com) public API.

---

## 📦 Monorepo Structure

```
LittleNest/
├── backend/          # Node.js + Express API proxy (TypeScript)
├── web/              # Next.js 14 web app (App Router + Tailwind)
├── mobile/           # React Native Expo app (NativeWind + React Navigation)
└── package.json      # Root npm workspace config
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm 8+ (workspaces support)
- Expo CLI (`npm install -g expo-cli`) for mobile

### 1. Install all dependencies
```bash
npm install
cd mobile && npm install  # Expo managed separately
```

### 2. Start the backend
```bash
npm run dev:backend
# → http://localhost:4000
```

### 3. Start the web app
```bash
npm run dev:web
# → http://localhost:3000
```

### 4. Start the mobile app
```bash
cd mobile
npx expo start
```

### 5. Run everything at once (web + backend)
```bash
npm run dev
```

---

## 🔗 API Endpoints (Backend)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Paginated product list |
| GET | `/api/products/:id` | Single product details |
| GET | `/api/products/search?q=` | Search products |
| GET | `/api/categories` | All categories |
| GET | `/api/products/category/:slug` | Products by category |

---

## ✨ Features

- **Product Listing** — grid with images, price, rating, and category chips
- **Product Details** — image gallery, full info, stock badge, related products
- **Search** — live search with debouncing
- **Category Filtering** — horizontal scrollable filter tabs
- **Wishlist** — toggle favorites with localStorage/AsyncStorage persistence
- **Pagination** — "Load More" on web, infinite scroll on mobile
- **Loading Skeletons** — shimmer placeholders while fetching
- **Error Handling** — friendly error states with retry actions
- **Empty States** — illustrated empty results UI

---

## 🛠️ Tech Stack

| Layer | Stack |
|-------|-------|
| Web | Next.js 14, App Router, Tailwind CSS, TanStack Query |
| Mobile | Expo SDK 51, NativeWind, React Navigation v6 |
| Backend | Node.js, Express, TypeScript, Axios |
| Data | DummyJSON REST API |

---

## 📁 Architecture

Each package follows the same clean architecture pattern:

```
src/
├── components/   # Reusable UI components
├── screens/      # Page-level components (mobile) / app/ (web)
├── services/     # API service layer
├── hooks/        # Custom React hooks
├── types/        # TypeScript type definitions
└── utils/        # Helper utilities
```
