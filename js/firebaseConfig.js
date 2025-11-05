// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, orderBy, query } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

// Your web app's Firebase configuration
 const firebaseConfig = {
    apiKey: "AIzaSyAiwyzmVMhjkQ35_P4V0gHtvEaBVCuEXRY",
    authDomain: "input-nilai-mahasiswa-5d7d4.firebaseapp.com",
    projectId: "input-nilai-mahasiswa-5d7d4",
    storageBucket: "input-nilai-mahasiswa-5d7d4.firebasestorage.app",
    messagingSenderId: "545705377851",
    appId: "1:545705377851:web:e9f866c4e181fa23c59c1e",
    measurementId: "G-0N57HR09GS"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore
const db = getFirestore(app);

// Export untuk digunakan di file lain
export { db, collection, addDoc, getDocs, orderBy, query };