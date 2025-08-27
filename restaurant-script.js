// Restaurant Management System JavaScript

// Global variables
let cart = JSON.parse(localStorage.getItem('restaurantCart')) || [];
let orders = JSON.parse(localStorage.getItem('restaurantOrders')) || [];
let currentOrderType = 'delivery';
let currentCategory = 'indian';

// DOM elements - will be initialized after DOM loads
let hamburger, navMenu, cartModal;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Wait a bit for menu.js to load, then initialize
    setTimeout(() => {
        initializeApp();
        setupEventListeners();
        updateCartDisplay();
    }, 100);
});

function initializeApp() {
    // Update cart count
    updateCartCount();
    
    // Initialize order type
    selectOrderType('delivery');
    
    // Load menu from external data
    loadMenu();
    
    // Show default category after menu is loaded
    setTimeout(() => {
        showCategory('indian');
    }, 50);
}

function setupEventListeners() {
    // Initialize DOM elements
    hamburger = document.querySelector('.hamburger');
    navMenu = document.querySelector('.nav-menu');
    cartModal = document.getElementById('cartModal');
    
    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Form submission
    document.getElementById('customerOrderForm').addEventListener('submit', handleOrderSubmission);
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === cartModal) {
            toggleCart();
        }
    });
    
    // Close mobile menu when clicking on links
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Mobile menu functionality
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Smooth scrolling
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Load menu from external data
function loadMenu() {
    console.log('Loading menu...');
    const menuContainer = document.getElementById('menu-container');
    
    if (!menuContainer) {
        console.error('Menu container not found!');
        return;
    }
    
    // Check if menuData is available
    if (typeof menuData === 'undefined') {
        console.error('Menu data not loaded yet');
        return;
    }
    
    console.log('Menu data found:', Object.keys(menuData));
    
    // Create menu categories
    Object.keys(menuData).forEach(categoryId => {
        const category = menuData[categoryId];
        const categoryDiv = document.createElement('div');
        categoryDiv.id = categoryId;
        categoryDiv.className = 'menu-category';
        
        let categoryHTML = `<h3>${category.name}</h3><div class="menu-grid">`;
        
        category.items.forEach(item => {
            const featuredClass = item.featured ? 'featured' : '';
            categoryHTML += `
                <div class="menu-item ${featuredClass}">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="item-info">
                        <h4>${item.name}</h4>
                        <p>${item.description}</p>
                        <div class="item-price">₹${item.price}</div>
                        <button class="btn-add-cart" onclick="addToCart('${item.name}', ${item.price}, '${item.image}')">Add to Cart</button>
                    </div>
                </div>
            `;
        });
        
        categoryHTML += '</div>';
        categoryDiv.innerHTML = categoryHTML;
        menuContainer.appendChild(categoryDiv);
    });
    
    console.log('Menu loaded successfully! Categories created:', Object.keys(menuData).length);
}

// Menu category switching
function showCategory(categoryId) {
    currentCategory = categoryId;
    
    // Remove active class from all buttons and categories
    document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.menu-category').forEach(cat => cat.classList.remove('active'));
    
    // Add active class to clicked button and corresponding category
    const targetButton = Array.from(document.querySelectorAll('.category-btn')).find(btn => 
        btn.getAttribute('onclick').includes(categoryId)
    );
    if (targetButton) {
        targetButton.classList.add('active');
    }
    
    const categoryElement = document.getElementById(categoryId);
    if (categoryElement) {
        categoryElement.classList.add('active');
    }
}

// Order type selection
function selectOrderType(type) {
    currentOrderType = type;
    
    // Remove active class from all option cards
    document.querySelectorAll('.option-card').forEach(card => card.classList.remove('active'));
    
    // Add active class to selected option
    if (event && event.target) {
        event.target.classList.add('active');
    } else {
        // For programmatic calls, find the correct card
        const cards = document.querySelectorAll('.option-card');
        cards.forEach((card, index) => {
            if ((type === 'delivery' && index === 0) || 
                (type === 'pickup' && index === 1) || 
                (type === 'room-service' && index === 2)) {
                card.classList.add('active');
            }
        });
    }
    
    // Show/hide relevant form sections
    const deliverySection = document.getElementById('deliverySection');
    const roomServiceSection = document.getElementById('roomServiceSection');
    
    deliverySection.style.display = 'none';
    roomServiceSection.style.display = 'none';
    
    if (type === 'delivery') {
        deliverySection.style.display = 'block';
        // Make delivery fields required
        document.getElementById('deliveryAddress').required = true;
        document.getElementById('deliveryCity').required = true;
        document.getElementById('deliveryZip').required = true;
        // Remove room service requirements
        document.getElementById('roomNumber').required = false;
        document.getElementById('guestName').required = false;
    } else if (type === 'room-service') {
        roomServiceSection.style.display = 'block';
        // Make room service fields required
        document.getElementById('roomNumber').required = true;
        document.getElementById('guestName').required = true;
        // Remove delivery requirements
        document.getElementById('deliveryAddress').required = false;
        document.getElementById('deliveryCity').required = false;
        document.getElementById('deliveryZip').required = false;
    } else {
        // Pickup - no additional fields required
        document.getElementById('deliveryAddress').required = false;
        document.getElementById('deliveryCity').required = false;
        document.getElementById('deliveryZip').required = false;
        document.getElementById('roomNumber').required = false;
        document.getElementById('guestName').required = false;
    }
    
    updateOrderSummary();
}

