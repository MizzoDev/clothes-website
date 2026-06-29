/*==========================================
VELORA | app.js
Homepage
==========================================*/

const products = [

{
id:1,
name:"Essential Oversized Tee",
category:"T-Shirt",
price:39.99,
oldPrice:49.99,
image:"https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800",
badge:"New",
rating:5
},

{
id:2,
name:"Premium Hoodie",
category:"Hoodie",
price:79.99,
oldPrice:99.99,
image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
badge:"Best Seller",
rating:5
},

{
id:3,
name:"Heavy Knit Sweater",
category:"Sweater",
price:69.99,
oldPrice:89.99,
image:"https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800",
badge:"Hot",
rating:4
},

{
id:4,
name:"Minimal Black Tee",
category:"T-Shirt",
price:34.99,
oldPrice:44.99,
image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800",
badge:"Sale",
rating:5
}

];

const container = document.getElementById("product-container");

function renderProducts(){

container.innerHTML="";

products.forEach(product=>{

container.innerHTML += `

<div class="product-card">

<div class="product-image">

<img src="${product.image}" alt="${product.name}">

<div class="badge">
${product.badge}
</div>

<div class="product-icons">

<i class="fas fa-heart"></i>

<i class="fas fa-eye"
onclick="viewProduct(${product.id})"></i>

</div>

</div>

<div class="product-info">

<p class="product-category">
${product.category}
</p>

<h3 class="product-title">
${product.name}
</h3>

<div class="stars">
${getStars(product.rating)}
</div>

<div class="price-box">

<span class="price">
$${product.price}
</span>

<span class="old-price">
$${product.oldPrice}
</span>

</div>

<button
class="add-cart"
onclick="addToCart(${product.id})">
Add To Cart
</button>

</div>

</div>

`;

});

}

renderProducts();

/*==========================================
Stars
==========================================*/

function getStars(rating){

let stars="";

for(let i=1;i<=5;i++){

if(i<=rating){

stars+="<i class='fas fa-star'></i>";

}else{

stars+="<i class='far fa-star'></i>";

}

}

return stars;

}

/*==========================================
View Product
==========================================*/

function viewProduct(id){

window.location.href=`product.html?id=${id}`;

}

/*==========================================
Cart
==========================================*/

function addToCart(id){

let cart=JSON.parse(localStorage.getItem("cart")) || [];

const product=products.find(p=>p.id===id);

const existing=cart.find(item=>item.id===id);

if(existing){

existing.quantity++;

}else{

cart.push({

...product,

quantity:1

});

}

localStorage.setItem("cart",JSON.stringify(cart));

updateCartCount();

alert(product.name+" added to cart!");

}

/*==========================================
Navbar Cart Counter
==========================================*/

function updateCartCount(){

const cart=JSON.parse(localStorage.getItem("cart")) || [];

const total=cart.reduce((sum,item)=>sum+item.quantity,0);

let icon=document.querySelector(".fa-shopping-bag");

if(!icon) return;

let badge=document.querySelector(".cart-count");

if(!badge){

badge=document.createElement("span");

badge.classList.add("cart-count");

icon.parentElement.style.position="relative";

icon.parentElement.appendChild(badge);

}

badge.innerText=total;

}

updateCartCount();

/*==========================================
Newsletter
==========================================*/

const subscribeBtn=document.querySelector(".newsletter button");

if(subscribeBtn){

subscribeBtn.addEventListener("click",()=>{

const email=document.querySelector(".newsletter input").value;

if(email===""){

alert("Please enter your email.");

return;

}

alert("Welcome to VELORA!");

document.querySelector(".newsletter input").value="";

});

}

/*==========================================
Navbar Shadow
==========================================*/

window.addEventListener("scroll",()=>{

const header=document.querySelector("header");

if(window.scrollY>50){

header.style.boxShadow="0 10px 30px rgba(0,0,0,.12)";

}else{

header.style.boxShadow="0 5px 20px rgba(0,0,0,.05)";

}

});