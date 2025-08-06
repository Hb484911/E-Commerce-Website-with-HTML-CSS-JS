// Products Database with INR pricing
const products = [
    {
        id: 1,
        name: "iPhone 14 Pro",
        price: 82900,
        category: "smartphones",
        description: "The latest iPhone with advanced camera system and A16 Bionic chip. Features ProRAW photography and Cinematic mode.",
        icon: "📱"
    },
    {
        id: 2,
        name: "Samsung Galaxy S23",
        price: 74999,
        category: "smartphones", 
        description: "Flagship Android phone with exceptional performance and camera quality. 200MP camera with enhanced night photography.",
        icon: "📱"
    },
    {
        id: 3,
        name: "MacBook Pro 16\"",
        price: 199900,
        category: "laptops",
        description: "Powerful laptop with M2 Pro chip, perfect for professionals and creators. 16GB RAM and 512GB SSD.",
        icon: "💻"
    },
    {
        id: 4,
        name: "Dell XPS 13",
        price: 108900,
        category: "laptops",
        description: "Ultra-portable laptop with stunning InfinityEdge display and long battery life. Intel 12th gen processor.",
        icon: "💻"
    },
    {
        id: 5,
        name: "AirPods Pro 2nd Gen",
        price: 20900,
        category: "accessories",
        description: "Wireless earbuds with active noise cancellation and spatial audio. Up to 6 hours of listening time.",
        icon: "🎧"
    },
    {
        id: 6,
        name: "Magic Mouse",
        price: 6500,
        category: "accessories",
        description: "Wireless mouse with multi-touch surface and rechargeable battery. Compatible with Mac and iPad.",
        icon: "🖱️"
    },
    {
        id: 7,
        name: "iPad Air 5th Gen",
        price: 49900,
        category: "accessories",
        description: "Versatile tablet with M1 chip, perfect for work and creativity. 10.9-inch Liquid Retina display.",
        icon: "📟"
    },
    {
        id: 8,
        name: "Surface Laptop 5",
        price: 99900,
        category: "laptops",
        description: "Elegant laptop with 13.5-inch touchscreen display and Windows 11. All-day battery life.",
        icon: "💻"
    },
    {
        id: 9,
        name: "OnePlus 11",
        price: 56999,
        category: "smartphones",
        description: "Flagship killer with Snapdragon 8 Gen 2 processor. 100W SuperVOOC fast charging technology.",
        icon: "📱"
    },
    {
        id: 10,
        name: "Sony WH-1000XM4",
        price: 24990,
        category: "accessories",
        description: "Industry-leading noise canceling headphones with 30-hour battery life. Premium sound quality.",
        icon: "🎧"
    },
    {
        id: 11,
        name: "HP Pavilion Gaming",
        price: 65999,
        category: "laptops",
        description: "Gaming laptop with NVIDIA GTX 1650 graphics. 15.6-inch Full HD display with 144Hz refresh rate.",
        icon: "💻"
    },
    {
        id: 12,
        name: "Apple Watch Series 8",
        price: 41900,
        category: "accessories",
        description: "Advanced health monitoring with ECG and blood oxygen monitoring. Always-On Retina display and crash detection.",
        icon: "⌚"
    }
];

// Shopping Cart
let cart = [];
let currentFilter = 'all';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartSidebar = document.getElementById('cartSidebar');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.querySelector('.cart-count');
const productModal = document.getElementById('productModal');
const checkoutModal = document.getElementById('checkoutModal');
const overlay = document.getElementById('overlay');

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
    setupEventListeners();
    updateCartDisplay();
});

// Setup Event Listeners
function setupEventListeners() {
    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            currentFilter = this.dataset.category;
            filterProducts(currentFilter);
        });
    });

    // Checkout form
    const checkoutForm = document.getElementById('checkoutForm');
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        processOrder();
    });

    // Smooth scrolling for navigation
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Close modals when clicking outside
    overlay.addEventListener('click', function() {
        closeModal();
        closeCheckoutModal();
    });
}

