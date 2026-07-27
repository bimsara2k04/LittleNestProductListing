# LittleNest 🛍️ — Premium Product Browsing Platform

[![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Web-Next.js%2014-black?style=for-the-badge&logo=next.dotjs)](https://nextjs.org/)
[![React Native](https://img.shields.io/badge/Mobile-React%20Native%20(Expo)-61dafb?style=for-the-badge&logo=react)](https://reactnative.dev/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2F%20Express-339933?style=for-the-badge&logo=nodedotjs)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](https://opensource.org/licenses/MIT)

LittleNest is a polished, production-ready, full-stack product browsing platform built as an internship technical showcase. It demonstrates monorepo engineering, type-safe API proxy design, caching state management, and high-fidelity, responsive UI implementations across both Web and Mobile devices.

---

## 📦 Monorepo Structure

```
LittleNest/
├── backend/          # Node.js + Express API proxy (TypeScript, CORS, Helmet)
├── web/              # Next.js 14 Web App (App Router, Tailwind CSS, TanStack Query)
├── mobile/           # React Native App (Expo Go, Native Navigation, TanStack Query)
├── package.json      # Root npm workspace configuration
└── README.md         # Main project documentation
```

---

## 🚀 Quick Start (Development)

### Prerequisites
* **Node.js** v18 or later
* **npm** v8 or later (for workspaces support)
* **Expo Go** app installed on your iOS/Android device (to test mobile on physical hardware)

### 1. Install Dependencies
Run the following command at the root of the project to install all monorepo dependencies (this automatically handles the web and backend workspaces):
```bash
npm run install:all
```

### 2. Configure Environment Variables
Create a `.env` file in the `backend/` directory:
```env
PORT=4000
NODE_ENV=development
```

Create a `.env.local` file in the `web/` directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

### 3. Run the Entire Stack
You can start the backend proxy, Next.js web application, and Expo Metro Bundler concurrently with a single root command:
```bash
npm run dev:all
```

Or start components individually:
* **Backend:** `npm run dev:backend` (Runs on `http://localhost:4000`)
* **Web Client:** `npm run dev:web` (Runs on `http://localhost:3000` / `http://localhost:3001` / `http://localhost:3002`)
* **Mobile Client:** `npm run dev:mobile` (Runs Metro Bundler on `http://localhost:8081`)

---

## 🔗 Proxy API Endpoints (Backend)

The Node.js proxy layer aggregates queries to [DummyJSON](https://dummyjson.com), handling caching headers, CORS validation, and error translation.

| Method | Endpoint | Query Parameters | Description |
|--------|----------|------------------|-------------|
| **GET** | `/api/products` | `limit: number`, `skip: number` | Paginated product lists |
| **GET** | `/api/products/:id` | *None* | Retrieve product detail parameters by ID |
| **GET** | `/api/products/search` | `q: string`, `limit: number`, `skip: number` | Full-text debounced product query |
| **GET** | `/api/categories` | *None* | List all category metadata objects |
| **GET** | `/api/products/category/:slug` | `limit: number`, `skip: number` | Filtered product grid lists by category |
| **GET** | `/health` | *None* | Service health checklist |

---

## ✨ Core Features & Technical Implementation

### 🖥️ Next.js Web App
* **High-Fidelity Glassmorphism UI:** Tailored dark mode system using clean CSS design tokens (`globals.css`), featuring custom font load-outs (Inter), star rating badges, glowing interactive cards, and responsive product grids.
* **Smart Infinite Scroll:** Utilizes a custom `useIntersection` observer hook to implement seamless scroll loading triggers.
* **Optimal Card Space Management:** Product cards dynamically compute spacing constraints using a flex column pattern. All row-aligned grid elements align to matching bounds, and bottom pricing elements align uniformly.
* **Wishlist Persistence:** Full lifecycle wishlist toggle saved in local storage.

### 📱 React Native Mobile App
* **Native Navigation Stack:** Powered by `@react-navigation/native-stack` featuring hardware-accelerated transitions and native-style animations.
* **Touch-Optimized Layouts:** Compact, space-efficient `ProductCard` featuring an absolute category tag, wishlist heart toggle, structured metadata, and responsive FlatList grids.
* **Network Caching:** Integrated `@tanstack/react-query` to share query state and cache product details.

### 🛠️ Key Internship-Ready Implementations
* **Network Robustness:** Handles API loading transitions using shimmer skeletons (`LoadingSkeleton` & `SkeletonBox`). Includes custom illustrated empty results and full API retry bindings.
* **Debounced API Queries:** Inputs for search bar queries are throttled with a 400ms debounce buffer hook (`useDebounce`) to avoid hitting public API limits.
* **Device Interoperability:** Automatically detects system LAN IP so that physical devices running Expo Go on the same WiFi network can immediately reach the Express backend server.

---

## 📁 Repository Design Architecture

Every package is modularized according to modern code structure patterns:
```
src/
├── components/   # Atomic, reusable UI components (ProductCard, RatingBadge, PriceTag)
├── screens/      # Page/Screen views (Mobile screens or Next.js App Router paths)
├── services/     # API abstraction layers containing service classes and axios instances
├── hooks/        # Stateful hooks (useProducts, useWishlist, useDebounce)
├── types/        # TypeScript schemas and data structures matching DummyJSON
└── utils/        # Styles, constants, design system themes
```

---

## 🛡️ License

This project is licensed under the MIT License - see the LICENSE file for details.
