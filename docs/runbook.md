
# Runbook

## Local (mock mode)
- Backend: `cd functions && npm i && npm run dev`
- Frontend: `cd app-frontend && npm i && npm run dev`
- Visit `/analysis/demo`

## Cloud (real mode)
- Flip `MOCK_MODE=false` and implement real clients to: GCS, Vision, Speech, Vertex, BigQuery (same routes).
