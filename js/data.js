/* ============ PRODUCT DATA ============ */
// To use real photos: put them in images/ and change the "image" paths below.
// Use the same 4:5 shape (for example 800 x 1000).
const PLACEHOLDER = "images/placeholder.svg";

const PRODUCT = {
  name: "Noor Halter Dress",
  price: 6999,
  description: "A draped halter silhouette with a softly gathered bodice, made for warm evenings.",
  sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  colors: [
        { id: "butter", name: "Butter Yellow", swatch: "#E9C46A", image: "https://images.pexels.com/photos/41153178/pexels-photo-41153178.jpeg?auto=compress&cs=tinysrgb&w=900",
      stock: { XS: 0, S: 4, M: 6, L: 2, XL: 3, XXL: 1 } },
    { id: "ivory", name: "Ivory", swatch: "#F1EAD9", image: "https://images.pexels.com/photos/2122349/pexels-photo-2122349.jpeg?auto=compress&cs=tinysrgb&w=900",
      stock: { XS: 3, S: 5, M: 2, L: 0, XL: 4, XXL: 0 } },
    { id: "black", name: "Onyx Black", swatch: "#1A1A1A", image: "https://images.pexels.com/photos/38388458/pexels-photo-38388458.jpeg?auto=compress&cs=tinysrgb&w=900",
      stock: { XS: 2, S: 7, M: 0, L: 5, XL: 1, XXL: 3 } }
  ]
};

const RELATED = [
  { title: "Meher Slip Dress", price: 4499, label: "Bias cut, easy drape", image: "https://media.istockphoto.com/id/2282016763/photo/elegant-woman-in-a-silk-slip-dress-holding-a-light-blazer-and-posing-on-a-sunlit-city-street.jpg?b=1&s=612x612&w=0&k=20&c=BsJm5Pv5VpPdlWO95AFGwy3m442_ATKxX-feWUvtq-8=" },
  { title: "Tara Shoulder Bag", price: 3299, label: "Fits the essentials", image: "https://images.pexels.com/photos/20591023/pexels-photo-20591023.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { title: "Ira Strap Heels", price: 3999, label: "A low, steady heel", image: "https://images.pexels.com/photos/32851161/pexels-photo-32851161.jpeg?auto=compress&cs=tinysrgb&w=900" },
  { title: "Zoya Linen Blazer", price: 6499, label: "Layer for cool nights", image: "https://images.pexels.com/photos/33717107/pexels-photo-33717107.jpeg?auto=compress&cs=tinysrgb&w=900" }
];
