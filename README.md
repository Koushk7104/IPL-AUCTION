# IPL Auction

A real-time IPL-style player auction. An admin runs the auction, teams bid from their own screens, and a public display follows along.

**Live:** https://ipl-auction-opal.vercel.app (sign-in required)

## Features

- Bids, timer and results sync to every screen over Socket.IO
- The server checks each bid against the team's remaining purse and a 15-player squad limit
- Each bid adds 3 seconds to the clock, and the lot closes when time runs out
- Admin controls to start, pause, skip, sell or reset
- Leaderboard, and a public display for a big screen
- Falls back to in-memory demo data when MongoDB is unavailable

## Built with

React, Vite, Tailwind CSS, Node.js, Express, Socket.IO, MongoDB

## Run it

```bash
cd backend
npm install
npm run dev
```

```bash
cd frontend
npm install
npm run dev
```

Set these in `backend/.env`: `MONGO_URI`, `JWT_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`. Set `VITE_BACKEND_URL` for the frontend. Admin sign-in stays off until `ADMIN_PASSWORD` is set. Without `JWT_SECRET`, the server uses a temporary secret and signs everyone out when it restarts.
