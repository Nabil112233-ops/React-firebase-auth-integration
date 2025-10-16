// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAd9LBDUtGWK1vPW8Y3oZp2lhzr27JTMJc",
  authDomain: "react-firebase-auth-4ca67.firebaseapp.com",
  projectId: "react-firebase-auth-4ca67",
  storageBucket: "react-firebase-auth-4ca67.firebasestorage.app",
  messagingSenderId: "892651276301",
  appId: "1:892651276301:web:e9f46afa35f70734712d44"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
