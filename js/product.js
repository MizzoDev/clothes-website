/*==========================================
VELORA | PRODUCT PAGE JS
==========================================*/

/* SAME PRODUCTS DATABASE (must match other pages) */

const products = [

{
id:1,
name:"Essential Oversized Tee",
category:"T-Shirt",
price:39.99,
images:[
"https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800",
"https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=801",
"https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=802"
]
},

{
id:2,
name:"Premium Hoodie",
category:"Hoodie",
price:79.99,
images:[
"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=801",
"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=802"
]
},

{
id:3,
name:"Heavy Knit Sweater",
category:"Sweater",
price:69.99,
images:[
"https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800",
"https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=801",
"https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=802"
]
},

{
id:4,
name:"Minimal Black Tee",
category:"T-Shirt",
price:34.99,
images:[
"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800",
"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=801",
"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=802"
]
}

];

/*==========================================
GET PRODUCT ID FROM URL
==========================================*/

const urlParams = new URLSearchParams(window.location.search);
const productId = parseInt(urlParams.get("id"));

let product = products.find(p => p.id === productId);

/* fallback */
if(!product){
product = products[0];
}

/*==========================================
LOAD PRODUCT DATA
==========================================*/

const mainImage = document.getElementById("mainImage");
const nameEl = document.getElementById("productName");
const categoryEl = document.getElementById("productCategory");
const priceEl = document.getElementById("productPrice");
const thumbs = document.querySelectorAll(".thumbs img");

let quantity = 1;
let selectedSize = "M";

/* SET DATA */

nameEl.innerText = product.name;
categoryEl.innerText = product.category;
priceEl.innerText = "$" + product.price;

mainImage.src = product.images[0];

/* thumbs */

thumbs.forEach((img, index)=>{
img.src = product.images[index] || product.images[0];

img.addEventListener("click", ()=>{
mainImage.src = img.src;
});
});

/*==========================================
SIZE SELECT
==========================================*/

function selectSize(el){

document.querySelectorAll(".size-options span")
.forEach(s => s.style.background = "transparent");

el.style.background = "#000";
el.style.color = "#fff";

selectedSize = el.innerText;
}

/*==========================================
QUANTITY
==========================================*/

function changeQty(value){

quantity += value;

if(quantity < 1) quantity = 1;

document.getElementById("qty").innerText = quantity;

}

/*==========================================
ADD TO CART
==========================================*/

function addToCart(){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const item = {
id: product.id,
name: product.name,
price: product.price,
image: product.images[0],
size: selectedSize,
quantity: quantity
};

const existing = cart.find(p =>
p.id === item.id && p.size === item.size
);

if(existing){
existing.quantity += quantity;
}else{
cart.push(item);
}

localStorage.setItem("cart", JSON.stringify(cart));

alert(product.name + " added to cart!");
}

/* expose functions */
window.selectSize = selectSize;
window.changeQty = changeQty;
window.addToCart = addToCart;