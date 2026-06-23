# DocAppoint — Server

The Express + MongoDB REST API for **DocAppoint**, a Doctor Appointment Manager.

## Features

- JWT-based authentication (register, login, social login, session restore).
- Doctor directory with search and sorting.
- Appointment booking, update, and delete scoped to the authenticated user.
- Doctor reviews with automatic average-rating recalculation.
- Profile update endpoint.

## Run Locally

```bash
npm install
cp .env.example .env   # configure MONGODB_URI, JWT_SECRET, etc.
npm run seed           # load sample doctors
npm run dev            # start API (nodemon)
```

## Environment Variables

| Variable | Description |
| -------- | ----------- |
| `PORT` | Port to run the API on (default 4000) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWTs |
| `JWT_EXPIRES_IN` | Token lifetime (e.g. `7d`) |
| `CLIENT_URL` | Allowed client origin(s) for CORS |

## Scripts

- `npm start` — run the server
- `npm run dev` — run with nodemon
- `npm run seed` — seed sample doctors

Developed by **Hridi**.
