# 🎬 Jeam Movie App

A complete, production-ready movie streaming application built with React Native (Expo), Node.js/Express, MongoDB, and React Web Admin Dashboard.

## 🏗️ Project Structure

```
jeam-movie-app/
├── backend/          # Node.js/Express REST API
├── mobile/           # React Native (Expo) mobile app
└── admin/            # React Web admin dashboard
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or MongoDB Atlas)
- Expo CLI (`npm install -g expo-cli`)

---

### 1. Backend API

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secrets
npm install
npm run seed       # Load sample data + create admin user
npm run dev        # Start development server on port 5000
```

**Default Admin Credentials (after seeding):**
- Email: `admin@jeamovie.com`
- Password: `Admin@123`

**API Endpoints:**
| Method | Path | Description |
|--------|------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/movies | Get all movies |
| GET | /api/movies/:id | Get movie by ID |
| GET | /api/movies/featured/list | Featured movies |
| GET | /api/movies/trending/list | Trending movies |
| GET | /api/bookmarks | Get user bookmarks |
| POST | /api/bookmarks/:movieId | Add bookmark |
| DELETE | /api/bookmarks/:movieId | Remove bookmark |
| GET | /api/categories | Get categories |
| POST | /api/admin/login | Admin login |
| GET | /api/admin/stats | Dashboard stats |
| GET | /api/admin/movies | Manage movies |
| POST | /api/admin/movies | Create movie |
| PUT | /api/admin/movies/:id | Update movie |
| DELETE | /api/admin/movies/:id | Delete movie |

---

### 2. Mobile App (React Native/Expo)

```bash
cd mobile
npm install
# Update services/api.js with your backend URL
npx expo start
```

Scan the QR code with the Expo Go app on your iOS or Android device.

**Features:**
- 🏠 Home screen with hero carousel and movie sections
- 🔍 Search with genre and type filters
- 🎬 Movie detail pages with cast, ratings, metadata
- 🔖 Bookmark/favorites system (requires login)
- 📰 Entertainment news section
- 👤 User authentication (register/login/profile)
- 🌑 Dark theme with orange/gold (#FFA500) accents
- 📱 Bottom tab navigation

---

### 3. Admin Dashboard (React Web)

```bash
cd admin
npm install
npm start   # Starts on port 3000 (proxies to backend on 5000)
```

Open `http://localhost:3000` and login with admin credentials.

**Features:**
- 📊 Dashboard with statistics and charts
- 🎬 Movie management (Create, Read, Update, Delete)
- 🏷️ Category management
- 👥 User management (activate/deactivate accounts)
- 📈 Monthly analytics charts
- 🔐 JWT-based admin authentication

---

## 🗄️ Database Models

### Movie
- `title`, `description`, `genres[]`, `poster`, `backdrop`
- `rating`, `releaseDate`, `duration`, `director`
- `cast[]` (name, character, photo)
- `type` (movie/series), `seasons`, `episodes`
- `language`, `country`, `featured`, `trending`, `isActive`

### User
- `name`, `email`, `password` (hashed)
- `avatar`, `bookmarks[]`, `isActive`, `createdAt`

### Bookmark
- `userId`, `movieId`, `createdAt`

### Category
- `name`, `description`, `featuredMovies[]`, `isActive`

### Admin
- `email`, `password` (hashed), `name`, `role`
- `permissions` (movies, users, categories, admins)
- `isActive`, `lastLogin`

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary | `#FFA500` (Orange/Gold) |
| Background | `#0f0f1a` |
| Surface | `#1a1a2e` |
| Card | `#1e1e3a` |
| Text | `#ffffff` |
| Text Secondary | `#b0b0c8` |

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Mobile | React Native, Expo, React Navigation |
| Backend | Node.js, Express, MongoDB, Mongoose |
| Admin | React, React Router, Recharts |
| Auth | JWT (JSON Web Tokens), bcryptjs |
| Validation | express-validator |

---

## 🔐 Environment Variables (Backend)

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/jeam-movie-app
JWT_SECRET=your_jwt_secret_key
JWT_ADMIN_SECRET=your_admin_jwt_secret
JWT_EXPIRES_IN=7d
```