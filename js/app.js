/* ============ STATE ============ */
// Everything that can change on the page lives here.
const state = {
  colorId: PRODUCT.colors[0].id,
  size: null,
  qty: 1,
  cart: [] // items look like { colorId, size, qty }
};

/* ============ HELPERS ============ */
const $ = (id) => document.getElementById(id);

// Turns 5999 into "₹5,999"
const formatPrice = (amount) => "₹" + amount.toLocaleString("en-IN");

// Returns the data object of the selected colour
const getColor = (id = state.colorId) => PRODUCT.colors.find((color) => color.id === id);

// Swaps a broken <img> for the neutral placeholder (only once, so it cannot loop)
function addFallback(img) {
  img.onerror = () => {
    img.onerror = null;
    img.src = PLACEHOLDER;
  };
}

/* ============ PRODUCT INFO ============ */
// Writes name, price, description and image into the product section
function showProduct() {
  $("product-title").textContent = PRODUCT.name;
  $("product-price").textContent = formatPrice(PRODUCT.price);
  $("product-description").textContent = PRODUCT.description;
  addFallback($("product-image"));
  $("product-image").src = getColor().image;
}

/* ============ COLOUR SELECTOR ============ */
// Creates one radio button per colour inside #swatches
function buildSwatches() {
  PRODUCT.colors.forEach((color) => {
    const label = document.createElement("label");
    label.className = "swatch";
    label.title = color.name;
    label.style.setProperty("--swatch", color.swatch);
    label.innerHTML = `
      <input class="swatch__input" type="radio" name="color" value="${color.id}" aria-label="${color.name}">
      <span class="swatch__dot"></span>`;
    label.querySelector("input").checked = color.id === state.colorId;
    $("swatches").appendChild(label);
  });
  $("swatches").addEventListener("change", (event) => selectColor(event.target.value));
}

let swapTimer;

// Fades the old photo out, changes #product-image, then fades it back in
function swapImage() {
  const img = $("product-image");
  const color = getColor();
  clearTimeout(swapTimer); // fast clicking: only the last colour wins
  img.classList.add("product__image--swapping");
  swapTimer = setTimeout(() => {
    addFallback(img);
    img.onload = () => img.classList.remove("product__image--swapping");
    img.src = color.image;
    img.alt = `${PRODUCT.name} in ${color.name}`;
    if (img.complete) img.classList.remove("product__image--swapping");
  }, 200);
}

// Saves the new colour, then updates the photo and the rest of the panel
function selectColor(colorId) {
  state.colorId = colorId;
  swapImage();
  state.qty = 1;
  render();
}
/* ============ SIZE AND STOCK ============ */
// Stock left = stock in the data minus what is already in the cart
function stockLeft(size, colorId = state.colorId) {
  const inCart = state.cart.find((item) => item.colorId === colorId && item.size === size);
  return getColor(colorId).stock[size] - (inCart ? inCart.qty : 0);
}

// Creates one radio button per size inside #sizes (done once)
function buildSizes() {
  PRODUCT.sizes.forEach((size) => {
    const label = document.createElement("label");
    label.className = "size";
    label.innerHTML = `
      <input class="size__input" type="radio" name="size" value="${size}">
      <span class="size__box">${size}</span>`;
    $("sizes").appendChild(label);
  });
  $("sizes").addEventListener("change", (event) => {
    state.size = event.target.value;
    state.qty = 1;
    render();
  });
}

// Disables sold-out sizes in #sizes for the selected colour
function renderSizes() {
  $("sizes").querySelectorAll("input").forEach((input) => {
    input.disabled = stockLeft(input.value) === 0;
    input.checked = input.value === state.size;
  });
}

// Writes the availability message into #stock-note.
// A chosen size is never changed for the shopper, only explained.
function renderStockNote() {
  let message = "Select a size";
  let isSoldOut = false;
  if (state.size) {
    const left = stockLeft(state.size);
    isSoldOut = left === 0;
    if (isSoldOut) message = `Out of stock in ${state.size} for this colour`;
    else if (left <= 2) message = `Only ${left} left in ${state.size}`;
    else message = `${state.size} is in stock`;
  }
  $("stock-note").textContent = message;
  $("stock-note").classList.toggle("product__stock--out", isSoldOut);
}
/* ============ QUANTITY AND ADD TO CART ============ */
// Highest quantity allowed: up to 9, and never more than the stock left
function maxQty() {
  return state.size ? Math.min(9, stockLeft(state.size)) : 9;
}

// Changes quantity by +1 or -1, keeping it between 1 and the maximum
function changeQty(step) {
  state.qty = Math.max(1, Math.min(maxQty(), state.qty + step));
  render();
}

let addedTimer;

// Updates the stepper and the #add-button
function renderBuy() {
  const soldOut = Boolean(state.size) && stockLeft(state.size) === 0;
  $("qty-value").textContent = state.qty;
  $("qty-minus").disabled = state.qty <= 1;
  $("qty-plus").disabled = state.qty >= maxQty();
  $("add-button").disabled = soldOut;
}

// Shows "ADDED ✓" on the button for a moment
function confirmAdded() {
  const button = $("add-button");
  clearTimeout(addedTimer);
  button.textContent = "Added ✓";
  addedTimer = setTimeout(() => (button.textContent = "Add to Cart"), 1500);
}

/* ============ CART STATE ============ */
// Adds the current choice to state.cart, merging identical items
function addToCart() {
  if (!state.size) {
    $("stock-note").textContent = "Please select a size first";
    return;
  }
  const found = state.cart.find((item) => item.colorId === state.colorId && item.size === state.size);
  if (found) found.qty += state.qty;
  else state.cart.push({ colorId: state.colorId, size: state.size, qty: state.qty });

  state.qty = 1;
  confirmAdded();
  render();
  bumpBadge();
}

