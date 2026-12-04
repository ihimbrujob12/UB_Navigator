# Deploying UB Student Navigator (Netlify + Firebase Spark Free Plan)

This project runs **100% free** without Render, MySQL, or a billing card:
- **Frontend:** Netlify (free tier)
- **Authentication:** Firebase Authentication (Email/Password)
- **Database:** Cloud Firestore (Spark free tier)

---

## Step 1: Set Up Firebase (Free Spark Plan)

1. Go to the [Firebase Console](https://console.firebase.google.com/) and open (or create) your project.
2. **Enable Authentication:**
   - Go to **Build -> Authentication -> Get Started**.
   - Under **Sign-in method**, enable **Email/Password** and save.
3. **Create Firestore Database:**
   - Go to **Build -> Firestore Database -> Create database**.
   - Choose **Start in production mode** and select a nearby location (e.g. `eur3` or `us-central1`).
   - Open the **Rules** tab, paste the contents of `firestore.rules` from this repository, and click **Publish**.
4. **Get Your Firebase Web Config Keys:**
   - Click the gear icon (**Project settings**) -> **General** -> scroll to **Your apps** -> click the **Web (`</>`)** icon to register an app.
   - Copy the 6 values from `firebaseConfig`:
     - `apiKey` -> `VITE_FIREBASE_API_KEY`
     - `authDomain` -> `VITE_FIREBASE_AUTH_DOMAIN`
     - `projectId` -> `VITE_FIREBASE_PROJECT_ID`
     - `storageBucket` -> `VITE_FIREBASE_STORAGE_BUCKET`
     - `messagingSenderId` -> `VITE_FIREBASE_MESSAGING_SENDER_ID`
     - `appId` -> `VITE_FIREBASE_APP_ID`

---

## Step 2: Deploy Frontend to Netlify

1. Log in to [Netlify](https://app.netlify.com/) -> **Add new site -> Import an existing project -> GitHub** -> select `UB_Navigator`.
2. Netlify will auto-detect `netlify.toml`:
   - **Base directory:** `frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `frontend/dist`
3. Under **Environment variables**, add the 6 `VITE_FIREBASE_*` keys from Step 1 (also listed in `frontend/.env.example`).
4. Click **Deploy site**.

---

## Step 3: Create Your Admin Account & Seed Firestore

1. Open your live Netlify site and click **Register Student Account** to create your account (e.g., `admin@ub.cm`).
2. In the **Firebase Console -> Firestore Database -> `users` collection**, click your user document and change `role` from `"STUDENT"` to `"ADMIN"`.
3. Refresh your site, log in, open the **Admin Panel**, and click **Sync Official UB Data to Firestore** once to populate all 13 Establishments, 82 Departments, Programmes, Guides, Announcements, Important Dates, and FAQs into Firestore.

---

## Local Development

Create `frontend/.env` using `frontend/.env.example`, paste your 6 `VITE_FIREBASE_*` values, and run:
```bash
cd frontend
npm run dev
```
