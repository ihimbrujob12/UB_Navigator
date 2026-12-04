// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB_vTCGNaq5r2SyBzSMduYTV2uGzFZ5J9M",
  authDomain: "ub-student-guide.firebaseapp.com",
  projectId: "ub-student-guide",
  storageBucket: "ub-student-guide.firebasestorage.app",
  messagingSenderId: "630551265285",
  appId: "1:630551265285:web:ddc7d10f9e4be15a5edc6c",
  measurementId: "G-JD2YDJR28R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);