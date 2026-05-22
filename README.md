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

## Vercel Deployment

1. Push repo, import to Vercel
2. Set `DATABASE_URL` and `JWT_ACCESS_SECRET` (same as auth-service)
3. Set `USER_SERVICE_URL` in gateway
