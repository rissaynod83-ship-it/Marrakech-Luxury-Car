# Modifications

## Backend (Spring Boot)
- Renamed `application.propreties` to `application.properties` (Spring ignored the old name).
- H2 now stores data in a file (`./data/supercardb`), so reservations survive a restart.
- `DataLoader` seeds cars only when the table is empty (previously it wiped the table on every start).
- `CarController` returns 404 for unknown ids and 201 on create, instead of `null` with 200.
- New `/api/reservations` (GET list, POST with validation: required fields, end date >= start date).
- New `/api/messages` (POST contact form, validates name, email, message).

## Frontend (React / Vite)
- `bootstrap` added to `supercar-frontend/package.json` (needed for Vercel builds).
  Run `npm install` in `supercar-frontend` to refresh `package-lock.json`.
- Reservations are sent to the backend; the local list is kept as a fallback.
- Dates are validated (end before start is refused).
- Client phone numbers are converted to international format for the WhatsApp link (06... -> 212 6...).
- Contact form inputs are now bound to state and sent to `/api/messages`.
- API address comes from `VITE_API_URL` (see `.env.example`). Set it in Vercel project settings.

## Security (added in round 2)
- Admin password from `ADMIN_TOKEN` env variable (default `dev-admin-change-me`, change it before going live).
- `POST /api/admin/login` checks the password. Car POST/PUT/DELETE and `GET /api/reservations` require header `X-Admin-Token`.
- Public visitors can create reservations and send contact messages, but cannot see other clients' data.
- Login is limited to 5 failed attempts per IP every 15 minutes (HTTP 429).
- Frontend: "🔐 Admin" button in the nav asks for the password. Add/delete car buttons and the full reservation list only show in admin mode.

## Still open (needs a decision)
- Car list is still hardcoded in the frontend and differs from the backend data (prices and names).
- Admin add/delete car buttons still change only the browser list, not the server. Needs the car list unified with the backend.
- Prices are computed by the browser. Move the calculation to the backend once cars are unified.
- Car prices in the backend are purchase values, not daily rates. Decide the right model.
