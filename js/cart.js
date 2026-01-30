import { db } from "./firebase.js";
import { addDoc, collection } from
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const cartDiv = document.getElementById("cart");
const cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.forEach(item => {
  cartDiv.innerHTML += `<p>${item.name} - ₹${item.price}</p>`;
});

window.placeOrder = async () => {
  await addDoc(collection(db, "orders"), {
    items: cart,
    status: "Placed"
  });

  localStorage.removeItem("cart");
  console.log("Order Placed");
  alert("Order Placed Successfully");
  window.location = "dashboard.html";
};