// Cart functionality
function addToCart(name, price, image) {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }
    
    localStorage.setItem('restaurantCart', JSON.stringify(cart));
    updateCartDisplay();
    showMessage(`${name} added to cart!`, 'success');
}

function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    localStorage.setItem('restaurantCart', JSON.stringify(cart));
    updateCartDisplay();
}

function updateQuantity(name, change) {
    const item = cart.find(item => item.name === name);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(name);
        } else {
            localStorage.setItem('restaurantCart', JSON.stringify(cart));
            updateCartDisplay();
        }
    }
}

function clearCart() {
    cart = [];
    localStorage.setItem('restaurantCart', JSON.stringify(cart));
    updateCartDisplay();
    showMessage('Cart cleared', 'success');
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function updateCartDisplay() {
    updateCartCount();
    updateCartModal();
    updateOrderSummary();
}

function updateCartModal() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = '0.00';
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        html += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="price">₹${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="updateQuantity('${item.name}', -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity('${item.name}', 1)">+</button>
                </div>
            </div>
        `;
    });
    
    cartItems.innerHTML = html;
    cartTotal.textContent = total.toFixed(2);
}

function updateOrderSummary() {
    const orderSummary = document.getElementById('orderSummary');
    const subtotalEl = document.getElementById('subtotal');
    const deliveryFeeEl = document.getElementById('deliveryFee');
    const taxEl = document.getElementById('tax');
    const grandTotalEl = document.getElementById('grandTotal');
    
    if (cart.length === 0) {
        orderSummary.innerHTML = '<p class="empty-cart">Your cart is empty. Add items from the menu above.</p>';
        subtotalEl.textContent = '$0.00';
        deliveryFeeEl.textContent = '$0.00';
        taxEl.textContent = '$0.00';
        grandTotalEl.textContent = '$0.00';
        return;
    }
    
    let html = '';
    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        html += `
            <div class="order-item">
                <span>${item.name} x${item.quantity}</span>
                <span>₹${itemTotal.toFixed(2)}</span>
            </div>
        `;
    });
    
    // Calculate fees and tax (Indian context)
    const deliveryFee = currentOrderType === 'delivery' ? 50.00 : 0.00; // ₹50 delivery fee
    const tax = subtotal * 0.05; // 5% GST
    const grandTotal = subtotal + deliveryFee + tax;
    
    orderSummary.innerHTML = html;
    subtotalEl.textContent = `₹${subtotal.toFixed(2)}`;
    deliveryFeeEl.textContent = `₹${deliveryFee.toFixed(2)}`;
    taxEl.textContent = `₹${tax.toFixed(2)}`;
    grandTotalEl.textContent = `₹${grandTotal.toFixed(2)}`;
}

function toggleCart() {
    cartModal.style.display = cartModal.style.display === 'block' ? 'none' : 'block';
}

function proceedToOrder() {
    toggleCart();
    scrollToSection('order');
}

// Order submission
function handleOrderSubmission(e) {
    e.preventDefault();
    
    if (cart.length === 0) {
        showMessage('Your cart is empty. Please add items before placing an order.', 'error');
        return;
    }
    
    // Collect form data
    const orderData = {
        orderId: generateOrderId(),
        orderType: currentOrderType,
        customerName: document.getElementById('customerName').value,
        customerPhone: document.getElementById('customerPhone').value,
        customerEmail: document.getElementById('customerEmail').value,
        paymentMethod: document.getElementById('paymentMethod').value,
        specialRequests: document.getElementById('specialRequests').value,
        items: [...cart],
        subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        deliveryFee: currentOrderType === 'delivery' ? 50.00 : 0.00,
        tax: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.05,
        total: 0,
        status: 'pending',
        orderDate: new Date().toISOString(),
        estimatedTime: getEstimatedTime()
    };
    
    // Add order type specific data
    if (currentOrderType === 'delivery') {
        orderData.deliveryAddress = document.getElementById('deliveryAddress').value;
        orderData.deliveryCity = document.getElementById('deliveryCity').value;
        orderData.deliveryZip = document.getElementById('deliveryZip').value;
        orderData.deliveryInstructions = document.getElementById('deliveryInstructions').value;
    } else if (currentOrderType === 'room-service') {
        orderData.roomNumber = document.getElementById('roomNumber').value;
        orderData.guestName = document.getElementById('guestName').value;
    }
    
    orderData.total = orderData.subtotal + orderData.deliveryFee + orderData.tax;
    
    // Save order
    orders.push(orderData);
    localStorage.setItem('restaurantOrders', JSON.stringify(orders));
    
    // Show confirmation
    showOrderConfirmation(orderData);
    
    // Clear cart and form
    clearCart();
    document.getElementById('customerOrderForm').reset();
    selectOrderType('delivery');
}

function generateOrderId() {
    const prefix = 'ORD';
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return prefix + timestamp + random;
}

function getEstimatedTime() {
    const baseTime = {
        'pickup': 20,
        'delivery': 45,
        'room-service': 30
    };
    
    const additional = Math.floor(cart.length / 3) * 5; // Add 5 minutes per 3 items
    return baseTime[currentOrderType] + additional;
}

function showOrderConfirmation(order) {
    const confirmationHtml = `
        <div class="order-confirmation">
            <h3>🎉 Order Confirmed!</h3>
            <p><strong>Order ID:</strong> ${order.orderId}</p>
            <p><strong>Estimated ${order.orderType === 'pickup' ? 'Ready' : 'Delivery'} Time:</strong> ${order.estimatedTime} minutes</p>
            <p><strong>Total:</strong> ₹${order.total.toFixed(2)}</p>
            <p>A confirmation email has been sent to ${order.customerEmail}</p>
            ${order.orderType === 'delivery' ? 
                `<p>We'll deliver to: ${order.deliveryAddress}, ${order.deliveryCity} ${order.deliveryZip}</p>` :
                order.orderType === 'room-service' ? 
                `<p>Room service to Room ${order.roomNumber}</p>` :
                '<p>Your order will be ready for pickup at our restaurant</p>'
            }
        </div>
    `;
    
    // Create modal for confirmation
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 3000;
    `;
    
    const content = document.createElement('div');
    content.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 15px;
        max-width: 500px;
        width: 90%;
        text-align: center;
    `;
    
    content.innerHTML = confirmationHtml + '<button onclick="this.closest(\'.order-modal\').remove()" class="btn-primary" style="margin-top: 1rem;">Close</button>';
    modal.appendChild(content);
    modal.className = 'order-modal';
    document.body.appendChild(modal);
    
    // Auto-remove after 10 seconds
    setTimeout(() => {
        modal.remove();
    }, 10000);
}

function showMessage(message, type = 'success') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.success-message, .error-message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'success' ? 'success-message' : 'error-message';
    messageDiv.textContent = message;
    
    // Insert message at the top of the body
    document.body.insertBefore(messageDiv, document.body.firstChild);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
    
    // Scroll to top to show the message
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Kitchen simulation (for demonstration)
function simulateKitchen() {
    orders.forEach(order => {
        if (order.status === 'pending') {
            // Simulate order processing
            setTimeout(() => {
                order.status = 'preparing';
                localStorage.setItem('restaurantOrders', JSON.stringify(orders));
            }, 2000);
            
            setTimeout(() => {
                order.status = 'ready';
                localStorage.setItem('restaurantOrders', JSON.stringify(orders));
                
                if ('Notification' in window && Notification.permission === 'granted') {
                    new Notification(`Order ${order.orderId} is ready!`);
                }
            }, order.estimatedTime * 60000); // Convert minutes to milliseconds
        }
    });
}

// Request notification permission
if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
}

// Export functions for global access
window.scrollToSection = scrollToSection;
window.showCategory = showCategory;
window.selectOrderType = selectOrderType;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.clearCart = clearCart;
window.toggleCart = toggleCart;
window.proceedToOrder = proceedToOrder;

// Initialize kitchen simulation
simulateKitchen();
