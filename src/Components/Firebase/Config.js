import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';

import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyAS_lthf88QySJQ7EJdyxisaEwlbLb2OY0",
  authDomain: "complaint-portal-46969.firebaseapp.com",
  projectId: "complaint-portal-46969",
  storageBucket: "complaint-portal-46969.firebasestorage.app",
  messagingSenderId: "143918128471",
  appId: "1:143918128471:web:157c139c63467d5ee4f212",
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

const auth = getAuth(); 
const firestoreDb = getFirestore(firebaseApp)

export { firebaseApp, auth, firestoreDb };

