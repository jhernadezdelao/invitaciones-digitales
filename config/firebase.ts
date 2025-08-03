// /Users/juanhernandez/react/invitaciones-digitales/config/firebase.ts

// 1. Ve a la consola de Firebase (https://console.firebase.google.com/) y crea un proyecto.
// 2. En la configuración de tu proyecto, añade una nueva aplicación web.
// 3. Firebase te dará un objeto de configuración. Pégalo aquí.

 import { initializeApp } from "firebase/app";
 import { getFirestore } from "firebase/firestore";

 const firebaseConfig = {
  apiKey: "AIzaSyBlEz-xvL40lmofrE_XFH2SJhReDGc610M",
  authDomain: "react-aviva.firebaseapp.com",
  projectId: "react-aviva",
  storageBucket: "react-aviva.firebasestorage.app",
  messagingSenderId: "156215846844",
  appId: "1:156215846844:web:8406e178ad1542cac0adb9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };


// Descomenta el código de arriba y reemplaza los valores cuando tengas tu configuración.
