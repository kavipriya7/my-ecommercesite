// Product Data
const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        category: "electronics",
        price: 1999.99,
        rating: 4.5,
        image: "🎧",
        description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
        brand: "AudioTech",
        inStock: true,
        colors: ["Black", "White", "Blue"]
    },
    {
        id: 2,
        name: "Smartphone Pro Max",
        category: "electronics",
        price: 299999.99,
        rating: 4.8,
        image: "📱",
        description: "Latest smartphone with advanced camera system and powerful processor.",
        brand: "TechCorp",
        inStock: true,
        colors: ["Space Gray", "Silver", "Gold"]
    },
    {
        id: 3,
        name: "Laptop Ultra",
        category: "electronics",
        price: 199999.99,
        rating: 4.7,
        image: "💻",
        description: "Premium laptop with 16GB RAM, 512GB SSD, and 4K display.",
        brand: "CompTech",
        inStock: true,
        colors: ["Silver", "Black"]
    },
    {
        id: 4,
        name: "Wireless Mouse",
        category: "electronics",
        price: 1299.99,
        rating: 4.3,
        image: "🖱️",
        description: "Ergonomic wireless mouse with precision tracking and long battery life.",
        brand: "PeriTech",
        inStock: true,
        colors: ["Black", "White"]
    },
    {
        id: 5,
        name: "Cotton T-Shirt",
        category: "clothing",
        price: 599.99,
        rating: 4.2,
        image: "👕",
        description: "Comfortable cotton t-shirt available in multiple sizes and colors.",
        brand: "FashionCo",
        inStock: true,
        colors: ["White", "Black", "Blue", "Red"]
    },
    {
        id: 6,
        name: "Denim Jeans",
        category: "clothing",
        price: 799.99,
        rating: 4.4,
        image: "👖",
        description: "Classic denim jeans with perfect fit and durable construction.",
        brand: "DenimStyle",
        inStock: true,
        colors: ["Blue", "Black", "Gray"]
    },
    {
        id: 7,
        name: "Running Shoes",
        category: "clothing",
        price: 1899.99,
        rating: 4.6,
        image: "👟",
        description: "Lightweight running shoes with superior comfort and support.",
        brand: "SportFit",
        inStock: true,
        colors: ["White", "Black", "Red"]
    },
    {
        id: 8,
        name: "Winter Jacket",
        category: "clothing",
        price: 3499.99,
        rating: 4.5,
        image: "🧥",
        description: "Warm winter jacket with waterproof material and thermal insulation.",
        brand: "OutdoorGear",
        inStock: true,
        colors: ["Black", "Navy", "Gray"]
    },
    {
        id: 9,
        name: "Leather Wallet",
        category: "accessories",
        price: 399.99,
        rating: 4.3,
        image: "👛",
        description: "Genuine leather wallet with multiple card slots and coin pocket.",
        brand: "LeatherCraft",
        inStock: true,
        colors: ["Brown", "Black"]
    },
    {
        id: 10,
        name: "Sunglasses",
        category: "accessories",
        price: 499.99,
        rating: 4.4,
        image: "🕶️",
        description: "Stylish sunglasses with UV protection and polarized lenses.",
        brand: "EyeStyle",
        inStock: true,
        colors: ["Black", "Brown", "Blue"]
    },
    {
        id: 11,
        name: "Watch Classic",
        category: "accessories",
        price: 1999.99,
        rating: 4.7,
        image: "⌚",
        description: "Elegant classic watch with leather strap and precise movement.",
        brand: "TimePiece",
        inStock: true,
        colors: ["Silver", "Gold"]
    },
    {
        id: 12,
        name: "Backpack",
        category: "accessories",
        price: 499.99,
        rating: 4.2,
        image: "🎒",
        description: "Durable backpack with multiple compartments and laptop sleeve.",
        brand: "BagCo",
        inStock: true,
        colors: ["Black", "Gray", "Blue"]
    },
    {
        id: 13,
        name: "Coffee Maker",
        category: "home",
        price: 1899.99,
        rating: 4.5,
        image: "☕",
        description: "Programmable coffee maker with built-in grinder and thermal carafe.",
        brand: "BrewMaster",
        inStock: true,
        colors: ["Black", "Stainless Steel"]
    },
    {
        id: 14,
        name: "Table Lamp",
        category: "home",
        price: 399.99,
        rating: 4.1,
        image: "💡",
        description: "Modern table lamp with adjustable brightness and touch control.",
        brand: "LightCo",
        inStock: true,
        colors: ["White", "Black", "Gold"]
    },
    {
        id: 15,
        name: "Garden Plant Pot",
        category: "home",
        price: 299.99,
        rating: 4.0,
        image: "🪴",
        description: "Ceramic plant pot with drainage holes and saucer included.",
        brand: "GardenStyle",
        inStock: true,
        colors: ["Terracotta", "White", "Blue"]
    },
    {
        id: 16,
        name: "Kitchen Blender",
        category: "home",
        price: 699.99,
        rating: 4.4,
        image: "🥤",
        description: "High-speed blender with multiple settings and durable blades.",
        brand: "KitchenPro",
        inStock: true,
        colors: ["Red", "Black", "Silver"]
    }
];



