import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration for A3 Brownies
const firebaseConfig = {
  apiKey: "AIzaSyBr5YBfzVJgA1ucgLZZKSNFLqJJXzdkaRM",
  authDomain: "a3-brownie.firebaseapp.com",
  projectId: "a3-brownie",
  storageBucket: "a3-brownie.firebasestorage.app",
  messagingSenderId: "865365251723",
  appId: "1:865365251723:web:54d8bab06ea0717a55a68e",
  measurementId: "G-WN98Y00X62"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services with error handling
let auth, db;
try {
  auth = getAuth(app);
  db = getFirestore(app);
} catch (error) {
  console.warn('Firebase services initialization warning:', error);
  // Services will be undefined if initialization fails
}

export { auth, db };
export default app;
