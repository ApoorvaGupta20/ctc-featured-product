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
/* ============ RENDER ============ */
// Redraws every changing part of the page from "state"
function render() {
  $("color-name").textContent = getColor().name;
  renderSizes();
  renderStockNote();
}

/* ============ START ============ */
showProduct();
buildSwatches();
buildSizes();
render();
