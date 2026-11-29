# Campus Lost & Found

CS 309 Full-Stack project (brief #18). Campus members post lost or found items with photos, search for matches,
collect likely matches in a claim list (the "cart"), and send ownership claims that staff verify.

**Stack:** React (Create React App) · Node.js + Express · MongoDB Atlas + Mongoose · JWT authentication

| Part | Free hosting (no credit card) | Link |
|---|---|---|
| Frontend (React) | Vercel (Hobby) | `https://<your-app>.vercel.app` |
| Backend (Express API) | Same Vercel project, serverless function under `/api` | `https://<your-app>.vercel.app/api` |
| Database | MongoDB Atlas (M0 free cluster) | — |

## Final demo flow

1. **Mona (student)** reports a lost phone → the item page shows **possible matches** among found items.
2. She adds the matching found phone to her **claim list** and sends a claim with proof of ownership, linked to her lost post.
3. **Sara (staff)** opens **Staff → Pending**, checks the proof, and clicks **Verify & mark returned**.
4. Both posts become *returned*; Mona sees the approval in **My claims** and leaves a **review**.

## Test accounts (created by `npm run seed`)

Demo data only, no real student records.

| Role | Email | Password |
|---|---|---|
| Staff | staff@campus.test | Staff12345 |
| Moderator | moderator@campus.test | Moder12345 |
| Student | mona@campus.test | Student123 |
| Student | youssef@campus.test | Student123 |

New staff or moderator accounts can register only with the `STAFF_SIGNUP_CODE` set on the server.

### What each role can do

| Action | Student | Staff | Moderator |
|---|---|---|---|
| Post items, send claims, write reviews | yes | yes | yes |
| Staff dashboard: verify or reject claims | no | yes | yes |
| Edit or delete other people's posts | no | no | yes |
| Delete an inappropriate review | no | no | yes |

## Run locally

Requirements: Node.js 20+ and a MongoDB Atlas connection string (or a local MongoDB).

```bash
# 1) API
cd server
cp .env.example .env        # then fill MONGODB_URI and JWT_SECRET
npm install
npm run seed                # demo users and items
npm run dev                 # http://localhost:5000

# 2) React app (new terminal, project root)
npm install
npm start                   # http://localhost:3000
```

The React app always calls `/api` on its own address. Locally, the `proxy` field in `package.json` forwards those
requests to `http://localhost:5000`; on Vercel, `vercel.json` sends them to `api/index.js`.

## Deploy (all free, no credit card)

The site and the API are **one Vercel project** connected to this repository. Step-by-step guide in Arabic: [`DEPLOY_AR.md`](DEPLOY_AR.md).

1. **MongoDB Atlas:** free M0 cluster with network access from `0.0.0.0/0` (Vercel's MongoDB Atlas integration can create it
   and adds `MONGODB_URI` to the project automatically).
2. **Vercel:** import the repository (root `./`, Create React App preset). Environment variables:
   `MONGODB_URI` (or `MONGO_URI`), `JWT_SECRET`, and optionally `STAFF_SIGNUP_CODE`. Every push to `main` redeploys.
3. **Demo data:** run `npm run seed` once inside `server/`, with the same `MONGODB_URI` in `server/.env`.
4. Check `https://<your-app>.vercel.app/api/health` returns `{"status":"ok"}`.

How it works: `npm run build` produces the React site; `api/index.js` becomes one serverless function that connects to
MongoDB (connection reused between requests) and runs the Express app from `server/app.js`. The database name is always
`campus_lost_found` (set `MONGO_DB_NAME` to change it).

## Project structure

```
├── public/ , src/            React app
│   ├── api.js                every call to the API
│   ├── context/              AuthContext (login state), CartContext (claim list)
│   ├── components/           Register, Login, Profile, Navbar, ItemCard, ItemForm, ImageUpload, ...
│   └── pages/                Home, ItemsList, ItemDetails, CreateItem, EditItem, CartPage, MyClaims, StaffDashboard
├── api/index.js              Vercel entry point: runs the Express app as a serverless function
├── server/                   Express API
│   ├── server.js             local start-up (npm run dev)
│   ├── app.js                routes, CORS, error handling (used by both server.js and api/index.js)
│   ├── models/               User, Item, Image, Cart, Claim, Review
│   ├── routes/               auth, browse, items, images, cart, claims, staff, reviews
│   ├── middleware/           auth (JWT + roles), upload (multer)
│   └── seed.js               demo data
├── vercel.json               /api/* -> api/index.js, everything else -> React
└── package.json              React + API dependencies (Vercel installs from here), proxy for local dev
```

## REST API

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | public | Create account (staff/moderator need the staff code) |
| POST | `/api/auth/login` | public | Log in, returns JWT |
| GET / PUT | `/api/auth/me` | logged in | Read / update own profile |
| GET | `/api/items` | public | List + search (`q, type, category, status, location, from, to, mine, page, limit`) |
| GET | `/api/items/stats` | public | Home page counters |
| GET | `/api/items/:id` | public | Single item |
| GET | `/api/items/:id/matches` | public | Possible matches of the opposite type |
| POST | `/api/items` | logged in | Create post |
| PUT / DELETE | `/api/items/:id` | owner or moderator | Update / delete post |
| POST | `/api/images` | logged in | Upload photo (JPG/PNG/WEBP/GIF, max 2 MB) |
| GET | `/api/images/:id` | public | Photo file |
| GET / POST / DELETE | `/api/cart`, `/api/cart/:itemId` | logged in | Claim list |
| POST | `/api/claims` | logged in | Send claims for selected items |
| GET | `/api/claims/mine` | logged in | Own claims |
| DELETE | `/api/claims/:id` | claimant | Cancel a pending claim |
| GET | `/api/staff/claims?status=` | staff, moderator | Claims to verify |
| PATCH | `/api/staff/claims/:id` | staff, moderator | Approve (marks item returned) or reject |
| GET | `/api/staff/stats` | staff, moderator | Claim counters |
| GET / POST | `/api/reviews` | public / claimant | List reviews; review an approved recovery |
| DELETE | `/api/reviews/:id` | moderator | Remove an inappropriate review |

## Team

| Member | Part |
|---|---|
| Member 1 | Server setup, authentication, Register/Login/Profile integration, app routing |
| Member 2 | Item model and Create / Update / Delete |
| Member 3 | Home, search & filters, items list, single item, matching |
| Member 4 | Image upload and reviews |
| Member 5 | Claim list (cart) and ownership claims |
| Member 6 | Staff verification dashboard, seed data, deployment, README |
