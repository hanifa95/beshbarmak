// Firebase core
import { initializeApp } from "firebase/app";

// Auth
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Analytics (опционально)
import { getAnalytics } from "firebase/analytics";

// Конфигурация Firebase
const firebaseConfig = {
  apiKey: "AIzaSyB4crTlGugDHrVjItuOgaCvkF0pkwLfrw4",
  authDomain: "onee-5efcf.firebaseapp.com",
  projectId: "onee-5efcf",
  storageBucket: "onee-5efcf.firebasestorage.app",
  messagingSenderId: "891893012536",
  appId: "1:891893012536:web:0f65e1e4db0302e8e62ecd",
  measurementId: "G-XGTD6SLRVG"
};

// Инициализация Firebase
const app = initializeApp(firebaseConfig);

// Инициализация сервисов
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Analytics (можно удалить, если не нужен)
export const analytics = getAnalytics(app);