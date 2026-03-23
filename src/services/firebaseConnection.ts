
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";



const firebaseConfig = {
  apiKey: "AIzaSyCHe4gXwfv874M8X1bgZmZEatlHCPw1Z1M",
  authDomain: "webcarros-72214.firebaseapp.com",
  projectId: "webcarros-72214",
  storageBucket: "webcarros-72214.firebasestorage.app",
  messagingSenderId: "518761382229",
  appId: "1:518761382229:web:53c8387832c14c29ed6fdc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage };


