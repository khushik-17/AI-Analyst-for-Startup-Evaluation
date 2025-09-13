
# Deploy Cheatsheet

## Backend (Cloud Run)
gcloud run deploy deallens-api --source functions --region=asia-south1 --allow-unauthenticated
# set env vars (PROJECT_ID, buckets, etc.) in Cloud Run console

## Frontend (Firebase Hosting)
cd app-frontend
npm run build
firebase deploy
