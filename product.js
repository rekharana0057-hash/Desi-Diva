document.addEventListener('DOMContentLoaded', () => {
    const detailWrap = document.getElementById('product-detail-wrap');
    
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (!productId || isNaN(productId)) {
        detailWrap.innerHTML = '<div style="text-align:center; padding:100px 0;"><h2>Product not found</h2><a href="shop.html" class="btn btn-primary" style="margin-top:20px;">Return to Shop</a></div>';
        return;
    }

    const product = window.productsData.find(p => p.id === productId);

    if (!product) {
        detailWrap.innerHTML = '<div style="text-align:center; padding:100px 0;"><h2>Product not found</h2><a href="shop.html" class="btn btn-primary" style="margin-top:20px;">Return to Shop</a></div>';
        return;
    }

    // Render Product
    const isWishlisted = window.wishlist.includes(product.id);
    
    detailWrap.innerHTML = `
        <div class="product-detail-container">
            <div class="product-image-col">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info-col">
                <div class="pd-category">${product.category} &rsaquo; ${product.subcategory}</div>
                <h1 class="pd-title">${product.name}</h1>
                <div style="margin-bottom: 15px; color: #ffb400;">
                    ${'<i class="fas fa-star"></i>'.repeat(Math.floor(product.rating))}
                    <span style="color: var(--text-light); font-size: 0.9rem; margin-left: 10px;">(${product.reviews} reviews)</span>
                </div>
                <div class="pd-price">₹${product.price}</div>
                <p class="pd-desc">${product.description}</p>
                
                <div class="size-selector">
                    <h4>Select Size</h4>
                    <div class="sizes-flex">
                        ${product.sizes.map(size => `<button class="size-btn" data-size="${size}">${size}</button>`).join('')}
                    </div>
                    <p id="size-error" style="color: red; margin-top: 10px; display: none; font-size: 0.9rem;">Please select a size first.</p>
                </div>

                <div class="action-btns">
                    <button class="btn btn-primary btn-add-cart" id="add-to-cart-btn">Add to Cart</button>
                    <button class="btn-wishlist ${isWishlisted ? 'active' : ''}" id="toggle-wishlist-btn">
                        <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `;

    // Add interactivity
    let selectedSize = null;
    const sizeBtns = document.querySelectorAll('.size-btn');
    const sizeError = document.getElementById('size-error');
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    const toggleWishlistBtn = document.getElementById('toggle-wishlist-btn');

    sizeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedSize = btn.dataset.size;
            sizeError.style.display = 'none';
        });
    });

    addToCartBtn.addEventListener('click', () => {
        if (!selectedSize) {
            sizeError.style.display = 'block';
            return;
        }
        window.addToCart(product.id, selectedSize, 1);
        addToCartBtn.innerHTML = '<i class="fas fa-check"></i> Added';
        setTimeout(() => {
            addToCartBtn.innerHTML = 'Add to Cart';
        }, 2000);
    });

    toggleWishlistBtn.addEventListener('click', () => {
        const isNowWishlisted = window.toggleWishlist(product.id);
        toggleWishlistBtn.classList.toggle('active', isNowWishlisted);
        const icon = toggleWishlistBtn.querySelector('i');
        icon.className = isNowWishlisted ? 'fas fa-heart' : 'far fa-heart';
    });
});
