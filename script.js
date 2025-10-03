// Global state
let cart = JSON.parse(localStorage.getItem("techgear-cart")) || [];
let products = [];
let filteredProducts = [];

// Sample products data
const sampleProducts = [
  {
    id: 1,
    name: "iPhone 15 Pro Max Protective Case",
    brand: "TechShield",
    price: 29.99,
    originalPrice: 39.99,
    category: "Phone Cases",
    rating: 4.5,
    reviewCount: 128,
    image: "📱",
    inStock: true,
    onSale: true,
    tags: ["New", "Bestseller"],
    color: "Crystal Clear",
    size: "iPhone 15 Pro Max",
  },
  {
    id: 2,
    name: "Wireless Noise-Canceling Earbuds",
    brand: "SoundMax",
    price: 129.99,
    originalPrice: 179.99,
    category: "Audio Gear",
    rating: 4.8,
    reviewCount: 256,
    image: "🎧",
    inStock: true,
    onSale: true,
    tags: ["Premium", "Sale"],
    color: "Black",
    size: "One Size",
  },
  {
    id: 3,
    name: "65W Fast Charger Kit",
    brand: "PowerFlow",
    price: 34.99,
    originalPrice: 49.99,
    category: "Charging",
    rating: 4.4,
    reviewCount: 167,
    image: "⚡",
    inStock: true,
    onSale: true,
    tags: ["Fast Charging"],
    color: "White",
    size: "Universal",
  },
  {
    id: 4,
    name: "MacBook Pro Leather Sleeve",
    brand: "CaseCraft",
    price: 49.99,
    category: "Laptop Accessories",
    rating: 4.3,
    reviewCount: 89,
    image: "💻",
    inStock: true,
    onSale: false,
    tags: ["Eco-Friendly"],
    color: "Brown",
    size: "13 inch",
  },
  {
    id: 5,
    name: "Smart Watch Series 5",
    brand: "TechWear",
    price: 199.99,
    originalPrice: 249.99,
    category: "Smart Watches",
    rating: 4.6,
    reviewCount: 342,
    image: "⌚",
    inStock: true,
    onSale: true,
    tags: ["New", "Premium"],
    color: "Black",
    size: "One Size",
  },
  {
    id: 6,
    name: "Gaming Controller Pro",
    brand: "GameMax",
    price: 69.99,
    originalPrice: 89.99,
    category: "Gaming",
    rating: 4.7,
    reviewCount: 203,
    image: "🎮",
    inStock: false,
    onSale: true,
    tags: ["Wireless", "Sale"],
    color: "Black",
    size: "One Size",
  },
];

// Initialize the application
function init() {
  products = sampleProducts;
  filteredProducts = [...products];
  updateCartCount();
  renderProducts();
  showPage("home");
}

// Page navigation
function showPage(pageName, category = null) {
  // Hide all pages
  const pages = document.querySelectorAll(".page");
  pages.forEach((page) => page.classList.remove("active"));

  // Show selected page
  const targetPage = document.getElementById(pageName);
  if (targetPage) {
    targetPage.classList.add("active");

    // Special handling for specific pages
    if (pageName === "shop") {
      if (category) {
        filterByCategory(category);
      }
      renderProducts();
    } else if (pageName === "cart") {
      renderCart();
    }
  }

  // Close mobile menu if open
  document.getElementById("mobileMenu").classList.remove("active");
}

// Mobile menu toggle
function toggleMobileMenu() {
  const mobileMenu = document.getElementById("mobileMenu");
  mobileMenu.classList.toggle("active");
}

// Search functionality
function handleSearch(event) {
  event.preventDefault();
  const searchInput = document.getElementById("searchInput");
  const query = searchInput.value.toLowerCase().trim();

  if (query) {
    filteredProducts = products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
    renderProducts();
    showPage("shop");
    searchInput.value = "";
  }
}

// Cart functionality
function addToCart(product, quantity = 1) {
  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      ...product,
      quantity: quantity,
    });
  }

  updateCartCount();
  saveCart();

  // Show notification
  showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCartCount();
  renderCart();
  saveCart();
}

function updateQuantity(productId, newQuantity) {
  if (newQuantity < 1) {
    removeFromCart(productId);
    return;
  }

  const item = cart.find((item) => item.id === productId);
  if (item) {
    item.quantity = newQuantity;
    updateCartCount();
    renderCart();
    saveCart();
  }
}

function updateCartCount() {
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  document.getElementById("cartCount").textContent = cartCount;
}

