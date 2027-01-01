import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAVKY-PZgM0qpADMlZTbqRy_fZy2L0h_uQ",
  authDomain: "mono-ecommerce-1065e.firebaseapp.com",
  projectId: "mono-ecommerce-1065e",
  storageBucket: "mono-ecommerce-1065e.firebasestorage.app",
  messagingSenderId: "809647540408",
  appId: "1:809647540408:web:e17ce4d52925c9044f4c4d",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
const auth = getAuth(app);

// Export authentication
export { auth };
