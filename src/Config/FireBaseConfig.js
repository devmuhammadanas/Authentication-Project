// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBJL6TdLO9qEmgcL3_XX1Nru62ApbH_JNM",
  authDomain: "anas1-74c04.firebaseapp.com",
  projectId: "anas1-74c04",
  storageBucket: "anas1-74c04.firebasestorage.app",
  messagingSenderId: "145110503342",
  appId: "1:145110503342:web:54b10f461f56c7fdeb023f",
  measurementId: "G-3EQLEBHCY1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app)
const firestore = getFirestore(app)

export {analytics , auth, firestore}