function saveCart() {
  localStorage.setItem("techgear-cart", JSON.stringify(cart));
}

// Product rendering
function renderProducts() {
  const container = document.getElementById("productsContainer");
  const resultsCount = document.getElementById("resultsCount");

  resultsCount.textContent = `Showing ${filteredProducts.length} products`;

  if (filteredProducts.length === 0) {
    container.innerHTML = `
            <div class="no-products">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🔍</div>
                <h3>No products found</h3>
                <p>Try adjusting your filters to see more results</p>
                <button class="clear-filters" onclick="clearFilters()">Clear All Filters</button>
            </div>
        `;
    return;
  }

  container.innerHTML = filteredProducts
    .map(
      (product) => `
        <div class="product-card-shop">
            <div class="product-image">
                <div class="product-emoji-shop">${product.image}</div>
                ${product.tags
                  .map(
                    (tag) => `
                    <span class="product-tag ${tag.toLowerCase()}">${tag}</span>
                `
                  )
                  .join("")}
                <button class="wishlist-btn">
                    <i class="far fa-heart"></i>
                </button>
                ${
                  product.onSale
                    ? `
                    <div class="sale-badge">
                        ${calculateDiscount(
                          product.price,
                          product.originalPrice
                        )}% OFF
                    </div>
                `
                    : ""
                }
            </div>
            
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <h3 class="product-name-shop">${product.name}</h3>
                
                <div class="product-rating">
                    <div class="stars">
                        ${renderStars(product.rating)}
                    </div>
                    <span class="rating-text">(${product.reviewCount})</span>
                </div>
                
                <div class="product-price-shop">
                    <span class="current-price">$${product.price}</span>
                    ${
                      product.originalPrice
                        ? `
                        <span class="original-price">$${product.originalPrice}</span>
                    `
                        : ""
                    }
                </div>
                
                <div class="stock-status ${
                  product.inStock ? "in-stock" : "out-of-stock"
                }">
                    ${product.inStock ? "✓ In Stock" : "✗ Out of Stock"}
                </div>
            </div>
            
            <div class="product-actions-shop">
                <button class="add-to-cart-btn ${
                  !product.inStock ? "disabled" : ""
                }" 
                        ${!product.inStock ? "disabled" : ""}
                        onclick="addToCart(${JSON.stringify(product).replace(
                          /"/g,
                          "&quot;"
                        )}, 1)">
                    <i class="fas fa-shopping-cart"></i>
                    Add to Cart
                </button>
                <button class="buy-now-btn ${
                  !product.inStock ? "disabled" : ""
                }" 
                        ${!product.inStock ? "disabled" : ""}
                        onclick="buyNow(${JSON.stringify(product).replace(
                          /"/g,
                          "&quot;"
                        )})">
                    <i class="fas fa-bolt"></i>
                    Buy Now
                </button>
            </div>
        </div>
    `
    )
    .join("");
}

function buyNow(product) {
  addToCart(product, 1);
  showPage("cart");
}

function renderStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  let stars = "";

  for (let i = 0; i < fullStars; i++) {
    stars += "★";
  }

  if (hasHalfStar) {
    stars += "½";
  }

  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars += "☆";
  }

  return stars;
}

