
// Product List

const products = [
  {id: 1, name: "Paracetamol 500mg", price: 50, image: "paracetamol-500mg-.webp"},
  {id: 2, name: "Cough Syrup", price: 120, image: "cough syrup.jpg"},
  {id: 3, name: "Vitamin C Tablets", price: 200, image: "Vitamin-c-.avif"},
  {id: 4, name: "Pain Relief Gel", price: 150, image: "pain relief gel.webp"},
  {id: 5, name: "Antibiotic Capsule", price: 300, image: "Antibiotic capsules.jpg"},
  {id: 6, name: "Multivitamin Syrup", price: 250, image: "multivitamin syrup.jpg"},
  {id: 7, name: "Smart Blood Glucose Monitoring Bluetooth System with Diabetes", price: 674.1  , image: "https://images.apollo247.in/pub/media/catalog/product/a/p/apb0065_111.jpg?tr=w-264,q-80,f-webp,dpr-1,c-at_max"},
  {id: 8, name: "Blood Glucose Test Strips, 50 Count", price: 674, image: "https://images.apollo247.in/pub/media/catalog/product/a/p/apb0018_1-sep2023_1_.jpg?tr=w-264,q-80,f-webp,dpr-1,c-at_max"},
  {id: 9, name: " Premium Aqua Blue Handwash, 500 ml (2x250 ml)", price: 99, image: "https://images.apollo247.in/pub/media/catalog/product/a/p/aph0002_1-sep2023.jpg?tr=w-264,q-80,f-webp,dpr-1,c-at_max"},
  {id: 10, name: "Vitamin D3 60000 IU, 4 Capsules", price: 92, image: "https://images.apollo247.in/pub/media/catalog/product/a/p/apv0019-_1_.jpg?tr=w-264,q-80,f-webp,dpr-1,c-at_max"},
  {id: 11, name: "Life Omega-3 Fish Oil 1000mg, 30 Capsules", price: 176, image: "https://images.apollo247.in/pub/media/catalog/product/a/p/apo0077-_1_.jpg?tr=w-264,q-80,f-webp,dpr-1,c-at_max"},
  {id: 12, name: " Life Whey Protein Chocolate Flavour Powder, 1 Kg", price: 3059, image: "https://images.apollo247.in/pub/media/catalog/product/a/p/apl0047-100.jpg?tr=w-264,q-80,f-webp,dpr-1,c-at_max"},
  {id: 13, name: " Diabetic Vanilla Flavour Protein Powder, 400 gm", price: 628, image: "https://images.apollo247.in/pub/media/catalog/product/a/p/apd0056-_1_.jpg?tr=w-264,q-80,f-webp,dpr-1,c-at_max"},
  {id: 14, name: "Multivitamin for Women, 30 Tablets", price: 170, image: "https://images.apollo247.in/pub/media/catalog/product/A/P/APM0026_1-JULY23_1.jpg?tr=w-264,q-80,f-webp,dpr-1,c-at_max"},
  {id: 15, name: "Himalaya Liv.52 DS, 60 Tablets", price: 238, image: "https://images.apollo247.in/pub/media/catalog/product/L/I/LIV0029_1-AUG23_1.jpg?tr=w-264,q-80,f-webp,dpr-1,c-at_max"},
  {id: 16, name: "Himalaya Ashvagandha General Wellness, 60 Tablets", price: 184, image: "https://images.apollo247.in/pub/media/catalog/product/h/i/him0285_1-jan24_3_.jpg?tr=w-264,q-80,f-webp,dpr-1,c-at_max"},
  {id: 17, name: "Nestle Nan Pro Stage 2 Follow-Up Formula Milk Powder For Babies (After 6", price: 751, image: "https://images.apollo247.in/pub/media/catalog/product/n/a/nan0007_1_1_.jpg?tr=w-264,q-80,f-webp,dpr-1,c-at_max"},
  {id: 18, name: "Cetaphil Baby Daily lotion, 400 ml", price: 779, image: "https://images.apollo247.in/pub/media/catalog/product/C/E/CET0347_1-JULY23_1.jpg?tr=w-264,q-80,f-webp,dpr-1,c-at_max"},
  {id: 19, name: "Himalaya Baby Diaper Rash Cream, 50 gm", price: 140, image: "https://images.apollo247.in/pub/media/catalog/product/H/I/HIM0418_1-JULY23_1.jpg?tr=w-264,q-80,f-webp,dpr-1,c-at_max"},
  {id: 20, name: "Aveeno Baby Daily Moisture Wash & Shampoo, 354 ml", price: 690, image: "https://images.apollo247.in/pub/media/catalog/product/a/v/ave0174_1-may_1_.jpg?tr=w-264,q-80,f-webp,dpr-1,c-at_max"},
  {id: 21, name: "Nivea Milk Delights Turmeric Face Wash 50 ml", price: 107, image: "https://images.apollo247.in/pub/media/catalog/product/N/I/NIV0398_1-AUG23_1.jpg?tr=w-264,q-80,f-webp,dpr-1,c-at_max"},
  {id: 22, name: "Nivea Natural Glow Roll On Deodorant for Women, 50 ml", price: 236, image: "https://images.apollo247.in/pub/media/catalog/product/n/i/niv0227_3.jpg?tr=w-264,q-80,f-webp,dpr-1,c-at_max"},
  {id: 23, name: "IronFolicPlus", price: 545, image: "https://nutriworld.net.in/product_images/pro_4_1.jpg"},
  {id: 24, name: "Omega Mind QT Pro", price: 270, image: "https://nutriworld.net.in/product_images/pro_106_1.jpg"},
  {id: 25, name: "Shilajeet Malt", price: 1450, image: "https://nutriworld.net.in/product_images/pro_154_1.jpg"},
  {id: 26, name: "Maitri Foaming face wash", price: 350, image: "https://nutriworld.net.in/product_images/pro_164_1.jpg"},
  {id: 27, name: "Arnica Hair Oil", price: 240, image: "https://nutriworld.net.in/product_images/pro_163_1.jpg"},
  {id: 28, name: "Maitri Rosemary Shampoo", price: 365, image: "https://nutriworld.net.in/product_images/pro_166_1.jpg"},
  {id: 29, name: "Maitri Orange Body wash", price: 340, image: "https://nutriworld.net.in/product_images/pro_165_1.jpg"},
  {id: 30, name: "Maitri Avocado Moisturizing Lotion", price: 360, image: "https://nutriworld.net.in/product_images/pro_186_1.jpg"},
];


