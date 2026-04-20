# CityScape AI

CityScape AI is a full-stack hackathon prototype for real-time urban decision support. It combines an AI-driven command center, a voice-first accessibility mode, and community incident validation into one demo-ready experience.

## Project Overview

- Frontend: React + Vite + Tailwind CSS + Framer Motion + Recharts
- Backend: FastAPI
- Maps: Google Maps JavaScript API
- Weather: OpenWeatherMap API
- Database: Firebase Firestore realtime sync
- AI: Anthropic Claude API (with resilient mock fallback)

## Features

- Command Center dashboard with map incidents, AI decision feed, route recommendations, and live stats
- Voice Assistant mode with speech recognition, Claude decision responses, and speech synthesis playback
- Community Contribute screen with report form, validation flow, and live Firebase feed with confirmations
- FastAPI decision engine endpoints: `/api/decision`, `/api/city-pulse`, `/api/voice-query`
- Mock-first reliability: app remains demo-capable even without external API keys

## Project Structure

```text
cityscape-ai/
  frontend/
  backend/
    routes/
  server/
    data/
```

## Setup

### 1. Frontend

```bash
cd frontend
cp .env.example .env
npm install
```

### 2. Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## .env Configuration

### frontend/.env

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
VITE_GOOGLE_MAPS_API_KEY=your-google-maps-key
VITE_GOOGLE_MAP_ID=your-dark-map-id
VITE_OPENWEATHER_API_KEY=your-openweather-key
VITE_FIREBASE_API_KEY=your-firebase-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

### backend/.env

```env
ANTHROPIC_API_KEY=your-anthropic-key
OPENWEATHER_API_KEY=your-openweather-key
GEMINI_API_KEY=your-gemini-api-key
FIREBASE_CONFIG={"type":"service_account","project_id":"your-project-id","private_key_id":"replace-me","private_key":"-----BEGIN PRIVATE KEY-----\\nreplace-me\\n-----END PRIVATE KEY-----\\n","client_email":"firebase-adminsdk@example.iam.gserviceaccount.com","client_id":"replace-me","auth_uri":"https://accounts.google.com/o/oauth2/auth","token_uri":"https://oauth2.googleapis.com/token","auth_provider_x509_cert_url":"https://www.googleapis.com/oauth2/v1/certs","client_x509_cert_url":"https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk@example.iam.gserviceaccount.com"}
```

## Run Locally

### Start backend

```bash
cd backend
source .venv/bin/activate
uvicorn main:app --reload
```

### Start frontend

```bash
cd frontend
npm run dev
```

Then open the Vite URL shown in the terminal, usually `http://127.0.0.1:5173`.

## Notes

- Firestore features stream live from collection `communityReports` when Firebase is configured.
- Claude endpoints use `ANTHROPIC_API_KEY`; if unavailable, backend returns deterministic fallback recommendations.
- Voice features work best in Chrome/Edge (`SpeechRecognition` + `SpeechSynthesis`).