// Display Products
function displayProducts(productsToShow) {
    productsGrid.innerHTML = '';
    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">${product.icon}</div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-price">₹${product.price.toLocaleString('en-IN')}</p>
            <p class="product-description">${product.description}</p>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id}); event.stopPropagation();">Add to Cart</button>
        </div>
    `;
    
    // Add click event to open product modal
    card.addEventListener('click', function(e) {
        if (!e.target.classList.contains('add-to-cart-btn')) {
            openProductModal(product);
        }
    });
    
    return card;
}

// Filter Products
function filterProducts(category) {
    let filteredProducts;
    if (category === 'all') {
        filteredProducts = products;
    } else {
        filteredProducts = products.filter(product => product.category === category);
    }
    displayProducts(filteredProducts);
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    showAddToCartAnimation();
}

// Show Add to Cart Animation
function showAddToCartAnimation() {
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 200);
}

// Update Cart Display
function updateCartDisplay() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    cartItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">${item.icon}</div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="quantity-btn" onclick="removeFromCart(${item.id})" style="background: #ff4757; margin-left: 0.5rem;">×</button>
                </div>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    // Update total
    cartTotal.textContent = total.toLocaleString('en-IN');
    document.getElementById('checkoutTotal').textContent = total.toLocaleString('en-IN');
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartDisplay();
        }
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
}

// Toggle Cart Sidebar
function toggleCart() {
    cartSidebar.classList.toggle('open');
    overlay.classList.toggle('show');
}

// Open Product Modal
function openProductModal(product) {
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <div class="product-modal-content">
            <div class="product-modal-image">${product.icon}</div>
            <div class="product-modal-info">
                <h3>${product.name}</h3>
                <p class="product-modal-price">₹${product.price.toLocaleString('en-IN')}</p>
                <p class="product-modal-description">${product.description}</p>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id}); closeModal();">Add to Cart</button>
            </div>
        </div>
    `;
    
    productModal.classList.add('show');
    overlay.classList.add('show');
}

// Close Modal
function closeModal() {
    productModal.classList.remove('show');
    overlay.classList.remove('show');
}

// Open Checkout Modal
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    checkoutModal.classList.add('show');
    overlay.classList.add('show');
    toggleCart(); // Close cart sidebar
}

// Close Checkout Modal
function closeCheckoutModal() {
    checkoutModal.classList.remove('show');
    overlay.classList.remove('show');
}

// Process Order
function processOrder() {
    const formData = new FormData(document.getElementById('checkoutForm'));
    const orderData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        card: formData.get('card'),
        expiry: formData.get('expiry'),
        cvv: formData.get('cvv'),
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };
    
    // Simulate order processing
    showOrderConfirmation(orderData);
}

// Show Order Confirmation
function showOrderConfirmation(orderData) {
    const modalBody = checkoutModal.querySelector('.checkout-form');
    modalBody.innerHTML = `
        <div class="success-message">
            <h3>🎉 Order Placed Successfully!</h3>
            <p>Thank you for your purchase, ${orderData.name}!</p>
            <p><strong>Order Total: ₹${orderData.total.toLocaleString('en-IN')}</strong></p>
            <p>Order confirmation has been sent to ${orderData.email}</p>
            <p>Expected delivery: 3-5 business days</p>
            <button class="place-order-btn" onclick="completeOrder()">Continue Shopping</button>
        </div>
    `;
}

// Complete Order
function completeOrder() {
    cart = []; // Clear cart
    updateCartDisplay();
    closeCheckoutModal();
    
    // Reset checkout form
    document.getElementById('checkoutForm').reset();
    location.reload(); // Refresh page to reset checkout modal content
}

// Scroll to Products
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Format Currency (Indian Rupees)
function formatCurrency(amount) {
    return `₹${amount.toLocaleString('en-IN')}`;
}

// Search Functionality (Bonus Feature)
function searchProducts(query) {
    const searchResults = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
    );
    displayProducts(searchResults);
}

// Local Storage Functions (for cart persistence)
function saveCartToStorage() {
    const cartData = {
        cart: cart,
        timestamp: new Date().getTime()
    };
    // Note: localStorage not available in Claude artifacts
    // In a real implementation, you would use:
    // localStorage.setItem('techstore_cart', JSON.stringify(cartData));
}

function loadCartFromStorage() {
    // Note: localStorage not available in Claude artifacts
    // In a real implementation, you would use:
    // const savedCart = localStorage.getItem('techstore_cart');
    // if (savedCart) {
    //     const cartData = JSON.parse(savedCart);
    //     cart = cartData.cart || [];
    //     updateCartDisplay();
    // }
}

// Initialize cart from storage when page loads
// loadCartFromStorage();

// Save cart whenever it changes
function updateCartAndSave() {
    updateCartDisplay();
    saveCartToStorage();
}

// Error Handling
window.addEventListener('error', function(e) {
    console.error('An error occurred:', e.error);
});

// Keyboard Navigation Support
document.addEventListener('keydown', function(e) {
    // Escape key closes modals
    if (e.key === 'Escape') {
        closeModal();
        closeCheckoutModal();
        if (cartSidebar.classList.contains('open')) {
            toggleCart();
        }
    }
});

// Animation on Scroll (Intersection Observer)
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe product cards
    document.querySelectorAll('.product-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Call scroll animations after products are loaded
setTimeout(setupScrollAnimations, 100);