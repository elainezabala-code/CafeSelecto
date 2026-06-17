// Firebase configuration
// Reemplaza estos valores con tu propia configuración de Firebase.
const firebaseConfig = {
    apiKey: "TU_API_KEY",
    authDomain: "TU_AUTH_DOMAIN",
    projectId: "TU_PROJECT_ID",
    storageBucket: "TU_STORAGE_BUCKET",
    messagingSenderId: "TU_MESSAGING_SENDER_ID",
    appId: "TU_APP_ID"
};

// Referencias globales para app.js
let auth = null;
let db = null;

if (typeof firebase !== 'undefined') {
    try {
        // Inicializa Firebase
        firebase.initializeApp(firebaseConfig);
        auth = firebase.auth();
        db = firebase.firestore();
    } catch (e) {
        console.error("Error al inicializar Firebase:", e);
    }
} else {
    console.warn("Firebase SDK no está cargado. Se utilizarán fallbacks locales.");
}

