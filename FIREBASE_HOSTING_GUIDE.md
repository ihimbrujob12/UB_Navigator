# UB Student Navigator — Firebase Hosting, Auth & Firestore Guide

This application uses **Firebase (100% Free Spark Plan)** for everything:
- **Hosting:** Firebase Hosting (`https://ub-student-guide.web.app` and `https://ub-student-guide.firebaseapp.com`)
- **Authentication:** Firebase Authentication (Email/Password + Matricule lookup)
- **Database:** Cloud Firestore (`firestore.rules` + built-in UB dataset)

---

## 1. Environment Variables (`frontend/.env`)
All 7 `VITE_FIREBASE_*` environment variables for project **`ub-student-guide`** are set in `frontend/.env` (and templated in `frontend/.env.example`):
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_FIREBASE_MEASUREMENT_ID`

> Note: Vite inlines `VITE_*` variables into the production bundle (`frontend/dist`) during `npm run build`.

---

## 2. Firebase Console Setup (One-Time Checklist)
Open [Firebase Console — ub-student-guide](https://console.firebase.google.com/project/ub-student-guide):
1. **Enable Authentication:**
   - Go to **Build -> Authentication -> Get Started -> Sign-in method**.
   - Enable **Email/Password** and save.
   - *(Under **Authentication -> Settings -> Authorized domains**, `localhost`, `ub-student-guide.web.app`, and `ub-student-guide.firebaseapp.com` are authorized automatically once Firebase Hosting is active.)*
2. **Create Cloud Firestore:**
   - Go to **Build -> Firestore Database -> Create database** (Production mode).
   - Open the **Rules** tab, paste the contents of `firestore.rules`, and click **Publish** (or deploy rules via Firebase CLI below).

---

## 3. Various Ways to Run & Deploy the Code

### A. Run Locally in Development Mode (Hot Reload)
```bash
cd frontend
npm run dev
```
Open: `http://localhost:5173`

### B. Build & Preview Production Bundle Locally
```bash
cd frontend
npm run build
npm run preview
```
Open: `http://localhost:4173`

### C. Run Locally Using Firebase Hosting Emulator
*(From the project root where `firebase.json` lives)*
```bash
cd frontend
npm run build
cd ..
npx firebase-tools emulators:start --only hosting
```

### D. Deploy Live to Firebase Hosting (Free Domain)
*(From the project root where `firebase.json` and `.firebaserc` live)*
```bash
npx firebase-tools login
cd frontend && npm run build && cd ..
npx firebase-tools deploy --only hosting,firestore:rules
```

---

## 4. Accessing Your Live Site Domain Name
Once deployed to Firebase Hosting, your site is live at:
- **Primary URL:** `https://ub-student-guide.web.app`
- **Secondary URL:** `https://ub-student-guide.firebaseapp.com`

To attach your own custom domain (e.g., `ubnavigator.cm`):
1. Open **Firebase Console -> Build -> Hosting -> Add custom domain**.
2. Enter your domain name and follow the DNS TXT / A-record verification steps at your domain registrar.
3. Also add that custom domain under **Authentication -> Settings -> Authorized domains**.
