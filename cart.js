document.addEventListener('DOMContentLoaded', () => {
    const cartWrap = document.getElementById('cart-content-wrap');

    const renderCart = () => {
        if (!window.cart || window.cart.length === 0) {
            cartWrap.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-bag" style="font-size: 4rem; color: var(--blush-pink-dark); margin-bottom: 20px;"></i>
                    <h2>Your cart is empty</h2>
                    <p style="margin: 15px 0 25px;">Looks like you haven't added any items to your cart yet.</p>
                    <a href="shop.html" class="btn btn-primary">Start Shopping</a>
                </div>
            `;
            return;
        }

        const subtotal = window.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shipping = subtotal > 2000 ? 0 : 150;
        const total = subtotal + shipping;

        const cartItemsHTML = window.cart.map((item, index) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h3 class="cart-item-title">${item.name}</h3>
                    <div class="cart-item-size">Size: ${item.size}</div>
                    <div class="cart-item-price">₹${item.price}</div>
                </div>
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
                </div>
                <button class="cart-item-remove" onclick="removeItem(${index})"><i class="fas fa-trash"></i></button>
            </div>
        `).join('');

        cartWrap.innerHTML = `
            <div class="cart-container">
                <div class="cart-items-section">
                    ${cartItemsHTML}
                </div>
                <div class="cart-summary-section">
                    <div class="summary-card">
                        <h3 style="margin-bottom: 20px; font-size: 1.5rem;">Order Summary</h3>
                        <div class="summary-row">
                            <span>Subtotal</span>
                            <span>₹${subtotal}</span>
                        </div>
                        <div class="summary-row">
                            <span>Shipping</span>
                            <span>${shipping === 0 ? 'Free' : '₹' + shipping}</span>
                        </div>
                        <div class="summary-row summary-total">
                            <span>Total</span>
                            <span>₹${total}</span>
                        </div>
                        <button class="btn btn-primary" style="width: 100%; margin-top: 20px;" onclick="window.location.href='checkout.html'">Proceed to Checkout</button>
                    </div>
                </div>
            </div>
        `;
    };

    window.updateQuantity = (index, change) => {
        const item = window.cart[index];
        const newQuantity = item.quantity + change;
        
        if (newQuantity > 0) {
            item.quantity = newQuantity;
        } else {
            // Remove if quantity becomes 0
            window.cart.splice(index, 1);
        }
        
        window.saveState();
        renderCart();
    };

    window.removeItem = (index) => {
        window.cart.splice(index, 1);
        window.saveState();
        renderCart();
    };

    // Initial render
    renderCart();
});
