(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const d of r.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function e(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(o){if(o.ep)return;o.ep=!0;const r=e(o);fetch(o.href,r)}})();const l=[{id:1,name:"Classic Denim Jacket",price:1999,category:"Men",image:"https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=600&q=80",description:"Premium denim jacket perfect for casual and streetwear outfits."},{id:2,name:"Elegant Summer Dress",price:2499,category:"Women",image:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80",description:"Lightweight and stylish summer dress for parties and outings."},{id:3,name:"White Sneakers",price:1799,category:"Shoes",image:"https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80",description:"Comfortable white sneakers for everyday fashion."},{id:4,name:"Luxury Handbag",price:2999,category:"Accessories",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80",description:"Stylish handbag designed for premium fashion lovers."},{id:5,name:"Oversized Hoodie",price:1599,category:"Men",image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",description:"Soft oversized hoodie for a modern streetwear look."},{id:6,name:"Trendy Sunglasses",price:799,category:"Accessories",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",description:"UV-protected sunglasses with a premium design."}],y=document.querySelector("#app");let i=JSON.parse(localStorage.getItem("stylehub-cart"))||[],p="",n="All";function f(){localStorage.setItem("stylehub-cart",JSON.stringify(i))}function v(){return i.reduce((t,a)=>t+a.quantity,0)}function c(t){y.innerHTML=`
    <header class="navbar">
      <a href="#/" class="logo">Style<span>Hub</span></a>

      <nav>
        <a href="#/">Home</a>
        <a href="#/shop">Shop</a>
        <a href="#/cart">Cart (${v()})</a>
      </nav>
    </header>

    <main>
      ${t}
    </main>

    <footer>
      <p>© 2026 StyleHub. Premium Fashion Store.</p>
    </footer>
  `}function h(){c(`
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
  `)}function u(){const t=["All",...new Set(l.map(e=>e.category))],a=l.filter(e=>{const s=e.name.toLowerCase().includes(p.toLowerCase()),o=n==="All"||e.category===n;return s&&o});c(`
    <section class="shop-header">
      <h1>Shop Collection</h1>
      <p>Search and filter your favorite fashion products.</p>

      <div class="controls">
        <input id="searchInput" type="search" placeholder="Search products..." value="${p}">
        
        <select id="categorySelect">
          ${t.map(e=>`
            <option value="${e}" ${e===n?"selected":""}>
              ${e}
            </option>
          `).join("")}
        </select>
      </div>
    </section>

    <section class="grid">
      ${a.length?a.map(S).join(""):`
        <p class="empty">No products found.</p>
      `}
    </section>
  `),document.querySelector("#searchInput").addEventListener("input",e=>{p=e.target.value,u()}),document.querySelector("#categorySelect").addEventListener("change",e=>{n=e.target.value,u()})}function S(t){return`
    <article class="card">
      <img src="${t.image}" alt="${t.name}" loading="lazy">
      <div class="card-body">
        <p class="category">${t.category}</p>
        <h2>${t.name}</h2>
        <p class="price">₹${t.price}</p>
        <a href="#/product/${t.id}" class="btn small">View Details</a>
      </div>
    </article>
  `}function b(t){const a=l.find(e=>e.id===Number(t));if(!a){c(`
      <section class="not-found">
        <h1>Product Not Found</h1>
        <a href="#/shop" class="btn">Back to Shop</a>
      </section>
    `);return}c(`
    <section class="product-details">
      <img src="${a.image}" alt="${a.name}">

      <div>
        <p class="category">${a.category}</p>
        <h1>${a.name}</h1>
        <p>${a.description}</p>
        <h2>₹${a.price}</h2>

        <button id="addToCartBtn" class="btn">Add to Cart</button>
      </div>
    </section>
  `),document.querySelector("#addToCartBtn").addEventListener("click",()=>{$(a.id)})}function $(t){const a=i.find(e=>e.id===t);a?a.quantity++:i.push({id:t,quantity:1}),f(),location.hash="#/cart"}function m(){const t=i.map(e=>({...l.find(o=>o.id===e.id),quantity:e.quantity})),a=t.reduce((e,s)=>e+s.price*s.quantity,0);c(`
    <section class="cart">
      <h1>Your Cart</h1>

      ${t.length?`
        <div class="cart-list">
          ${t.map(e=>`
            <article class="cart-item">
              <img src="${e.image}" alt="${e.name}">
              <div>
                <h2>${e.name}</h2>
                <p>₹${e.price} × ${e.quantity}</p>
                <strong>Subtotal: ₹${e.price*e.quantity}</strong>
              </div>
              <button data-id="${e.id}" class="remove-btn">Remove</button>
            </article>
          `).join("")}
        </div>

        <div class="cart-total">
          <h2>Total: ₹${a}</h2>
          <button class="btn">Checkout</button>
        </div>
      `:`
        <p class="empty">Your cart is empty.</p>
        <a href="#/shop" class="btn">Start Shopping</a>
      `}
    </section>
  `),document.querySelectorAll(".remove-btn").forEach(e=>{e.addEventListener("click",()=>{const s=Number(e.dataset.id);i=i.filter(o=>o.id!==s),f(),m()})})}function g(){const t=location.hash||"#/";t==="#/"?h():t==="#/shop"?u():t.startsWith("#/product/")?b(t.split("/")[2]):t==="#/cart"?m():h()}window.addEventListener("hashchange",g);window.addEventListener("load",g);
