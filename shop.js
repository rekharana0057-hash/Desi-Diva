document.addEventListener('DOMContentLoaded', () => {
    const productsContainer = document.getElementById('shop-products');
    const categoryFiltersContainer = document.getElementById('category-filters');
    const productCountSpan = document.getElementById('product-count');
    const sortSelect = document.getElementById('sort-select');
    const sizeCheckboxes = document.querySelectorAll('.size-cb');

    let currentProducts = [...window.productsData];
    let selectedCategories = [];
    let selectedSizes = [];

    // Initialize category filters
    const categories = window.getCategories();
    categoryFiltersContainer.innerHTML = categories.map(cat => `
        <label class="filter-label">
            <input type="checkbox" value="${cat}" class="cat-cb"> ${cat}
        </label>
    `).join('');

    // Pre-select category from URL if present
    const urlParams = new URLSearchParams(window.location.search);
    const urlCat = urlParams.get('category');
    if (urlCat) {
        const checkbox = document.querySelector(`.cat-cb[value="${urlCat}"]`);
        if (checkbox) {
            checkbox.checked = true;
            selectedCategories.push(urlCat);
        }
    }

    // Attach event listeners
    document.querySelectorAll('.cat-cb').forEach(cb => {
        cb.addEventListener('change', (e) => {
            if (e.target.checked) {
                selectedCategories.push(e.target.value);
            } else {
                selectedCategories = selectedCategories.filter(cat => cat !== e.target.value);
            }
            filterProducts();
        });
    });

    sizeCheckboxes.forEach(cb => {
        cb.addEventListener('change', (e) => {
            if (e.target.checked) {
                selectedSizes.push(e.target.value);
            } else {
                selectedSizes = selectedSizes.filter(size => size !== e.target.value);
            }
            filterProducts();
        });
    });

    sortSelect.addEventListener('change', filterProducts);

    // Filter Logic
    function filterProducts() {
        let filtered = [...window.productsData];

        // Filter by Category
        if (selectedCategories.length > 0) {
            filtered = filtered.filter(p => selectedCategories.includes(p.category));
        }

        // Filter by Size
        if (selectedSizes.length > 0) {
            filtered = filtered.filter(p => p.sizes.some(size => selectedSizes.includes(size)));
        }

        // Sort
        const sortValue = sortSelect.value;
        if (sortValue === 'price-low') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortValue === 'price-high') {
            filtered.sort((a, b) => b.price - a.price);
        }

        currentProducts = filtered;
        renderProducts();
    }

    // Render Logic
    function renderProducts() {
        if (currentProducts.length === 0) {
            productsContainer.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-light);">No products found matching your criteria.</div>';
        } else {
            productsContainer.innerHTML = currentProducts.map(p => window.createProductCard(p)).join('');
        }
        productCountSpan.textContent = `Showing ${currentProducts.length} products`;
    }

    // Initial render
    filterProducts();
});
