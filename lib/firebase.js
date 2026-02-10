import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCrXWNUsKXbKS8OylETpTcnVWPEEXReZbU",
  authDomain: "fertilizer-optimizer-fa110.firebaseapp.com",
  projectId: "fertilizer-optimizer-fa110",
  storageBucket: "fertilizer-optimizer-fa110.firebasestorage.app",
  messagingSenderId: "1074463077800",
  appId: "1:1074463077800:web:82fdc43cea021211ff599d",
  measurementId: "G-LV9QESJNKJ"
};

// Prevents re-initialization error
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
