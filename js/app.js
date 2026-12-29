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

/* ============ RENDER ============ */
// Redraws every changing part of the page from "state"
function render() {
}

/* ============ START ============ */
showProduct();
render();
