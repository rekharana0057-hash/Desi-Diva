const products = [
    {
        id: 1,
        name: "Pastel Elegance Kurti",
        price: 1899,
        category: "Ethnic Wear",
        subcategory: "Modern Kurtis",
        image: "assets/images/product-1.jpeg",
        description: "A beautiful pastel kurti with delicate floral embroidery. Perfect for festive occasions and casual wear alike. Made with premium breathable cotton.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        rating: 4.8,
        reviews: 124
    },
    {
        id: 2,
        name: "Vintage Wash Bootcut Jeans",
        price: 2499,
        category: "Western & Fusion",
        subcategory: "Jeans",
        image: "assets/images/product-2.jpeg",
        description: "High-waisted bootcut jeans with a vintage wash finish. Flattering fit that hugs your curves and flares out gracefully at the bottom.",
        sizes: ["26", "28", "30", "32", "34"],
        rating: 4.5,
        reviews: 89
    },
    {
        id: 3,
        name: "Korean Style Mint Crop Top",
        price: 1299,
        category: "Western & Fusion",
        subcategory: "Korean Tops",
        image: "assets/images/product-3.jpeg",
        description: "A chic Korean-inspired crop top in mint green. Features a sweetheart neckline and subtle puff sleeves. Pair with high-waist denim.",
        sizes: ["XS", "S", "M", "L"],
        rating: 4.9,
        reviews: 210
    },
    {
        id: 4,
        name: "Blush Pink Midi Dress",
        price: 2899,
        category: "Dresses",
        subcategory: "Midi Dresses",
        image: "assets/images/product-4.jpeg",
        description: "Elegant blush pink midi dress with a fluid drape and a delicate tie-belt. Your perfect companion for evening parties or date nights.",
        sizes: ["S", "M", "L", "XL"],
        rating: 4.7,
        reviews: 156
    },
    {
        id: 5,
        name: "Lavender Peplum Top",
        price: 1599,
        category: "Western & Fusion",
        subcategory: "Peplum Tops",
        image: "assets/images/product-5.jpeg",
        description: "A lovely lavender peplum top with subtle ruffle details. Accentuates the waist beautifully while providing a comfortable fit.",
        sizes: ["S", "M", "L", "XL"],
        rating: 4.4,
        reviews: 78
    },
    {
        id: 6,
        name: "Classic Beige A-line Dress",
        price: 3199,
        category: "Dresses",
        subcategory: "A-line Dresses",
        image: "assets/images/product-6.jpeg",
        description: "Timeless beige A-line dress featuring a minimal aesthetic. Designed for maximum comfort and an effortlessly chic look.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        rating: 4.6,
        reviews: 92
    },
    {
        id: 7,
        name: "Indigo Block Print Kurti",
        price: 1999,
        category: "Ethnic Wear",
        subcategory: "Modern Kurtis",
        image: "assets/images/product-7.jpeg",
        description: "Modern indigo kurti with traditional block printing. Features a contemporary asymmetrical hemline.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        rating: 4.8,
        reviews: 145
    },
    {
        id: 8,
        name: "High Waist Wide Leg Jeans",
        price: 2299,
        category: "Western & Fusion",
        subcategory: "Jeans",
        image: "assets/images/product-8.jpeg",
        description: "Trendy high waist wide-leg jeans in a classic light blue wash. Essential for a relaxed, Pinterest-style aesthetic.",
        sizes: ["26", "28", "30", "32", "34"],
        rating: 4.7,
        reviews: 112
    },
    {
        id: 9,
        name: "Chic Bodycon Black Dress",
        price: 2799,
        category: "Dresses",
        subcategory: "Bodycon Dresses",
        image: "assets/images/product-9.jpeg",
        description: "A stunning black bodycon dress that offers a flattering silhouette. Features subtle ruched details and a side slit.",
        sizes: ["XS", "S", "M", "L"],
        rating: 4.9,
        reviews: 305
    },
    {
        id: 10,
        name: "Oversized Graphic Tee",
        price: 999,
        category: "Western & Fusion",
        subcategory: "T-Shirts",
        image: "assets/images/product-10.jpeg",
        description: "Comfortable oversized tee with a minimalist graphic print. Perfect for a casual, laid-back vibe.",
        sizes: ["S", "M", "L", "XL"],
        rating: 4.5,
        reviews: 67
    },
    {
        id: 11,
        name: "Peach Floral Maxi Dress",
        price: 3499,
        category: "Dresses",
        subcategory: "A-line Dresses",
        image: "assets/images/product-11.jpeg",
        description: "A gorgeous peach maxi dress adorned with delicate floral prints. Flowy, romantic, and perfectly suited for summer days.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        rating: 4.8,
        reviews: 189
    },
    {
        id: 12,
        name: "White Casual Button-down",
        price: 1499,
        category: "Western & Fusion",
        subcategory: "Casual Shirts",
        image: "assets/images/product-12.jpeg",
        description: "The classic white casual shirt. Breathable fabric with a slightly loose fit for that effortless, stylish look.",
        sizes: ["S", "M", "L", "XL"],
        rating: 4.6,
        reviews: 134
    }
];

// Helper to get all unique categories
const getCategories = () => [...new Set(products.map(p => p.category))];

// Export for module usage or just attach to window
window.productsData = products;
window.getCategories = getCategories;
