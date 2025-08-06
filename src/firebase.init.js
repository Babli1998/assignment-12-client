// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    
  // apiKey: "AIzaSyBLaDGgiV6VH-plq6kKBaK6GhuToZGPc0c",
  // authDomain: "assignment-12-8c9e6.firebaseapp.com",
  // projectId: "assignment-12-8c9e6",
  // storageBucket: "assignment-12-8c9e6.firebasestorage.app",
  // messagingSenderId: "50839918601",
  // appId: "1:50839918601:web:aac2c74f8715f4ee0640d8"


 apiKey: import.meta.env.VITE_apiKey,
  authDomain: import.meta.env.VITE_authDomain,
  projectId: import.meta.env.VITE_projectId,
  storageBucket: import.meta.env.VITE_storageBucket,
  messagingSenderId: import.meta.env.VITE_messagingSenderId,
  appId: import.meta.env. VITE_appId

};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);