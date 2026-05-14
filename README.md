# ChatGCP - Firebase Chat Application

A real-time chat application built with React, Vite, and Firebase.

## Getting Started

1. **Clone the repository**
2. **Install dependencies**: `npm install`
3. **Setup Environment Variables**: Create a `.env` file in the root directory and add your Firebase configuration:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
   ```
4. **Run the app**: `npm run dev`

## Firebase Emulators
This project is configured to use Firebase Emulators for local development. To start them:
`firebase emulators:start`
