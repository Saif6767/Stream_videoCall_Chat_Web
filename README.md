# Streamify

Real-time chat and video-call platform with a React/Vite frontend and an Express/MongoDB backend. Stream Chat is used for messaging, and WebRTC is used for calls.

## Features
- JWT auth with HTTP-only cookies
- Friend requests and recommended users
- Stream Chat token generation for messaging
- WebRTC call flow (frontend) with backend Stream token helper
- Typed API layer on the frontend via a shared Axios instance

## Tech Stack
- Frontend: React (Vite), React Router, Axios
- Backend: Node.js, Express, MongoDB (Mongoose), Stream Chat server SDK, JWT, bcrypt, CORS, cookie-parser

## Project Structure
```
Streamify/
├── Backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   ├── chat.controller.js
│   │   │   └── user.controller.js
│   │   ├── lib/
│   │   │   ├── db.js
│   │   │   └── stream.js
│   │   ├── middleware/
│   │   │   └── auth.middleware.js
│   │   ├── models/
│   │   │   ├── FriendRequest.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── auth.route.js
│   │   │   ├── chat.route.js
│   │   │   └── user.route.js
│   │   └── index.js
│   ├── package.json
│   └── .gitignore
└── Frontend/
    ├── src/
    │   ├── components/ (UI building blocks)
    │   ├── constants/
    │   ├── contexts/
    │   ├── hooks/
    │   ├── pages/
    │   ├── store/
    │   ├── utils/
    │   ├── App.jsx
    │   └── main.jsx
    ├── public/
    └── package.json
```

## Setup

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Stream Chat API key/secret (server side)

### Backend
```powershell
cd Backend
npm install

# .env
PORT=3000              # keep this in sync with frontend baseURL
MONGO_URI=mongodb+srv://<user>:<pass>@cluster/db
JWT_SECRET=change_me
STREAM_API_KEY=your_stream_key
STREAM_API_SECRET=your_stream_secret

npm run dev
```

### Frontend
```powershell
cd Frontend
npm install
# Update baseURL in src/utils/axios.js if your backend runs on a different port
npm run dev
```

Open http://localhost:5173 and log in or sign up. The frontend expects the backend at `http://localhost:3000/api` by default.

## API Surface (high level)
- `POST /api/auth/signup`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
- `GET /api/users`, `GET /api/users/friends`, `GET /api/users/friend-requests`, `POST /api/users/friend-request/:userId`, `PUT /api/users/friend-request/:id/accept`
- `GET /api/chat/token` (Stream token generation for the authenticated user)

## Notes
- CORS origin is set to `http://localhost:5173` in `Backend/src/index.js`; adjust if you change the frontend URL.
- Keep `PORT` aligned with `src/utils/axios.js` `baseURL` to avoid 404/CORS issues.
- Ensure Stream keys are set before hitting `/api/chat/token`.

## License
MIT
