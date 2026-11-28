# Piel O' Grafts — Express API (development starter)

This is a separate backend project for the React frontend. It exposes working development API endpoints and stores data in `data/store.json`.


## Requirements
- Node.js 18+
- npm

## Run
```bash
npm install
npm run dev
```
Server default: `http://127.0.0.1:4000`

## Health and connection checks
- `GET http://127.0.0.1:4000/api/health` — process health only
- `GET http://127.0.0.1:4000/api/diagnostics` — storage mode, record counts, available route list
- `GET http://127.0.0.1:4000/api/leads` — saved leads
- `GET http://127.0.0.1:4000/api/appointments` — saved consultation requests

Run the Windows smoke check from PowerShell:
```powershell
.\api-smoke.ps1
```

## Routes
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health response |
| GET | `/api/diagnostics` | API/storage diagnostics and counts |
| GET | `/api/leads` | List saved leads |
| POST | `/api/leads` | Create a lead |
| PATCH | `/api/leads/:id` | Update lead status, owner or notes |
| GET | `/api/appointments` | List booking requests |
| POST | `/api/appointments` | Save consultation request and create linked lead |
| PATCH | `/api/appointments/:id` | Update appointment status/date/time/mode/notes |

## Frontend connection
The frontend default URL is `http://127.0.0.1:4000/api`. To change it, copy the frontend `.env.example` to `.env` and set `VITE_API_BASE_URL`. Development CORS permits localhost/127.0.0.1 Vite ports 5173–5185; in production, set `FRONTEND_ORIGIN` to your exact frontend origin and set `NODE_ENV=production`.

## Tests
```bash
npm test
```
The included Node tests verify appointment-to-lead creation and persistent lead status updates. They test the JSON store, not the HTTP server.

## Important limitations / security
- JSON file storage is for local development only, not production or concurrent multi-user use.
- There is no authentication, staff permission model, database, email/WhatsApp delivery, appointment slot locking, audit system or secure clinical record module.
- Do not store real patient/medical data in this starter.
- Before deployment, replace the file store with a managed database, add auth/authorization, validation/rate limiting, privacy/consent flows, backups, audit logging and security review.
