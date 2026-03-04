// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-analytics.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-auth.js";
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyB2ci-XoKo-pOez9OTAUCZlo5aYvyzkdjQ",
    authDomain: "edukeens-e5226.firebaseapp.com",
    projectId: "edukeens-e5226",
    storageBucket: "edukeens-e5226.appspot.com",
    messagingSenderId: "160226942880",
    appId: "1:160226942880:web:44ad64a906bc88620f0ec5",
    measurementId: "G-K3921V09HK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth();


// Get the form element
const form = document.getElementById('registerForm');

let RegisterUser = evt => {
    evt.preventDefault();
    const emailInput = document.getElementById('email').value;
    const passwordInput = document.getElementById('PassWord').value;
    createUserWithEmailAndPassword(auth, emailInput, passwordInput)
        .then((Credentials) => {
            set(ref(db, 'UsersAuthList/' + credentials.user.uid), {
                username: usernameInp.value
            })
            // Signed in
            alert("User registered successfully!");
            const user = Credentials.user;
            alert(user);
            
            
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            // Handle errors
            console.error(errorCode, errorMessage);
            alert(errorCode, errorMessage)
        });
}

// Add submit event listener to the form
form.addEventListener('submit', RegisterUser);