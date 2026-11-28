# Piel O' Grafts — React Frontend

Premium responsive clinic website + consultation booking frontend. The API client is configured to connect to the separate Express backend at `http://127.0.0.1:4000/api` by default.

## Requirements
- Node.js 18+
- npm

## Run locally (Windows / macOS / Linux)
1. Extract this frontend ZIP.
2. In this folder, install packages:
   ```bash
   npm install
   ```
3. (Optional) Copy `.env.example` to `.env` and edit `VITE_API_BASE_URL` if backend is on a different host/port.
4. Start Vite:
   ```bash
   npm run dev
   ```
5. Open the Vite URL shown in terminal (normally `http://localhost:5173`).

## Build
```bash
npm run build
```

## API connection
The website expects the backend project in a separate folder and running on port 4000. Booking requests POST to `/api/appointments`; clinic dashboard fetches `/api/leads`, `/api/appointments`, and `/api/diagnostics`, and updates lead status using PATCH. If the API cannot be reached, the clinic dashboard shows demo records and the booking form displays a connection error instead of pretending a request was sent.

## UI / motion
- GSAP + ScrollTrigger section reveals, hero entrance, staggered cards, image reveals, scroll progress
- Lenis smooth scrolling on desktop, native touch scrolling on mobile
- Reduced-motion preference respected
- Responsive layouts for mobile/tablet/desktop

## Important
The patient portal and growth analytics are prototype/demo modules. No real authentication, medical record system, payment, WhatsApp messaging, email notification, or production database is included. Do not use real patient information until secure authentication, authorization, storage, consent, retention, backups and clinic-reviewed privacy processes are implemented.
