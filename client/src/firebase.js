// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCB79SUFGCdIF4mWJoRyQv8zy6xi4oj_ts",
  authDomain: "employee-management-syst-a4224.firebaseapp.com",
  projectId: "employee-management-syst-a4224",
  storageBucket: "employee-management-syst-a4224.firebasestorage.app",
  messagingSenderId: "24006622171",
  appId: "1:24006622171:web:0d3cd5d5900b99389ac5fe",
  measurementId: "G-DCQF89HNEC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
