# MovieVerse Next MongoDB

A real Next.js + Material UI + MongoDB movie app with authentication, movie management, favorites, watchlist, and protected routes.

## Features

- Next.js Pages Router and API routes
- Material UI dark theme
- MongoDB connection with Mongoose
- Real register/login using password hashing and signed tokens
- Movies page with live search
- Movie details, add movie, and edit movie pages
- Favorites and watchlist stored per user in MongoDB

## Getting Started

```bash
npm install
npm run dev
```

Create `.env.local` and add your MongoDB connection string:

```bash
MONGODB_URI=mongodb://127.0.0.1:27017/movieverse
JWT_SECRET=replace-with-a-long-random-secret
```

For production on Vercel or Render, set `MONGODB_URI` and `JWT_SECRET` in the platform environment variables.
