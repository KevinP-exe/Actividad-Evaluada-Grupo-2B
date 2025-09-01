import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  // Aquí van tus credenciales de Firebase
  apiKey: "AIzaSyAZcr4fKlfTEiROxSwztA8s3ron-R19ESk",
  authDomain: "practica-firebase-codigo-db452.firebaseapp.com",
  projectId: "practica-firebase-codigo-db452",
  storageBucket: "practica-firebase-codigo-db452.firebasestorage.app",
  messagingSenderId: "108315117336",
  appId: "1:108315117336:web:255fc5333f23538da9406d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with AsyncStorage persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

// Initialize Firestore
const db = getFirestore(app);

export { auth, db };
export default app;