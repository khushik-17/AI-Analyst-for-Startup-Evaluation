
# Cloud Setup (step-by-step, layman terms)

1) Create **GCP project** + **Firebase project** (link them) and attach billing.
2) Enable APIs: Firestore, Cloud Storage, Vertex AI, Cloud Vision, Cloud Speech, BigQuery, Cloud Run/Functions, Pub/Sub.
3) Firestore → Create database (Native mode) in your region (e.g., asia-south1).
4) Cloud Storage → Create buckets:
   - `<project>-raw` (uploads)
   - `<project>-processed` (OCR/STT outputs)
   - `<project>-exports` (PDFs)
5) Service Accounts (least privilege):
   - `functions-sa`: Storage Object Admin (bucket‑scoped), Firestore User, Pub/Sub Publisher, Vertex AI User, Vision User, Speech User
   - `benchmarks-sa`: BigQuery Job User + Data Viewer
6) Backend env (Cloud Run → Variables & Secrets):
   - `PROJECT_ID`, `RAW_BUCKET`, `PROCESSED_BUCKET`, `EXPORTS_BUCKET`, `VECTOR_INDEX_NAME`, `MOCK_MODE=false`
7) Deploy backend (Cloud Run) and frontend (Firebase Hosting). Put backend URL in frontend `.env.local`.
