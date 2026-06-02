import { products } from "./data.js";
import "./style.css";

const app = document.querySelector("#app");

let cart = JSON.parse(localStorage.getItem("stylehub-cart")) || [];
let searchText = "";
let selectedCategory = "All";

function saveCart() {
  localStorage.setItem("stylehub-cart", JSON.stringify(cart));
}

function cartCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function layout(content) {
  app.innerHTML = `
    <header class="navbar">
      <a href="#/" class="logo">Style<span>Hub</span></a>

      <nav>
        <a href="#/">Home</a>
        <a href="#/shop">Shop</a>
        <a href="#/cart">Cart (${cartCount()})</a>
      </nav>
    </header>

    <main>
      ${content}
    </main>

    <footer>
      <p>© 2026 StyleHub. Premium Fashion Store.</p>
    </footer>
  `;
}

function homePage() {
  layout(`
    <section class="hero">
      <div class="hero-content">
        <p class="tag">New Collection 2026</p>
        <h1>Upgrade Your Style With Premium Fashion</h1>
        <p>Discover modern outfits, accessories, shoes, and everyday essentials.</p>
        <a href="#/shop" class="btn">Shop Now</a>
      </div>
    </section>

    <section class="features">
      <article>
        <h3>Fast Delivery</h3>
        <p>Quick and safe delivery on all orders.</p>
      </article>
      <article>
        <h3>Premium Quality</h3>
        <p>Handpicked fashion products.</p>
      </article>
      <article>
        <h3>Best Prices</h3>
        <p>Trendy fashion at affordable prices.</p>
      </article>
    </section>
  `);
}

function shopPage() {
  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  layout(`
    <section class="shop-header">
      <h1>Shop Collection</h1>
      <p>Search and filter your favorite fashion products.</p>

      <div class="controls">
        <input id="searchInput" type="search" placeholder="Search products..." value="${searchText}">
        
        <select id="categorySelect">
          ${categories.map(category => `
            <option value="${category}" ${category === selectedCategory ? "selected" : ""}>
              ${category}
            </option>
          `).join("")}
        </select>
      </div>
    </section>

    <section class="grid">
      ${filteredProducts.length ? filteredProducts.map(productCard).join("") : `
        <p class="empty">No products found.</p>
      `}
    </section>
  `);

  document.querySelector("#searchInput").addEventListener("input", e => {
    searchText = e.target.value;
    shopPage();
  });

  document.querySelector("#categorySelect").addEventListener("change", e => {
    selectedCategory = e.target.value;
    shopPage();
  });
}

function productCard(product) {
  return `
    <article class="card">
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <div class="card-body">
        <p class="category">${product.category}</p>
        <h2>${product.name}</h2>
        <p class="price">₹${product.price}</p>
        <a href="#/product/${product.id}" class="btn small">View Details</a>
      </div>
    </article>
  `;
}

function productPage(id) {
  const product = products.find(p => p.id === Number(id));

  if (!product) {
    layout(`
      <section class="not-found">
        <h1>Product Not Found</h1>
        <a href="#/shop" class="btn">Back to Shop</a>
      </section>
    `);
    return;
  }

  layout(`
    <section class="product-details">
      <img src="${product.image}" alt="${product.name}">

      <div>
        <p class="category">${product.category}</p>
        <h1>${product.name}</h1>
        <p>${product.description}</p>
        <h2>₹${product.price}</h2>

        <button id="addToCartBtn" class="btn">Add to Cart</button>
      </div>
    </section>
  `);

  document.querySelector("#addToCartBtn").addEventListener("click", () => {
    addToCart(product.id);
  });
}

function addToCart(productId) {
  const item = cart.find(product => product.id === productId);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart();
  location.hash = "#/cart";
}

function cartPage() {
  const cartProducts = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    return { ...product, quantity: item.quantity };
  });

  const total = cartProducts.reduce((sum, item) => sum + item.price * item.quantity, 0);

  layout(`
    <section class="cart">
      <h1>Your Cart</h1>

      ${cartProducts.length ? `
        <div class="cart-list">
          ${cartProducts.map(item => `
            <article class="cart-item">
              <img src="${item.image}" alt="${item.name}">
              <div>
                <h2>${item.name}</h2>
                <p>₹${item.price} × ${item.quantity}</p>
                <strong>Subtotal: ₹${item.price * item.quantity}</strong>
              </div>
              <button data-id="${item.id}" class="remove-btn">Remove</button>
            </article>
          `).join("")}
        </div>

        <div class="cart-total">
          <h2>Total: ₹${total}</h2>
          <button class="btn">Checkout</button>
        </div>
      ` : `
        <p class="empty">Your cart is empty.</p>
        <a href="#/shop" class="btn">Start Shopping</a>
      `}
    </section>
  `);

  document.querySelectorAll(".remove-btn").forEach(button => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);
      cart = cart.filter(item => item.id !== id);
      saveCart();
      cartPage();
    });
  });
}

function router() {
  const route = location.hash || "#/";

  if (route === "#/") homePage();
  else if (route === "#/shop") shopPage();
  else if (route.startsWith("#/product/")) productPage(route.split("/")[2]);
  else if (route === "#/cart") cartPage();
  else homePage();
}

window.addEventListener("hashchange", router);
window.addEventListener("load", router);