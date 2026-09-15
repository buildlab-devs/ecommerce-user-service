# ecommerce-user-service

User profile microservice — profiles, addresses, wishlist.

## Setup

```bash
npm install
cp .env.example .env
# JWT_ACCESS_SECRET must match auth-service
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

Runs on **port 4002** locally.

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check: runs `SELECT 1` against the database; 200 `ok`, or 503 `degraded` with the reason (also at `/api/users/health`) |
| GET / PATCH | `/api/users/me` | The caller's profile (Bearer) |
| POST / PATCH / DELETE | `/api/users/addresses[/:id]` | Manage addresses (Bearer) |
| POST / DELETE | `/api/users/wishlist` | Manage the wishlist (Bearer) |

## Vercel Deployment

1. Push repo, import to Vercel
2. Set `DATABASE_URL` and `JWT_ACCESS_SECRET` (same as auth-service)
3. Set `USER_SERVICE_URL` (no trailing slash) in gateway

## Monitoring

Point your monitor (e.g. ServiceLens: repo URL + deployed URL, health path `/health`) at `GET /health`. It returns 503 when the database is unreachable. Unexpected errors return a generic `500 INTERNAL_ERROR` to clients and are logged in full server-side.