// Total number of pieces in the cart
const cartCount = () => state.cart.reduce((sum, item) => sum + item.qty, 0);

// Writes the count into the header badge
function renderBadge() {
  $("cart-count").textContent = cartCount();
  $("cart-button").setAttribute("aria-label", `Open cart, ${cartCount()} items`);
}

// Restarts the CSS "pop" animation on the badge
function bumpBadge() {
  const badge = $("cart-count");
  badge.classList.remove("header__badge--bump");
  void badge.offsetWidth; // forces the browser to notice the removal
  badge.classList.add("header__badge--bump");
}
/* ============ CART DRAWER ============ */
// Highest quantity for one cart item: up to 9, and never more than the stock
const maxItemQty = (item) => Math.min(9, getColor(item.colorId).stock[item.size]);

// Handles the −, + and Remove buttons inside #cart-list
function onCartClick(event) {
  const button = event.target.closest("button");
  if (!button) return;

  const { action } = button.dataset;
  const index = Number(button.dataset.index);
  const item = state.cart[index];

  if (action === "plus") item.qty = Math.min(maxItemQty(item), item.qty + 1);
  if (action === "minus") item.qty = Math.max(1, item.qty - 1);
  if (action === "remove") state.cart.splice(index, 1);

  state.qty = 1;
  render(); // updates the list, total, header badge and sizes together

  // keep keyboard focus where it was, because the list was rebuilt
  const same = $("cart-list").querySelector(`[data-action="${action}"][data-index="${index}"]`);
  if (same && !same.disabled) same.focus();
  else $("drawer-close").focus();
}

// Rebuilds the list and total inside the #drawer dialog
function renderCart() {
  const list = $("cart-list");
  list.innerHTML = "";
  if (!state.cart.length) list.innerHTML = "<li>Your cart is empty.</li>";

  state.cart.forEach((item, index) => {
    const color = getColor(item.colorId);
    const row = document.createElement("li");
    row.className = "drawer__item";
    row.innerHTML = `
      <img src="${color.image}" alt="" width="64" height="80">
      <div>
        <strong>${PRODUCT.name}</strong>
        <p>${color.name} · ${item.size}</p>
        <div class="drawer__qty">
          <button type="button" data-action="minus" data-index="${index}" aria-label="Decrease quantity" ${item.qty <= 1 ? "disabled" : ""}>−</button>
          <span>${item.qty}</span>
          <button type="button" data-action="plus" data-index="${index}" aria-label="Increase quantity" ${item.qty >= maxItemQty(item) ? "disabled" : ""}>+</button>
        </div>
        <button type="button" class="drawer__remove" data-action="remove" data-index="${index}">Remove</button>
      </div>`;
    addFallback(row.querySelector("img"));
    list.appendChild(row);
  });
  $("cart-total").textContent = `Total: ${formatPrice(cartCount() * PRODUCT.price)}`;
}

// Opens and closes the drawer. <dialog> gives us Esc and focus handling.
function setupDrawer() {
  const drawer = $("drawer");
  $("cart-button").addEventListener("click", () => drawer.showModal());
  $("drawer-close").addEventListener("click", () => drawer.close());
  // a click on the dark backdrop targets the dialog itself
  drawer.addEventListener("click", (event) => {
    if (event.target === drawer) drawer.close();
  });
  $("cart-list").addEventListener("click", onCartClick);
}
/* ============ RELATED CAROUSEL ============ */
// Creates the four cards inside #related-track
function buildRelated() {
  RELATED.forEach((item) => {
    const card = document.createElement("li");
    card.className = "card";
    card.innerHTML = `
      <img class="card__image" src="${item.image}" alt="${item.title}" width="800" height="1000" loading="lazy">
      <h3 class="card__title">${item.title}</h3>
      <p class="card__label">${item.label}</p>
      <p>${formatPrice(item.price)}</p>`;
    addFallback(card.querySelector("img"));
    $("related-track").appendChild(card);
  });
}

// Scrolls #related-track by exactly one card plus the gap
function scrollByCard(direction) {
  const track = $("related-track");
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  const width = track.querySelector(".card").getBoundingClientRect().width;
  track.scrollBy({ left: direction * (width + gap), behavior: "smooth" });
}

// Disables an arrow when there is nothing more to scroll that way
function updateArrows() {
  const track = $("related-track");
  $("prev").disabled = track.scrollLeft <= 1;
  $("next").disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
}

// Connects the arrows. Left and right keys work natively on the focused track.
function setupCarousel() {
  buildRelated();
  $("prev").addEventListener("click", () => scrollByCard(-1));
  $("next").addEventListener("click", () => scrollByCard(1));
  $("related-track").addEventListener("scroll", updateArrows);
  window.addEventListener("resize", updateArrows);
  updateArrows();
}
/* ============ RENDER ============ */
// Redraws every changing part of the page from "state"
function render() {
  $("color-name").textContent = getColor().name;
  renderSizes();
  renderStockNote();
  renderBuy();
  renderBadge();
  renderCart();
}

/* ============ START ============ */
showProduct();
buildSwatches();
buildSizes();
$("qty-minus").addEventListener("click", () => changeQty(-1));
$("qty-plus").addEventListener("click", () => changeQty(1));
$("add-button").addEventListener("click", addToCart);
setupDrawer();
setupCarousel();
render();
