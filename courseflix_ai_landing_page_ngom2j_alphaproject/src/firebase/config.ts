// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore, enableIndexedDbPersistence } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD4InqJMolKSrDGuZuiePMrX1vs-8ed340",
  authDomain: "courseflix-ai.firebaseapp.com",
  projectId: "courseflix-ai",
  storageBucket: "courseflix-ai.firebasestorage.app",
  messagingSenderId: "111934506290",
  appId: "1:111934506290:web:71f749b411a1b06d8a832b",
  measurementId: "G-34ER39HZD7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Enable Firestore offline persistence to make the app more resilient to network issues.
enableIndexedDbPersistence(db)
  .catch((err) => {
    if (err.code == 'failed-precondition') {
      // This can happen if multiple tabs are open.
      console.warn("Firestore persistence failed: multiple tabs open.");
    } else if (err.code == 'unimplemented') {
      // The browser may not support all features required for persistence.
      console.warn("Firestore persistence is not supported in this browser.");
    }
  });

export { auth, db, storage, analytics };
export default app;
