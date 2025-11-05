// firebase-config.js
// Import Firestore modules (bukan Realtime Database)
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCEGy59kKlnRrMAantlovzot8rCQbV09Ds",
    authDomain: "aplikasi-nilai-mahasiswa-e38f5.firebaseapp.com",
    projectId: "aplikasi-nilai-mahasiswa-e38f5",
    storageBucket: "aplikasi-nilai-mahasiswa-e38f5.firebasestorage.app",
    messagingSenderId: "185489277965",
    appId: "1:185489277965:web:1059a35126093f98cf8144",
    measurementId: "G-MGSJVVPYSK"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore (BUKAN getDatabase!)
const db = getFirestore(app);

// Export database untuk digunakan di file lain
export { db };