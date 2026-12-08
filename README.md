# SwiftParcel Courier Booking & Tracking System

ITUE301: Advanced Web Development Frameworks — Set A

## Project Structure

- `/backend` — Express.js REST API, Mongoose schemas, JWT auth, `node-cache`, and `EventEmitter` background notifications
- `/frontend` — React (Vite) SPA with React Router, `AuthContext`, `ParcelCard`, and lazy-loaded `AgentPanel`
- `.env.example` — Sample environment variables

---

## MongoDB Setup

1. Ensure MongoDB is running locally on `mongodb://127.0.0.1:27017` (or use a MongoDB Atlas connection string).
2. Create `backend/.env` using `.env.example`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel
   JWT_SECRET=your_jwt_secret_here
   ```
3. Seed at least 3 hubs (including one with `isOperational: false`) and a sample agent account:
   ```bash
   cd backend
   npm run seed
   ```
   Seeded agent credentials: `agent@swiftparcel.com` / `agent123`  
   (Alternatively, register a user via `POST /api/v1/auth/register` and update `role: 'agent'` in MongoDB Compass or `mongosh`: `db.customers.updateOne({ email: "..." }, { $set: { role: "agent" } })`.)

---

## Backend Run Instructions

```bash
cd backend
npm install
npm start
# or: node server.js
```

The API runs on `http://localhost:5000` (all endpoints under `/api/v1`).

---

## Frontend Run Instructions

1. Create `frontend/.env` from `frontend/.env.example`:
   ```env
   VITE_API_URL=http://localhost:5000
   ```
2. Install dependencies and start Vite dev server:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
3. Build production bundle:
   ```bash
   npm run build
   ```

---

## Task 2: Lazy Loading Bundle Size Measurement

| Build Mode | Main JS Bundle | Size (Raw / Gzip) | Separate `AgentPanel` Chunk |
| --- | --- | --- | --- |
| Before `React.lazy` | `dist/assets/index-B4ryWu4N.js` | 272.33 kB / 86.27 kB | None |
| After `React.lazy` + `Suspense` | `dist/assets/index-D6behGbH.js` | 273.23 kB / 86.67 kB | `dist/assets/AgentPanel-CjPKIRku.js` (0.51 kB / 0.34 kB) |

---

## Task 3: Richardson Maturity Model Level

The SwiftParcel API reaches **Level 2** of the Richardson Maturity Model.  
It exposes distinct resource-oriented URIs (`/api/v1/hubs`, `/api/v1/parcels`, `/api/v1/parcels/:id/cancel`) using proper HTTP verbs (`GET`, `POST`, `PATCH`) and accurate HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`), without implementing Level 3 HATEOAS hypermedia links.

---

## Task 5(b): `GET /api/v1/hubs` Cache Response-Time Evidence

| Run # | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
| --- | --- | --- |
| 1 | 11.13 | 4.43 |
| 2 | 6.43 | 2.39 |
| 3 | 3.75 | 2.09 |
| **Average** | **7.10 ms** | **2.97 ms** |

**Interpretation:** Cache hits are more than twice as fast on average (2.97 ms vs 7.10 ms) because they serve data directly from in-memory `node-cache` and skip the MongoDB query and document serialization.

---

## Task 5(d): Scaling Analysis (3 Instances Behind a Load Balancer)

Running 3 instances behind a load balancer breaks both in-memory `node-cache` and the in-process `EventEmitter`. Because each instance keeps its own local cache, a `PATCH /api/v1/hubs/:id` call on one instance only invalidates that instance's cache, leaving the other two instances serving stale hubs; replacing `node-cache` with a shared **Redis** cache fixes this. Similarly, an in-process `EventEmitter` runs listeners only inside the single process that received the request and loses pending jobs if that instance restarts, so it should be replaced with a distributed message broker/queue such as **Redis Pub/Sub / BullMQ or RabbitMQ**. Externalizing cache and background events keeps all 3 API servers **stateless**, allowing the load balancer to route requests to any instance safely.
