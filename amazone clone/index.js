let cart = [];

// Sample Products (Unique selection)
const products = [
  { id: 1, name: "Sony WH-1000XM5 Headphones", price: 24999, img: "https://picsum.photos/id/60/300/300" },
  { id: 2, name: "Apple iPhone 15 Pro", price: 124900, img: "https://picsum.photos/id/201/300/300" },
  { id: 3, name: "Samsung 4K Smart TV 55 inch", price: 48990, img: "https://picsum.photos/id/180/300/300" },
  { id: 4, name: "Nike Air Max Sneakers", price: 8999, img: "https://picsum.photos/id/237/300/300" },
  { id: 5, name: "MacBook Air M3", price: 114900, img: "https://picsum.photos/id/180/300/300" },
  { id: 6, name: "Dyson V15 Vacuum Cleaner", price: 59990, img: "https://picsum.photos/id/201/300/300" },
];

function renderProducts(filteredProducts) {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";

  filteredProducts.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="price">₹${product.price.toLocaleString('en-IN')}</p>
        <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Add to Cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartCount();
  showToast(`${product.name} added to cart!`);
}

// Update Cart Count
function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("sidebarCount").textContent = count;
}

// Toggle Cart
function toggleCart() {
  const sidebar = document.getElementById("cartSidebar");
  sidebar.classList.toggle("open");
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cartItems");
  container.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img src="${item.img}" width="60">
      <div>
        <h4>${item.name}</h4>
        <p>₹${item.price} × ${item.quantity}</p>
      </div>
      <div>
        <button onclick="changeQuantity(${index}, -1)">-</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity(${index}, 1)">+</button>
        <button onclick="removeFromCart(${index})" style="color:red;margin-left:10px;">Remove</button>
      </div>
    `;
    container.appendChild(div);
  });

  document.getElementById("cartTotal").textContent = total.toLocaleString('en-IN');
}

function changeQuantity(index, change) {
  cart[index].quantity += change;
  if (cart[index].quantity < 1) cart[index].quantity = 1;
  renderCart();
  updateCartCount();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
  updateCartCount();
}

function checkout() {
  if (cart.length === 0) return alert("Cart is empty!");
  alert("🎉 Thank you for shopping on Amazon Clone! (Demo)");
  cart = [];
  updateCartCount();
  toggleCart();
}

// Search
function performSearch() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));
  renderProducts(filtered.length ? filtered : products);
}

// Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.hero img');

function showSlide(n) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[n].classList.add('active');
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

// Auto slider
setInterval(() => {
  nextSlide();
}, 5000);

// Toast Notification
function showToast(msg) {
  const toast = document.createElement("div");
  toast.style.position = "fixed";
  toast.style.bottom = "20px";
  toast.style.left = "50%";
  toast.style.transform = "translateX(-50%)";
  toast.style.background = "#232f3e";
  toast.style.color = "white";
  toast.style.padding = "12px 25px";
  toast.style.borderRadius = "30px";
  toast.style.zIndex = "300";
  toast.textContent = msg;
  document.body.appendChild(toast);

  setTimeout(() => toast.remove(), 2500);
}

// Dark Mode
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

// Initialize
renderProducts(products);
showSlide(0);
