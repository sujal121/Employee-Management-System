// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyBRMW45cCfEN-E_Kmk3ZxRox2d2jvqW_QQ",
//   authDomain: "ems9-1ef1f.firebaseapp.com",
//   projectId: "ems9-1ef1f",
//   storageBucket: "ems9-1ef1f.firebasestorage.app",
//   messagingSenderId: "877725783198",
//   appId: "1:877725783198:web:9fc8f6518b85d64246178f"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

// // We are connecting our app with db 
// export const db = getFirestore(app)


import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "ems9-1ef1f.firebaseapp.com",
  projectId: "ems9-1ef1f",
  storageBucket: "ems9-1ef1f.firebasestorage.app",
  messagingSenderId: "877725783198",
  appId: "1:877725783198:web:9fc8f6518b85d64246178f"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);