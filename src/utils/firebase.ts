import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBXwf3gNNj82rCBRIDN6MVecGysUelXWl0",
  authDomain: "talent-ecosystem-cloud.firebaseapp.com",
  projectId: "talent-ecosystem-cloud",
  storageBucket: "talent-ecosystem-cloud.firebasestorage.app",
  messagingSenderId: "732092271728",
  appId: "1:732092271728:web:65dcdde2e139920b3238b5"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
