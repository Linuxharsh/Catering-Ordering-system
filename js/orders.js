import { db } from "./firebase.js";
import { collection, getDocs } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const ordersDiv = document.getElementById("orders");

const snapshot = await getDocs(collection(db, "orders"));
snapshot.forEach(doc => {
  ordersDiv.innerHTML += `<p>Order Status: ${doc.data().status}</p>`;
});
