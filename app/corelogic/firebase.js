// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from 'firebase/firestore';

// const db = getFirestore(app);

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDBI1n3g4MmTINenZDaymmGn2B2JheMnb8",
  authDomain: "resta-n.firebaseapp.com",
  projectId: "resta-n",
  storageBucket: "resta-n.firebasestorage.app",
  messagingSenderId: "485675625408",
  appId: "1:485675625408:web:9f6a6d39414a2e5b0d7625"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
// export { db };