// Runs on every page: menu, cart, product cards and checkout.

const $ = sel => document.querySelector(sel);
const money = n => "$" + n.toLocaleString("en-US");
const findProduct = id => PRODUCTS.find(p => p.id === id);
const inCategory = key => PRODUCTS.filter(p => p.category === key);

/* ---------- Pictures: show the photo, or the drawing if it fails ---------- */
function productPhoto(p, photo = p.photo) {
  return `<span class="art photo" data-art="${p.id}"><img src="${photo.replaceAll("&", "&amp;")}" alt="" width="200" height="200" loading="lazy" referrerpolicy="no-referrer"></span>`;
}
document.addEventListener("error", e => {
  const box = e.target.parentElement;
  if (e.target.tagName !== "IMG" || !box) return;
  if (box.dataset.art) box.outerHTML = productArt(findProduct(box.dataset.art));
  if (box.id === "header-art") box.innerHTML = inCategory(document.body.dataset.page).slice(0, 3).map(productArt).join("");
}, true);

/* ---------- Cart: a list of { id, qty } saved in the browser ---------- */
const CART_KEY = "fenty-mini-cart";
let memoryCart = []; // used when the browser blocks storage

function getCart() {
  let cart = memoryCart;
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { /* keep memory cart */ }
  return Array.isArray(cart) ? cart.filter(i => i && findProduct(i.id) && i.qty > 0) : [];
}
function saveCart(cart) {
  memoryCart = cart;
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch { /* storage blocked */ }
  updateCartCount();
}
const cartCount = () => getCart().reduce((n, i) => n + i.qty, 0);
const cartTotal = () => getCart().reduce((n, i) => n + i.qty * findProduct(i.id).price, 0);

function changeQty(id, by) {
  const cart = getCart();
  const line = cart.find(i => i.id === id);
  if (line) line.qty = Math.min(99, Math.max(1, line.qty + by));
  else cart.push({ id, qty: 1 });
  saveCart(cart);
}
function updateCartCount() {
  const n = cartCount();
  $("#cart-count").textContent = n;
  $("#cart-count").hidden = n === 0;
  $("#cart-link").setAttribute("aria-label", `Cart, ${n} ${n === 1 ? "item" : "items"}`);
}

/* ---------- Popup message ---------- */
let toastTimer;
function toast(message, undo) {
  const el = $("#toast");
  el.textContent = message;
  if (undo) {
    const b = document.createElement("button");
    b.textContent = "Undo";
    b.onclick = () => { undo(); el.classList.remove("show"); };
    el.append(b);
  }
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), undo ? 6000 : 3000);
}

/* ---------- Top bar and side menu ---------- */
function buildMenu() {
  const here = location.pathname.split("/").pop() || "index.html";
  const link = (page, label) => `<a href="${page}"${page === here ? ' aria-current="page"' : ""}>${label}</a>`;
  $("#topbar").innerHTML = `
    <a class="wordmark" href="index.html">${BRAND}</a>
    <a id="cart-link" class="icon-btn" href="checkout.htm">
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M5 8h14l1 12H4zM9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>
      <span id="cart-count" hidden></span>
    </a>
    <button id="menu-open" class="icon-btn" aria-label="Open menu" aria-expanded="false" aria-controls="sidebar">
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
    </button>`;
  document.body.insertAdjacentHTML("beforeend", `
    <div id="backdrop"></div>
    <nav id="sidebar" class="sidebar" aria-label="Shop" inert>
      <button id="menu-close">Close</button>
      ${link("index.html", "Home")}
      ${Object.values(CATEGORIES).map(c => link(c.page, c.title)).join("")}
      ${link("checkout.htm", "Cart")}
    </nav>
    <div id="toast" class="popup" role="status"></div>`);

  const setOpen = open => {
    document.body.classList.toggle("menu-open", open);
    $("#sidebar").inert = !open;
    $("#menu-open").setAttribute("aria-expanded", open);
    $(open ? "#menu-close" : "#menu-open").focus();
  };
  $("#menu-open").onclick = () => setOpen(true);
  $("#menu-close").onclick = () => setOpen(false);
  $("#backdrop").onclick = () => setOpen(false);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) setOpen(false);
  });
}

/* ---------- Home page ---------- */
function buildHome() {
  $("#categories").innerHTML = Object.entries(CATEGORIES).map(([key, c]) => {
    const prices = inCategory(key).map(p => p.price);
    const low = Math.min(...prices);
    const price = low === Math.max(...prices) ? money(low) : `Starts at ${money(low)}`;
    return `<article>
      <h3>${c.title}</h3>
      ${productPhoto(findProduct(c.cover), c.photo)}
      <p class="price">${price}</p>
      <p>${c.blurb}</p>
      <a class="btn" href="${c.page}">Shop ${c.title.toLowerCase()}</a>
    </article>`;
  }).join("");
}

