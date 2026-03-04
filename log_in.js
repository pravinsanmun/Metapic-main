import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, addDoc, collection } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyB2ci-XoKo-pOez9OTAUCZlo5aYvyzkdjQ",
    authDomain: "edukeens-e5226.firebaseapp.com",
    projectId: "edukeens-e5226",
    storageBucket: "edukeens-e5226.appspot.com",
    messagingSenderId: "160226942880",
    appId: "1:160226942880:web:44ad64a906bc88620f0ec5",
    measurementId: "G-K3921V09HK"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Ensure DOM is loaded before accessing elements
// document.addEventListener("DOMContentLoaded", function() {
    const form1 = document.getElementById('registration');
    
    let signInUser = evt => {
        evt.preventDefault();
        const emailInput = document.getElementById('email1').value;
        const passwordInput = document.getElementById('PassWord1').value;

        signInWithEmailAndPassword(auth,emailInput,passwordInput)
        .then((Credentials) => {
            console.log(Credentials);
            alert("login successfully")
            // Handle successful sign-in
            window.location.href = "index.html"
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            // Handle errors
            console.error(errorCode, errorMessage);
        });
    }

    form1.addEventListener('submit', signInUser);
// });