// Load Products on products.html

const productList = document.getElementById("productList");
if(productList){
  products.forEach(product => {
    const div = document.createElement("div");
    div.className = "product-card";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})" class="btn">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}


// Cart System

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to Cart
function addToCart(id){
  const item = products.find(p => p.id === id);
  const exists = cart.find(i => i.id === id);
  if(exists){
    exists.qty += 1;
  } else {
    cart.push({...item, qty: 1});
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${item.name} added to cart`);
  updateCartTotal();
}

// Update Cart Total
function updateCartTotal(){
  const totalElem = document.getElementById("cartTotal");
  if(totalElem){
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    totalElem.innerText = total;
  }
}

// Load Cart Items on cart.html
function loadCartItems(){
  const cartItemsDiv = document.getElementById("cartItems");
  if(cartItemsDiv){
    cartItemsDiv.innerHTML = "";
    if(cart.length === 0){
      cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
      return;
    }
    cart.forEach(item => {
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-info">
          <h4>${item.name}</h4>
          <p>₹${item.price}</p>
          <input type="number" min="1" value="${item.qty}" onchange="updateQty(${item.id}, this.value)">
          <button onclick="removeItem(${item.id})" class="btn-remove">Remove</button>
        </div>
      `;
      cartItemsDiv.appendChild(div);
    });
    updateCartTotal();
  }
}

// Update Quantity
function updateQty(id, qty){
  const item = cart.find(i => i.id === id);
  item.qty = parseInt(qty);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartTotal();
}

// Remove Item
function removeItem(id){
  cart = cart.filter(i => i.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCartItems();
}

// Initialize Cart Page
document.addEventListener("DOMContentLoaded", () => {
  loadCartItems();
  updateCartTotal();
});


// Lab ki  Choose Test to Book


 // JS comment: कार्ड पर क्लिक करने पर .selected क्लास toggle करना
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        // पहले सभी से selected हटाओ
        cards.forEach(c => c.classList.remove('selected'));
        // इस कार्ड पर selected जोड़ दो
        card.classList.add('selected');
        // और उसके अंदर वाला radio चुनो
        card.querySelector('input[type="radio"]').checked = true;
        document.getElementById('err').style.display = 'none';
      });
    });

    // Book button के लिए handler
    document.getElementById('bookSelected').addEventListener('click', () => {
      const checked = document.querySelector('input[name="test"]:checked');
      if (!checked) {
        // error दिखाओ अगर कुछ select नहीं है
        document.getElementById('err').style.display = 'block';
        return;
      }
      // चुना हुआ टेस्ट ले कर appointment page पर भेजें (query param के साथ)
      const testName = encodeURIComponent(checked.value);
      window.location.href = 'appointment.html?test=' + testName;
    });