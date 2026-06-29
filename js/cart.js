/*==========================================
VELORA | CART SYSTEM
==========================================*/

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("cart-container");
const totalPriceEl = document.getElementById("totalPrice");

/*==========================================
RENDER CART
==========================================*/

function renderCart(){

container.innerHTML = "";

if(cart.length === 0){
container.innerHTML = "<h3>Your cart is empty</h3>";
totalPriceEl.innerText = "$0.00";
return;
}

cart.forEach((item, index)=>{

container.innerHTML += `
<div class="cart-item">

<img src="${item.image}" alt="">

<div class="cart-info">

<h3>${item.name}</h3>
<p>Size: ${item.size || "M"}</p>
<p>$${item.price}</p>

</div>

<div class="cart-actions">

<button onclick="changeQty(${index}, -1)">-</button>

<span>${item.quantity}</span>

<button onclick="changeQty(${index}, 1)">+</button>

<button class="remove-btn"
onclick="removeItem(${index})">
X
</button>

</div>

</div>
`;

});

updateTotal();

}

renderCart();

/*==========================================
CHANGE QUANTITY
==========================================*/

function changeQty(index, value){

cart[index].quantity += value;

if(cart[index].quantity < 1){
cart[index].quantity = 1;
}

saveCart();
renderCart();

}

/*==========================================
REMOVE ITEM
==========================================*/

function removeItem(index){

cart.splice(index, 1);

saveCart();
renderCart();

}

/*==========================================
TOTAL PRICE
==========================================*/

function updateTotal(){

let total = 0;

cart.forEach(item=>{
total += item.price * item.quantity;
});

totalPriceEl.innerText = "$" + total.toFixed(2);

}

/*==========================================
SAVE CART
==========================================*/

function saveCart(){

localStorage.setItem("cart", JSON.stringify(cart));

}