// Global Variables
let currentCategory = 'all';
let filteredProducts = [...products];
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const categoryTitle = document.getElementById('categoryTitle');
const productCountNumber = document.getElementById('productCountNumber');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const closeCart = document.getElementById('closeCart');
const productModal = document.getElementById('productModal');
const closeProduct = document.getElementById('closeProduct');
const overlay = document.getElementById('overlay');
const navLinks = document.querySelectorAll('.nav-link');
const minPriceInput = document.getElementById('minPrice');
const maxPriceInput = document.getElementById('maxPrice');
const sortBySelect = document.getElementById('sortBy');
const applyFiltersBtn = document.getElementById('applyFilters');
const clearFiltersBtn = document.getElementById('clearFilters');

// Initialize the application
function init() {
    displayProducts();
    setupEventListeners();
    updateCartCount();
}

// Setup Event Listeners
function setupEventListeners() {
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = e.target.dataset.category;
            setActiveCategory(category);
        });
    });

    // Cart
    cartBtn.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartModal);
    overlay.addEventListener('click', closeAllModals);

    // Product Modal
    closeProduct.addEventListener('click', closeProductModal);

    // Filters
    applyFiltersBtn.addEventListener('click', applyFilters);
    clearFiltersBtn.addEventListener('click', clearFilters);

    // Close modals with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
}

// Set Active Category
function setActiveCategory(category) {
    currentCategory = category;
    
    // Update navigation
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.category === category) {
            link.classList.add('active');
        }
    });

    // Update title
    const categoryNames = {
        'all': 'All Products',
        'electronics': 'Electronics',
        'clothing': 'Clothing',
        'accessories': 'Accessories',
        'home': 'Home & Garden'
    };
    
    categoryTitle.textContent = categoryNames[category];
    
    // Filter and display products
    filterProducts();
}

// Filter Products
function filterProducts() {
    filteredProducts = products.filter(product => {
        if (currentCategory !== 'all' && product.category !== currentCategory) {
            return false;
        }
        return true;
    });
    
    displayProducts();
}

// Apply Additional Filters
function applyFilters() {
    const minPrice = parseFloat(minPriceInput.value) || 0;
    const maxPrice = parseFloat(maxPriceInput.value) || Infinity;
    const sortBy = sortBySelect.value;

    // Filter by price
    filteredProducts = filteredProducts.filter(product => {
        return product.price >= minPrice && product.price <= maxPrice;
    });

    // Sort products
    switch (sortBy) {
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
    }

    displayProducts();
}

// Clear Filters
function clearFilters() {
    minPriceInput.value = '';
    maxPriceInput.value = '';
    sortBySelect.value = 'name';
    filterProducts();
}

// Display Products
function displayProducts() {
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-search"></i>
                <h3>No products found</h3>
                <p>Try adjusting your filters or browse a different category.</p>
            </div>
        `;
        productCountNumber.textContent = '0';
        return;
    }

    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                ${product.image}
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">₹${product.price.toFixed(2)}</div>
                <div class="product-rating">
                    <div class="stars">
                        ${generateStars(product.rating)}
                    </div>
                    <span class="rating-text">${product.rating}</span>
                </div>
                <div class="product-actions">
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                    <button class="view-details-btn" onclick="viewProductDetails(${product.id})">
                        <i class="fas fa-eye"></i> Details
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    productCountNumber.textContent = filteredProducts.length;
}

// Generate Stars
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    let stars = '';
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    return stars;
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartCount();
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    if (cartModal.style.display === 'block') {
        displayCart();
    }
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartCount();
        if (cartModal.style.display === 'block') {
            displayCart();
        }
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function displayCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-shopping-cart"></i>
                <h3>Your cart is empty</h3>
                <p>Add some products to get started!</p>
            </div>
        `;
        cartTotal.textContent = '0.00';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                ${item.image}
            </div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-quantity">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Modal Functions
function openCart() {
    displayCart();
    cartModal.style.display = 'block';
    overlay.style.display = 'block';
}

function closeCartModal() {
    cartModal.style.display = 'none';
    overlay.style.display = 'none';
}

function closeProductModal() {
    productModal.style.display = 'none';
    overlay.style.display = 'none';
}

function closeAllModals() {
    cartModal.style.display = 'none';
    productModal.style.display = 'none';
    overlay.style.display = 'none';
}

// Product Details
function viewProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    document.getElementById('modalProductName').textContent = product.name;
    
    document.getElementById('productDetails').innerHTML = `
        <div class="product-detail-image">
            ${product.image}
        </div>
        <div class="product-detail-info">
            <h4>${product.name}</h4>
            <p class="product-detail-description">${product.description}</p>
            <div class="product-detail-meta">
                <div class="meta-item">
                    <span class="meta-label">Category:</span>
                    <span class="meta-value">${product.category}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Brand:</span>
                    <span class="meta-value">${product.brand}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Price:</span>
                    <span class="meta-value">₹${product.price.toFixed(2)}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Rating:</span>
                    <span class="meta-value">${product.rating}/5 ${generateStars(product.rating)}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Availability:</span>
                    <span class="meta-value">${product.inStock ? 'In Stock' : 'Out of Stock'}</span>
                </div>
                <div class="meta-item">
                    <span class="meta-label">Colors:</span>
                    <span class="meta-value">${product.colors.join(', ')}</span>
                </div>
            </div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id}); closeProductModal();">
                <i class="fas fa-cart-plus"></i> Add to Cart - ₹${product.price.toFixed(2)}
            </button>
        </div>
    `;

    productModal.style.display = 'block';
    overlay.style.display = 'block';
}

// Notification System
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2ecc71;
        color: white; 
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Checkout Function
document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showNotification(`Order placed! Total: ₹${total.toFixed(2)}`);
    
    // Clear cart
    cart = [];
    updateCartCount();
    closeCartModal();
});

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init); 