# HiFi Horizon

HiFi Horizon is a webshop for hi-fi gear. I made it as a school project at Roskilde Technical School. The assignment only asked for a site that shows the products. I wanted it to work like a real shop, so you can also make an account, fill a cart and place an order.

![The shop page, with filters on the left and a grid of speakers on the right](.github/screenshot.webp)

You can search by name or brand, filter by category, brand, colour and price, and compare up to three products side by side. An order takes the products out of stock and gives you an invoice, and your profile shows the orders you've made before. No real payment is taken.

## How it's put together

The shop in `apps/web` is a React app with TanStack Router, TanStack Query and Tailwind CSS. It talks to an Express API in `packages/backend`, which keeps products, users and orders in PostgreSQL through Drizzle. Both are written in TypeScript and share the code in `packages/shared`.

## Run it

You need [Bun](https://bun.sh), Node.js and a PostgreSQL database. Create `packages/backend/.env` with the address of your database and a secret of your own for the logins:

```sh
DATABASE_URL=postgres://user:password@localhost:5432/hifi
JWT_SECRET=something-long-and-random
```

Then install everything and fill the database with products:

```sh
bun install
cd packages/backend
bun run db:push
bun run db:seed
cd ../..
bun run dev
```

The shop opens on `http://localhost:3000`, and the API runs on port 8080.
