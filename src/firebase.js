import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBHmx1GvnPt9UPgrlqZF_YddB9mqpUnK0U",
  authDomain: "resume-builder-4866e.firebaseapp.com",
  projectId: "resume-builder-4866e",
  storageBucket: "resume-builder-4866e.firebasestorage.app",
  messagingSenderId: "537865603187",
  appId: "1:537865603187:web:27253dd388a0df3a828206"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);