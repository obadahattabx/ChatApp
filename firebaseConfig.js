// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore, collection } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyABpdRyHMY6g9u2LD0gu5DHb79cMzZ4GdA",
  authDomain: "fir-chat-11939.firebaseapp.com",
  projectId: "fir-chat-11939",
  storageBucket: "fir-chat-11939.firebasestorage.app",
  messagingSenderId: "165824631616",
  appId: "1:165824631616:web:c5c9de81659966857d20a5",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);
export const userRef = collection(db, "users");
export const roomRef = collection(db, "rooms");
