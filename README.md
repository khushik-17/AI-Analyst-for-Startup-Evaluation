
# DealLens — AI Analyst for Startup Evaluation (Hackathon Ready)

Beautiful Tailwind UI + Recharts visuals, mockable backend APIs, prompts, BigQuery SQL,
and layman setup docs. Run locally in mock mode, then flip to Google Cloud.

## Local Quick Start
```bash
unzip deallens_full.zip && cd deallens
cd functions && npm i && cd ../app-frontend && npm i && cd ..
cd functions && npm run dev
# new terminal
cd app-frontend && npm run dev
# open http://localhost:3000
```

## Cloud Setup
See `docs/setup-cloud.md` and `docs/deploy.md` to attach Firestore, Storage, Vertex AI, Vision, Speech, BigQuery.
