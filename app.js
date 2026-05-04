// Global State
let cart = JSON.parse(localStorage.getItem('desiDivaCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('desiDivaWishlist')) || [];

// Save state
const saveState = () => {
    localStorage.setItem('desiDivaCart', JSON.stringify(cart));
    localStorage.setItem('desiDivaWishlist', JSON.stringify(wishlist));
    updateBadges();
};

// Add to Cart
const addToCart = (productId, size, quantity = 1) => {
    const product = window.productsData.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId && item.size === size);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, size, quantity });
    }
    saveState();
    showToast(`Added ${product.name} to cart!`);
};

// Toggle Wishlist
const toggleWishlist = (productId) => {
    const index = wishlist.indexOf(productId);
    if (index > -1) {
        wishlist.splice(index, 1);
    } else {
        wishlist.push(productId);
    }
    saveState();
    return wishlist.includes(productId);
};

// Update Badges
const updateBadges = () => {
    const cartCount = document.getElementById('cart-count');
    const wishlistCount = document.getElementById('wishlist-count');
    
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }
    
    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
        wishlistCount.style.display = wishlist.length > 0 ? 'flex' : 'none';
    }
};

// Toast Notification System
const showToast = (message) => {
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 9999;
            display: flex;
            flex-direction: column;
            gap: 10px;
        `;
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        background-color: var(--blush-pink-dark);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        box-shadow: var(--shadow-md);
        font-family: var(--font-body);
        font-weight: 500;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
    `;
    
    toastContainer.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    }, 10);
    
    // Animate out and remove
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

// Mobile Menu Toggle
const setupMobileMenu = () => {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = 'var(--white)';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = 'var(--shadow-md)';
            }
        });
    }
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateBadges();
    setupMobileMenu();
});

// Create product card HTML
const createProductCard = (product) => {
    const isWishlisted = wishlist.includes(product.id);
    return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-img-wrap">
                <a href="product.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}">
                </a>
                <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="handleWishlistClick(this, ${product.id})">
                    <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title"><a href="product.html?id=${product.id}">${product.name}</a></h3>
                <div class="product-price">₹${product.price}</div>
                <button class="btn btn-primary" onclick="window.location.href='product.html?id=${product.id}'">View Details</button>
            </div>
        </div>
    `;
};

// Export global utilities to window
window.addToCart = addToCart;
window.toggleWishlist = toggleWishlist;
window.saveState = saveState;
window.createProductCard = createProductCard;

// Wishlist click handler for UI updates
window.handleWishlistClick = (btn, productId) => {
    const isNowWishlisted = toggleWishlist(productId);
    btn.classList.toggle('active', isNowWishlisted);
    const icon = btn.querySelector('i');
    icon.className = isNowWishlisted ? 'fas fa-heart' : 'far fa-heart';
};
