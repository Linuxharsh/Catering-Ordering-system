import { db } from "./firebase.js";
import {
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

window.addProduct = async () => {
  await addDoc(collection(db, "products"), {
    name: name.value,
    price: price.value
  });
  console.log("Product Added");
  alert("Product Added Successfully");
};

const productsDiv = document.getElementById("products");

if (productsDiv) {
  const snapshot = await getDocs(collection(db, "products"));
  snapshot.forEach(doc => {
    const p = doc.data();
    productsDiv.innerHTML += `
      <div class="card">
        <h4>${p.name}</h4>
        <p>₹${p.price}</p>
        <button onclick="addToCart('${p.name}', '${p.price}')">Add to Cart</button>
      </div>
    `;
  });
}

window.addToCart = function (name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  console.log("Added to cart");
  alert("Added to Cart");
};
