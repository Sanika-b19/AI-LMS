// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import {getAuth, GoogleAuthProvider} from "firebase/auth"
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY ,
  authDomain: "loginvirtualcourses-50a4f.firebaseapp.com",
  projectId: "loginvirtualcourses-50a4f",
  storageBucket: "loginvirtualcourses-50a4f.firebasestorage.app",
  messagingSenderId: "76381006483",
  appId: "1:76381006483:web:d1578118e0db44c8223b66"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const provider = new GoogleAuthProvider()
export {auth,provider}






// import {getAuth, GoogleAuthProvider} from "firebase/auth"
// import { initializeApp } from "firebase/app";
// const firebaseConfig = {
//   apiKey: import.meta.env.VITE_FIREBASE_APIKEY ,
//   authDomain: "loginlms-a7ea1.firebaseapp.com",
//   projectId: "loginlms-a7ea1",
//   storageBucket: "loginlms-a7ea1.firebasestorage.app",
//   messagingSenderId: "665916718747",
//   appId: "1:665916718747:web:16dbe0bfe5aeeface0903e"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app)
// const provider = new GoogleAuthProvider()
// export {auth,provider}