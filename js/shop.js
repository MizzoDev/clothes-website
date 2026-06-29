/*==========================================
VELORA | SHOP PAGE JS
==========================================*/

/* PRODUCTS DATABASE (same idea as homepage) */

const products = [

{
id:1,
name:"Essential Oversized Tee",
category:"T-Shirt",
price:39.99,
image:"https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800"
},

{
id:2,
name:"Premium Hoodie",
category:"Hoodie",
price:79.99,
image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800"
},

{
id:3,
name:"Heavy Knit Sweater",
category:"Sweater",
price:69.99,
image:"https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800"
},

{
id:4,
name:"Minimal Black Tee",
category:"T-Shirt",
price:34.99,
image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800"
},

{
id:5,
name:"Street Hoodie Pro",
category:"Hoodie",
price:89.99,
image:"https://images.unsplash.com/photo-1520975916090-3105956dac38?w=800"
},

{
id:6,
name:"Winter Sweater Classic",
category:"Sweater",
price:74.99,
image:"https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800"
}

];

/*==========================================
DOM ELEMENTS
==========================================*/

const container = document.getElementById("shopProducts");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortProducts");

let filteredProducts = [...products];

/*==========================================
RENDER PRODUCTS
==========================================*/

function renderProducts(list){

container.innerHTML = "";

list.forEach(product => {

container.innerHTML += `
<div class="product-card" onclick="goToProduct(${product.id})">

<div class="product-image">

<img src="${product.image}" alt="${product.name}">

</div>

<div class="product-info">

<p class="product-category">
${product.category}
</p>

<h3 class="product-title">
${product.name}
</h3>

<div class="price-box">
<span class="price">
$${product.price}
</span>
</div>

<button class="add-cart"
onclick="event.stopPropagation(); addToCart(${product.id})">
Add To Cart
</button>

</div>

</div>
`;

});

}

renderProducts(products);

/*==========================================
SEARCH FUNCTION
==========================================*/

searchInput.addEventListener("input", (e)=>{

const value = e.target.value.toLowerCase();

filteredProducts = products.filter(p =>
p.name.toLowerCase().includes(value)
);

applyFilters();

});

/*==========================================
CATEGORY FILTER
==========================================*/

categoryFilter.addEventListener("change", ()=>{

applyFilters();

});

/*==========================================
SORT FUNCTION
==========================================*/

sortSelect.addEventListener("change", ()=>{

applyFilters();

});

/*==========================================
APPLY ALL FILTERS
==========================================*/

function applyFilters(){

let result = [...products];

/* category */
const category = categoryFilter.value;

if(category !== "all"){
result = result.filter(p => p.category === category);
}

/* search */
const search = searchInput.value.toLowerCase();

if(search){
result = result.filter(p =>
p.name.toLowerCase().includes(search)
);
}

/* sort */
const sort = sortSelect.value;

if(sort === "low-high"){
result.sort((a,b)=>a.price-b.price);
}

if(sort === "high-low"){
result.sort((a,b)=>b.price-a.price);
}

renderProducts(result);

}

/*==========================================
GO TO PRODUCT PAGE
==========================================*/

function goToProduct(id){

window.location.href = `product.html?id=${id}`;

}

/*==========================================
ADD TO CART
==========================================*/

function addToCart(id){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const product = products.find(p => p.id === id);

const existing = cart.find(item => item.id === id);

if(existing){
existing.quantity++;
}else{
cart.push({
...product,
quantity:1
});
}

localStorage.setItem("cart", JSON.stringify(cart));

alert(product.name + " added to cart!");

}