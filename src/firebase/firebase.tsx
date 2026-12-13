import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Configuracion de nuestro proyecto de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDnl04VBeNk0HeWiXZgG1vPfq1bRghr3FY",
  authDomain: "control-de-asistencia-ef343.firebaseapp.com",
  projectId: "control-de-asistencia-ef343",
  storageBucket: "control-de-asistencia-ef343.firebasestorage.app",
  messagingSenderId: "357142419533",
  appId: "1:357142419533:web:7c16a3536b2b55eac86404",
  measurementId: "G-ZXJN00VJER"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