function calculateDiscount(price, originalPrice) {
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

// Filtering and sorting
function filterProducts() {
  const priceRange = parseInt(document.querySelector(".range-slider").value);
  const selectedCategories = Array.from(
    document.querySelectorAll('input[type="checkbox"]:checked')
  ).map((cb) => cb.value);
  const minRating =
    document.querySelector('input[name="rating"]:checked')?.value || 0;

  filteredProducts = products.filter((product) => {
    // Price filter
    if (product.price > priceRange) return false;

    // Category filter
    if (
      selectedCategories.length > 0 &&
      !selectedCategories.includes(product.category)
    ) {
      return false;
    }

    // Rating filter
    if (product.rating < minRating) return false;

    return true;
  });

  renderProducts();
}

function sortProducts(sortBy) {
  switch (sortBy) {
    case "price-low":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;
    default:
      filteredProducts.sort((a, b) =>
        b.featured === a.featured ? 0 : b.featured ? -1 : 1
      );
  }

  renderProducts();
}

function filterByCategory(category) {
  // Convert category slug to display name
  const categoryMap = {
    "phone-cases": "Phone Cases",
    audio: "Audio Gear",
    laptop: "Laptop Accessories",
    charging: "Charging",
  };

  const categoryName = categoryMap[category];
  if (categoryName) {
    // Check the corresponding checkbox
    const checkbox = document.querySelector(`input[value="${categoryName}"]`);
    if (checkbox) {
      checkbox.checked = true;
    }
    filterProducts();
  }
}

function updatePriceRange(value) {
  document.getElementById("maxPrice").textContent = value;
  filterProducts();
}

function clearFilters() {
  // Uncheck all checkboxes
  document
    .querySelectorAll('input[type="checkbox"]')
    .forEach((cb) => (cb.checked = false));
  document
    .querySelectorAll('input[type="radio"]')
    .forEach((radio) => (radio.checked = false));

  // Reset price range
  const slider = document.querySelector(".range-slider");
  slider.value = 1000;
  document.getElementById("maxPrice").textContent = "1000";

  // Reset products
  filteredProducts = [...products];
  renderProducts();
}

// Cart rendering
function renderCart() {
  const container = document.getElementById("cartItems");
  const subtotalElement = document.getElementById("subtotal");
  const shippingElement = document.getElementById("shipping");
  const taxElement = document.getElementById("tax");
  const totalElement = document.getElementById("total");
  const checkoutBtn = document.querySelector(".checkout-btn");

  if (cart.length === 0) {
    container.innerHTML = `
            <div class="empty-cart">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🛒</div>
                <h2>Your cart is empty</h2>
                <p>Browse our products and add items to your cart</p>
                <button class="continue-shopping-btn" onclick="showPage('shop')">
                    Continue Shopping
                </button>
            </div>
        `;

    subtotalElement.textContent = "$0.00";
    shippingElement.textContent = "FREE";
    taxElement.textContent = "$0.00";
    totalElement.textContent = "$0.00";
    checkoutBtn.disabled = true;
    return;
  }

  const inStockItems = cart.filter((item) => item.inStock !== false);

  container.innerHTML = inStockItems
    .map(
      (item) => `
        <div class="cart-item">
            <div class="item-image">
                <div class="product-emoji">${item.image}</div>
            </div>
            
            <div class="item-details">
                <div class="item-header">
                    <h3 class="item-name">${item.name}</h3>
                    <div class="item-price">
                        $${item.price}
                        ${
                          item.originalPrice
                            ? `
                            <span class="original-price">$${item.originalPrice}</span>
                        `
                            : ""
                        }
                    </div>
                </div>
                
                <div class="item-brand">${item.brand}</div>
                
                <div class="item-variants">
                    ${
                      item.color
                        ? `<span class="variant">Color: ${item.color}</span>`
                        : ""
                    }
                    ${
                      item.size
                        ? `<span class="variant">Size: ${item.size}</span>`
                        : ""
                    }
                </div>
                
                <div class="item-availability in-stock">
                    ✓ In Stock
                </div>
                
                <div class="quantity-section">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${
                          item.id
                        }, ${item.quantity - 1})" 
                                ${item.quantity <= 1 ? "disabled" : ""}>
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${
                          item.id
                        }, ${item.quantity + 1})">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    
                    <div class="item-actions">
                        <button class="action-btn wishlist-btn-cart">
                            <i class="far fa-heart"></i>
                            Save for later
                        </button>
                        <button class="action-btn remove-btn" onclick="removeFromCart(${
                          item.id
                        })">
                            <i class="fas fa-trash"></i>
                            Remove
                        </button>
                    </div>
                </div>
            </div>
            
            <div class="item-total">
                $${(item.price * item.quantity).toFixed(2)}
            </div>
        </div>
    `
    )
    .join("");

  // Calculate totals
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 75 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
  shippingElement.textContent =
    shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`;
  taxElement.textContent = `$${tax.toFixed(2)}`;
  totalElement.textContent = `$${total.toFixed(2)}`;
  checkoutBtn.disabled = inStockItems.length === 0;
}

// Checkout form
document
  .getElementById("checkoutForm")
  ?.addEventListener("submit", function (event) {
    event.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    // In a real application, you would process the payment here
    alert("Order placed successfully! Thank you for your purchase.");

    // Clear cart and redirect to home
    cart = [];
    updateCartCount();
    saveCart();
    showPage("home");
  });

// Notification system
function showNotification(message) {
  // Create notification element
  const notification = document.createElement("div");
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
  notification.textContent = message;

  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = "translateX(400px)";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Initialize the app when the page loads
document.addEventListener("DOMContentLoaded", init);
