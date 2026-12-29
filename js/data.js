/* ============ PRODUCT DATA ============ */
// To use real photos: put them in images/ and change the "image" paths below.
// Use the same 4:5 shape (for example 800 x 1000).
const PLACEHOLDER = "images/placeholder.svg";

const PRODUCT = {
  name: "Noor Halter Mini Dress",
  price: 6999,
  description: "A draped halter mini with a softly gathered bodice, made for warm evenings.",
  sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  colors: [
    { id: "butter", name: "Butter Yellow", swatch: "#E9C46A", image: "images/dress-butter.svg",
      stock: { XS: 0, S: 4, M: 6, L: 2, XL: 3, XXL: 1 } },
    { id: "ivory", name: "Ivory", swatch: "#F1EAD9", image: "images/dress-ivory.svg",
      stock: { XS: 3, S: 5, M: 2, L: 0, XL: 4, XXL: 0 } },
    { id: "black", name: "Onyx Black", swatch: "#1A1A1A", image: "images/dress-black.svg",
      stock: { XS: 2, S: 7, M: 0, L: 5, XL: 1, XXL: 3 } }
  ]
};

const RELATED = [
  { title: "Meher Slip Dress", price: 4499, label: "Bias cut, easy drape", image: "images/related-1.svg" },
  { title: "Tara Shoulder Bag", price: 3299, label: "Fits the essentials", image: "images/related-2.svg" },
  { title: "Ira Strap Heels", price: 3999, label: "A low, steady heel", image: "images/related-3.svg" },
  { title: "Zoya Linen Blazer", price: 6499, label: "Layer for cool nights", image: "images/related-4.svg" }
];
