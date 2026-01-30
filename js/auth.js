import { auth } from "./firebase.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

window.register = function () {
  const email = email.value;
  const password = password.value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      console.log("User Registered");
      alert("Registered Successfully");
    })
    .catch(err => console.error(err));
};

window.login = function () {
  signInWithEmailAndPassword(auth, email.value, password.value)
    .then(() => {
      console.log("Login Success");
      window.location = "dashboard.html";
    })
    .catch(err => alert(err.message));
};
