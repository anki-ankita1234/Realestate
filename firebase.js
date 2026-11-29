import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCPmgEzbJCc7KCmmsKIBaehyIwP5wSq_Wg",
  authDomain: "realestate-7d1f4.firebaseapp.com",
  projectId: "realestate-7d1f4",
  storageBucket: "realestate-7d1f4.firebasestorage.app",
  messagingSenderId: "1088972666858",
  appId: "1:1088972666858:web:95c99f199f2d0d0c16e493",
  measurementId: "G-H72R0WJYDZ"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);