/* ---------- Product pages ---------- */
function buildCategory(key) {
  const items = inCategory(key);
  const img = new Image();
  img.alt = "";
  img.referrerPolicy = "no-referrer";
  $("#header-art").append(img);
  img.src = CATEGORIES[key].header;
  $("#products").innerHTML = items.map(p => `
    <article>
      ${productPhoto(p)}
      <h2>${p.name}</h2>
      <p class="price">${money(p.price)}</p>
      <button class="btn" data-add="${p.id}" aria-label="Add ${p.name} to cart">Add to cart</button>
    </article>`).join("");
  $("#products").addEventListener("click", e => {
    const id = e.target.dataset.add;
    if (!id) return;
    changeQty(id, 1);
    toast(`${findProduct(id).name} added to cart`);
  });
}

/* ---------- Checkout ---------- */
function drawCart() {
  const cart = getCart();
  $("#cart-empty").hidden = cart.length > 0;
  $("#cart-full").hidden = cart.length === 0;
  $("#cart-items").innerHTML = cart.map(({ id, qty }) => {
    const p = findProduct(id);
    return `<li class="cart-item">
      ${productPhoto(p)}
      <div class="cart-info"><h3>${p.name}</h3><p>${money(p.price)} each</p></div>
      <div class="qty">
        <button data-act="less" data-id="${id}" aria-label="One less ${p.name}" ${qty === 1 ? "disabled" : ""}>&minus;</button>
        <span aria-label="Quantity ${qty}">${qty}</span>
        <button data-act="more" data-id="${id}" aria-label="One more ${p.name}" ${qty === 99 ? "disabled" : ""}>+</button>
      </div>
      <p class="line-total">${money(p.price * qty)}</p>
      <button class="link-btn" data-act="remove" data-id="${id}" aria-label="Remove ${p.name}">Remove</button>
    </li>`;
  }).join("");
  $("#cart-total").textContent = `Total: ${money(cartTotal())}`;
}

function buildCheckout() {
  drawCart();
  $("#cart-items").addEventListener("click", e => {
    const { act, id } = e.target.dataset;
    if (!act) return;
    const before = getCart();
    if (act === "remove") {
      saveCart(before.filter(i => i.id !== id));
      toast(`${findProduct(id).name} removed`, () => { saveCart(before); drawCart(); });
    } else changeQty(id, act === "more" ? 1 : -1);
    drawCart();
    // The list was redrawn, so put keyboard focus back where it was
    const again = $(`[data-act="${act}"][data-id="${id}"]:not(:disabled)`) || $(`[data-act="more"][data-id="${id}"]`);
    if (again) again.focus();
  });
  $("#clear-cart").onclick = () => {
    const before = getCart();
    saveCart([]);
    drawCart();
    toast("Cart cleared", () => { saveCart(before); drawCart(); });
  };

  const form = $("#checkout-form");
  const check = input => {
    const value = input.value.trim();
    let message = "";
    if (input.required && !value) message = `Enter your ${input.dataset.label}.`;
    else if (input.type === "email" && !/^\S+@\S+\.\S+$/.test(value)) message = "Enter an email like name@example.com.";
    else if (input.type === "tel" && value.replace(/\D/g, "").length < 7) message = "Enter a phone number with at least 7 digits.";
    $(`#${input.id}-error`).textContent = message;
    input.setAttribute("aria-invalid", Boolean(message));
    return !message;
  };
  const inputs = [...form.querySelectorAll("input")];
  inputs.forEach(i => i.addEventListener("blur", () => { if (i.value) check(i); }));
  form.addEventListener("submit", e => {
    e.preventDefault();
    const wrong = inputs.filter(i => !check(i));
    if (wrong.length) return wrong[0].focus();
    if (!cartCount()) return;
    const n = cartCount();
    // Demo only: nothing typed in the form is saved or sent anywhere.
    $("#done-text").textContent = `Thanks, ${$("#name").value.trim()}. Your demo order of ${n} ${n === 1 ? "item" : "items"} came to ${money(cartTotal())}. No payment was taken and nothing was sent.`;
    saveCart([]);
    form.reset();
    $("#cart-full").hidden = true;
    $("#done").hidden = false;
    $("#done h2").focus();
  });
}

/* ---------- Start ---------- */
buildMenu();
updateCartCount();
const page = document.body.dataset.page;
if (page === "home") buildHome();
else if (page === "checkout") buildCheckout();
else buildCategory(page);

// Keep the count right when the cart changes in another tab,
// or when the browser's back button shows a saved copy of the page
const refresh = () => { updateCartCount(); if (page === "checkout" && $("#done").hidden) drawCart(); };
addEventListener("storage", refresh);
addEventListener("pageshow", refresh);
