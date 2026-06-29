/*==========================================
VELORA | CHECKOUT SYSTEM
==========================================*/

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const summary = document.getElementById("orderSummary");
const totalEl = document.getElementById("finalTotal");

/* RENDER SUMMARY */

function renderSummary(){

summary.innerHTML = "";

let total = 0;

cart.forEach(item=>{

total += item.price * item.quantity;

summary.innerHTML += `
<div class="order-item">
<span>${item.name} x${item.quantity}</span>
<span>$${(item.price * item.quantity).toFixed(2)}</span>
</div>
`;

});

totalEl.innerText = "$" + total.toFixed(2);

}

renderSummary();

/* PLACE ORDER */

function placeOrder(){

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const address = document.getElementById("address").value;
const city = document.getElementById("city").value;
const phone = document.getElementById("phone").value;

if(!name || !email || !address || !city || !phone){
alert("Please fill all fields");
return;
}

if(cart.length === 0){
alert("Your cart is empty");
return;
}

alert("Order placed successfully! 🎉");

localStorage.removeItem("cart");

window.location.href = "index.html";

}

/* expose */
window.placeOrder = placeOrder;