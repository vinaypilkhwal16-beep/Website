/* ==========================================
   PRODUCTS DATA
   ========================================== */
const products = [
    {
        id: "astrix-quantum",
        title: "Astrix Quantum",
        category: "Futuristic",
        price: 220.00,
        rating: 4.9,
        badge: "Limited Drop",
        image: "assets/astrix_quantum.png",
        colors: [
            { name: "Neon Sage", hex: "#74c69d" },
            { name: "Forest Tint", hex: "#2d6a4f" },
            { name: "Carbon Grey", hex: "#2b2d42" }
        ],
        description: "Designed for the bold, the Astrix Quantum combines active neon lighting accents with aerospace-grade bio-foam cushioning. Its adaptive knit upper moves naturally with your stride, delivering zero-gravity comfort and high-energy return.",
        specs: [
            "Light-up LED details",
            "Bio-TPU supportive frame",
            "100% Recycled ocean plastic knit",
            "Air-gel hybrid midsole"
        ]
    },
    {
        id: "astrix-apex",
        title: "Astrix Apex",
        category: "Athletic",
        price: 180.00,
        rating: 4.8,
        badge: "Performance",
        image: "assets/astrix_apex.png",
        colors: [
            { name: "Sage Silver", hex: "#b7e4c7" },
            { name: "Shadow Black", hex: "#111111" },
            { name: "Summit White", hex: "#f8f9fa" }
        ],
        description: "The Astrix Apex is engineered for pure athletic performance. Featuring a full-length carbon fiber propulsion plate and a grippy honeycomb tread, it maximizes force transfer and pace efficiency while looking incredibly sleek in sage and carbon.",
        specs: [
            "Carbon fiber propulsion plate",
            "Sage-green breathable mesh",
            "High-traction rubber outsole",
            "Ultra-lightweight (210g)"
        ]
    },
    {
        id: "astrix-zenith",
        title: "Astrix Zenith",
        category: "Minimalist",
        price: 140.00,
        rating: 4.7,
        badge: "Eco-Friendly",
        image: "assets/astrix_zenith.png",
        colors: [
            { name: "Mint Suede", hex: "#d8f3dc" },
            { name: "Warm Sand", hex: "#e6ccb2" },
            { name: "Slate Grey", hex: "#8d99ae" }
        ],
        description: "Pure simplicity. The Astrix Zenith is your everyday luxury trainer, designed with mint-green premium organic suede, organic cotton linings, and natural rubber soles. Effortlessly elegant, exceptionally clean, and highly versatile.",
        specs: [
            "Certified organic suede upper",
            "Biodegradable cork insole",
            "Natural vulcanized rubber sole",
            "Recycled cotton laces"
        ]
    },
    {
        id: "astrix-vortex",
        title: "Astrix Vortex",
        category: "Avant-Garde",
        price: 260.00,
        rating: 4.9,
        badge: "Limited Drop",
        image: "assets/astrix_vortex.png",
        colors: [
            { name: "Olive Seafoam", hex: "#52b788" },
            { name: "Cyber Volt", hex: "#d8f3dc" },
            { name: "Stealth", hex: "#2b2d42" }
        ],
        description: "An artistic expression of future footwear. The Astrix Vortex breaks boundaries with its multi-layered olive structures, see-through window panels, and a bubbly seafoam outsole. It's not just a sneaker; it's a statement.",
        specs: [
            "Semi-translucent side panels",
            "Chunky bubble-cushion outsole",
            "Multi-layered leather/mesh",
            "Reinforced speed-lacing system"
        ]
    }
];

/* ==========================================
   APP STATE
   ========================================== */
let cart = JSON.parse(localStorage.getItem("astrix_cart")) || [];
let activeCategory = "all";
let searchQuery = "";
let currentSort = "featured";
let selectedProduct = null;
let selectedColor = "";
let selectedSize = "9";
let checkoutStep = 1;

/* ==========================================
   DOM ELEMENTS CACHE
   ========================================== */
const header = document.getElementById("main-header");
const navMenu = document.getElementById("nav-menu");
const btnMobileMenu = document.getElementById("btn-mobile-menu");

// Search
const btnSearchToggle = document.getElementById("btn-search-toggle");
const btnSearchClose = document.getElementById("btn-search-close");
const searchOverlayBar = document.getElementById("search-overlay-bar");
const inputSearchQuery = document.getElementById("input-search-query");

// Hero Interactive
const heroInteractiveImg = document.getElementById("hero-interactive-img");
const showcaseThumbs = document.querySelectorAll(".showcase-thumb");

// Shop elements
const productsGrid = document.getElementById("products-grid-container");
const categoryTabs = document.getElementById("category-tabs-container");
const inputShopSearch = document.getElementById("input-shop-search");
const selectSort = document.getElementById("select-sort");

// Cart Drawer elements
const btnCartToggle = document.getElementById("btn-cart-toggle");
const cartBadgeCount = document.getElementById("cart-badge-count");
const cartDrawerContainer = document.getElementById("cart-drawer-container");
const btnCartDrawerClose = document.getElementById("btn-cart-drawer-close");
const cartDrawerOverlayBg = document.getElementById("cart-drawer-overlay-bg");
const cartItemsListContainer = document.getElementById("cart-items-list-container");
const cartDrawerItemCount = document.getElementById("cart-drawer-item-count");
const cartDrawerSubtotal = document.getElementById("cart-drawer-subtotal");
const btnCartCheckout = document.getElementById("btn-cart-checkout");

// Product Detail Modal elements
const productDetailModal = document.getElementById("product-detail-modal");
const btnProductModalClose = document.getElementById("btn-product-modal-close");
const productModalOverlayBg = document.getElementById("product-modal-overlay-bg");
const productModalImage = document.getElementById("product-modal-image");
const productModalCategory = document.getElementById("product-modal-category");
const productModalTitle = document.getElementById("product-modal-title");
const productModalStars = document.getElementById("product-modal-stars");
const productModalRatingVal = document.getElementById("product-modal-rating-val");
const productModalPrice = document.getElementById("product-modal-price");
const productModalDesc = document.getElementById("product-modal-desc");
const productModalColors = document.getElementById("product-modal-colors");
const productModalSizes = document.getElementById("product-modal-sizes");
const btnModalAddToCart = document.getElementById("btn-modal-add-to-cart");
const productModalSpecs = document.getElementById("product-modal-specs");

// Checkout Modal elements
const checkoutModal = document.getElementById("checkout-modal");
const btnCheckoutModalClose = document.getElementById("btn-checkout-modal-close");
const checkoutModalOverlayBg = document.getElementById("checkout-modal-overlay-bg");
const checkoutForm = document.getElementById("checkout-form");
const checkoutStep1 = document.getElementById("checkout-step-1");
const checkoutStep2 = document.getElementById("checkout-step-2");
const stepIndicatorShipping = document.getElementById("step-indicator-shipping");
const stepIndicatorPayment = document.getElementById("step-indicator-payment");
const btnShippingNext = document.getElementById("btn-shipping-next");
const btnPaymentPrev = document.getElementById("btn-payment-prev");
const btnSubmitOrder = document.getElementById("btn-submit-order");
const checkoutSummaryItems = document.getElementById("checkout-summary-items");
const checkoutSummarySubtotal = document.getElementById("checkout-summary-subtotal");
const checkoutSummaryTotal = document.getElementById("checkout-summary-total");

// Success Modal elements
const orderSuccessModal = document.getElementById("order-success-modal");
const btnSuccessClose = document.getElementById("btn-success-close");
const successEmailDisplay = document.getElementById("success-email-display");
const successOrderId = document.getElementById("success-order-id");
const confettiContainer = document.getElementById("confetti-container");

// Newsletter Form
const newsletterForm = document.getElementById("newsletter-form-element");
const newsletterEmail = document.getElementById("newsletter-email");
const newsletterStatus = document.getElementById("newsletter-status-message");

/* ==========================================
   INITIALIZATION & EVENT LISTENERS
   ========================================== */
function init() {
    renderProducts();
    updateCartCount();
    setupEventListeners();
}

function setupEventListeners() {
    // Header shadow on scroll
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = "var(--shadow-md)";
            header.style.padding = "8px 0";
        } else {
            header.style.boxShadow = "none";
            header.style.padding = "0";
        }
    });

    // Mobile Menu
    btnMobileMenu.addEventListener("click", () => {
        btnMobileMenu.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // Close mobile menu when nav link clicked
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", (e) => {
            document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
            e.target.classList.add("active");
            btnMobileMenu.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });

    // Search Toggle
    btnSearchToggle.addEventListener("click", () => {
        searchOverlayBar.classList.toggle("active");
        if (searchOverlayBar.classList.contains("active")) {
            inputSearchQuery.focus();
        }
    });
    btnSearchClose.addEventListener("click", () => {
        searchOverlayBar.classList.remove("active");
        inputSearchQuery.value = "";
        searchQuery = "";
        renderProducts();
    });
    inputSearchQuery.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderProducts();
    });

    // Hero Interactive Images
    showcaseThumbs.forEach(thumb => {
        thumb.addEventListener("click", (e) => {
            showcaseThumbs.forEach(t => t.classList.remove("active"));
            const currentThumb = e.currentTarget;
            currentThumb.classList.add("active");
            
            // Fade-out and Fade-in image
            heroInteractiveImg.style.opacity = "0";
            heroInteractiveImg.style.transform = "rotate(-20deg) scale(0.9)";
            
            setTimeout(() => {
                heroInteractiveImg.src = currentThumb.dataset.target;
                heroInteractiveImg.style.opacity = "1";
                heroInteractiveImg.style.transform = "rotate(-15deg) scale(1)";
            }, 250);
        });
    });

    // Shop Controls
    categoryTabs.addEventListener("click", (e) => {
        if (e.target.classList.contains("tab-btn")) {
            document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
            e.target.classList.add("active");
            activeCategory = e.target.dataset.category;
            renderProducts();
        }
    });

    inputShopSearch.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderProducts();
    });

    selectSort.addEventListener("change", (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    // Cart Drawer Toggle
    btnCartToggle.addEventListener("click", openCartDrawer);
    btnCartDrawerClose.addEventListener("click", closeCartDrawer);
    cartDrawerOverlayBg.addEventListener("click", closeCartDrawer);

    // Product Modal Toggle
    btnProductModalClose.addEventListener("click", closeProductModal);
    productModalOverlayBg.addEventListener("click", closeProductModal);

    // Detail Modal Color/Size Selectors
    productModalColors.addEventListener("click", (e) => {
        if (e.target.classList.contains("color-dot")) {
            document.querySelectorAll(".color-dot").forEach(d => d.classList.remove("active"));
            e.target.classList.add("active");
            selectedColor = e.target.dataset.colorName;
        }
    });

    productModalSizes.addEventListener("click", (e) => {
        if (e.target.classList.contains("size-btn")) {
            document.querySelectorAll(".size-btn").forEach(btn => btn.classList.remove("active"));
            e.target.classList.add("active");
            selectedSize = e.target.innerText;
        }
    });

    btnModalAddToCart.addEventListener("click", () => {
        if (selectedProduct) {
            addToCart(selectedProduct.id, selectedSize, selectedColor);
            closeProductModal();
            openCartDrawer();
        }
    });

    // Cart Operations
    cartItemsListContainer.addEventListener("click", (e) => {
        const itemElement = e.target.closest(".cart-item");
        if (!itemElement) return;

        const id = itemElement.dataset.id;
        const size = itemElement.dataset.size;
        const color = itemElement.dataset.color;

        if (e.target.classList.contains("minus-btn")) {
            updateCartItemQuantity(id, size, color, -1);
        } else if (e.target.classList.contains("plus-btn")) {
            updateCartItemQuantity(id, size, color, 1);
        } else if (e.target.closest(".cart-item-remove")) {
            removeFromCart(id, size, color);
        }
    });

    // Checkout Flow
    btnCartCheckout.addEventListener("click", () => {
        if (cart.length === 0) return;
        closeCartDrawer();
        openCheckoutModal();
    });

    btnCheckoutModalClose.addEventListener("click", closeCheckoutModal);
    checkoutModalOverlayBg.addEventListener("click", closeCheckoutModal);

    btnShippingNext.addEventListener("click", () => {
        if (validateShippingForm()) {
            goToCheckoutStep(2);
        }
    });

    btnPaymentPrev.addEventListener("click", () => {
        goToCheckoutStep(1);
    });

    checkoutForm.addEventListener("submit", (e) => {
        e.preventDefault();
        submitOrder();
    });

    // Success Modal Close
    btnSuccessClose.addEventListener("click", closeSuccessModal);

    // Newsletter Submission
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailVal = newsletterEmail.value.trim();
        if (emailVal) {
            newsletterStatus.className = "newsletter-status success";
            newsletterStatus.innerText = "Welcome to Astrix! Enjoy 15% off your first purchase.";
            newsletterEmail.value = "";
            setTimeout(() => {
                newsletterStatus.innerText = "";
            }, 6000);
        }
    });
}

/* ==========================================
   PRODUCT RENDERING & FILTERING
   ========================================== */
function renderProducts() {
    let filteredList = [...products];

    // Filter by Category
    if (activeCategory !== "all") {
        filteredList = filteredList.filter(p => p.category === activeCategory);
    }

    // Filter by Search Query
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filteredList = filteredList.filter(p => 
            p.title.toLowerCase().includes(query) || 
            p.category.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );
    }

    // Sort Products
    if (currentSort === "price-low") {
        filteredList.sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-high") {
        filteredList.sort((a, b) => b.price - a.price);
    } else if (currentSort === "rating") {
        filteredList.sort((a, b) => b.rating - a.rating);
    }

    // Render HTML
    if (filteredList.length === 0) {
        productsGrid.innerHTML = `
            <div class="empty-results" style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-secondary);">
                <i class="fa-solid fa-face-frown" style="font-size: 3rem; color: var(--accent-light); margin-bottom: 16px;"></i>
                <h3>No models found matching your filters.</h3>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = filteredList.map(product => {
        const ratingStars = getRatingStarsHTML(product.rating);
        return `
            <div class="product-card">
                ${product.badge ? `<span class="badge-tag ${product.category === 'Minimalist' ? 'eco' : ''}">${product.badge}</span>` : ''}
                <div class="product-card-visual" onclick="openProductModal('${product.id}')">
                    <img src="${product.image}" alt="${product.title}">
                    <div class="quick-view-overlay">
                        <button class="quick-view-btn">Quick View</button>
                    </div>
                </div>
                <div class="product-card-info">
                    <span class="product-card-category">${product.category}</span>
                    <h3 class="product-card-title">${product.title}</h3>
                    <div class="product-card-rating">
                        <span class="stars">${ratingStars}</span>
                        <span class="rating-val">${product.rating}</span>
                    </div>
                    <div class="product-card-footer">
                        <span class="product-card-price">$${product.price.toFixed(2)}</span>
                        <button class="card-add-btn" onclick="quickAddToCart('${product.id}')" aria-label="Add ${product.title} to Bag">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

function getRatingStarsHTML(rating) {
    let stars = "";
    const rounded = Math.round(rating);
    for (let i = 1; i <= 5; i++) {
        if (i <= rounded) {
            stars += '<i class="fa-solid fa-star"></i>';
        } else {
            stars += '<i class="fa-regular fa-star"></i>';
        }
    }
    return stars;
}

/* ==========================================
   CART OPERATIONS & RENDER
   ========================================== */
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadgeCount.innerText = totalItems;
    cartDrawerItemCount.innerText = totalItems;
    
    // Save to LocalStorage
    localStorage.setItem("astrix_cart", JSON.stringify(cart));
    
    renderCart();
}

function renderCart() {
    if (cart.length === 0) {
        cartItemsListContainer.innerHTML = `
            <div class="empty-cart-message">
                <i class="fa-solid fa-bag-shopping"></i>
                <p>Your bag is empty.</p>
                <a href="#shop" class="btn btn-outline" style="margin-top: 20px; font-size: 0.85rem;" onclick="closeCartDrawer()">Shop Collection</a>
            </div>
        `;
        cartDrawerSubtotal.innerText = "$0.00";
        return;
    }

    cartItemsListContainer.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.productId);
        if (!product) return "";
        return `
            <div class="cart-item" data-id="${item.productId}" data-size="${item.size}" data-color="${item.color}">
                <div class="cart-item-img">
                    <img src="${product.image}" alt="${product.title}">
                </div>
                <div class="cart-item-details">
                    <h4>${product.title}</h4>
                    <p class="cart-item-meta">US Men ${item.size} / ${item.color}</p>
                    <div class="cart-item-stepper">
                        <button class="stepper-btn minus-btn" aria-label="Decrease quantity">-</button>
                        <span class="stepper-val">${item.quantity}</span>
                        <button class="stepper-btn plus-btn" aria-label="Increase quantity">+</button>
                    </div>
                </div>
                <div class="cart-item-actions">
                    <span class="cart-item-price">$${(product.price * item.quantity).toFixed(2)}</span>
                    <button class="cart-item-remove" aria-label="Remove item"><i class="fa-solid fa-trash-can"></i></button>
                </div>
            </div>
        `;
    }).join("");

    const subtotal = calculateCartSubtotal();
    cartDrawerSubtotal.innerText = `$${subtotal.toFixed(2)}`;
}

function calculateCartSubtotal() {
    return cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.productId);
        return sum + (product ? product.price * item.quantity : 0);
    }, 0);
}

function addToCart(productId, size, color) {
    const existingItemIndex = cart.findIndex(item => 
        item.productId === productId && 
        item.size === size && 
        item.color === color
    );

    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += 1;
    } else {
        cart.push({
            productId,
            size,
            color,
            quantity: 1
        });
    }

    updateCartCount();
}

function quickAddToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const defaultColor = product.colors[0].name;
        addToCart(productId, "9", defaultColor);
        openCartDrawer();
    }
}

function updateCartItemQuantity(productId, size, color, delta) {
    const itemIndex = cart.findIndex(item => 
        item.productId === productId && 
        item.size === size && 
        item.color === color
    );

    if (itemIndex > -1) {
        cart[itemIndex].quantity += delta;
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        updateCartCount();
    }
}

function removeFromCart(productId, size, color) {
    const itemIndex = cart.findIndex(item => 
        item.productId === productId && 
        item.size === size && 
        item.color === color
    );

    if (itemIndex > -1) {
        cart.splice(itemIndex, 1);
        updateCartCount();
    }
}

/* ==========================================
   CART DRAWER & DETAILS MODAL
   ========================================== */
function openCartDrawer() {
    cartDrawerContainer.classList.add("active");
    document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeCartDrawer() {
    cartDrawerContainer.classList.remove("active");
    document.body.style.overflow = "";
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    selectedProduct = product;
    selectedColor = product.colors[0].name;
    selectedSize = "9"; // default

    productModalImage.src = product.image;
    productModalImage.alt = product.title;
    productModalCategory.innerText = product.category;
    productModalTitle.innerText = product.title;
    productModalStars.innerHTML = getRatingStarsHTML(product.rating);
    productModalRatingVal.innerText = product.rating;
    productModalPrice.innerText = `$${product.price.toFixed(2)}`;
    productModalDesc.innerText = product.description;

    // Render Color Options
    productModalColors.innerHTML = product.colors.map((color, index) => `
        <span class="color-dot ${index === 0 ? 'active' : ''}" 
              style="background-color: ${color.hex};" 
              data-color-name="${color.name}"
              title="${color.name}"></span>
    `).join("");

    // Reset size selectors to default "9" active
    const sizeBtns = productModalSizes.querySelectorAll(".size-btn");
    sizeBtns.forEach(btn => {
        if (btn.innerText === "9") {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    // Render specs
    productModalSpecs.innerHTML = product.specs.map(spec => `
        <li>${spec}</li>
    `).join("");

    productDetailModal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeProductModal() {
    productDetailModal.classList.remove("active");
    selectedProduct = null;
    document.body.style.overflow = "";
}

/* ==========================================
   CHECKOUT FLOW
   ========================================== */
function openCheckoutModal() {
    checkoutStep = 1;
    goToCheckoutStep(1);
    
    // Reset forms
    checkoutForm.reset();
    
    // Render Order Summary
    const subtotal = calculateCartSubtotal();
    checkoutSummaryItems.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.productId);
        if (!product) return "";
        return `
            <div class="checkout-summary-item">
                <div>
                    <span class="checkout-item-title">${product.title}</span>
                    <div class="checkout-item-meta">US Men ${item.size} / ${item.color} (x${item.quantity})</div>
                </div>
                <span class="checkout-item-right">$${(product.price * item.quantity).toFixed(2)}</span>
            </div>
        `;
    }).join("");

    checkoutSummarySubtotal.innerText = `$${subtotal.toFixed(2)}`;
    checkoutSummaryTotal.innerText = `$${subtotal.toFixed(2)}`;
    btnSubmitOrder.innerText = `Complete Order ($${subtotal.toFixed(2)})`;

    checkoutModal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeCheckoutModal() {
    checkoutModal.classList.remove("active");
    document.body.style.overflow = "";
}

function goToCheckoutStep(step) {
    checkoutStep = step;
    if (step === 1) {
        checkoutStep1.classList.remove("hidden");
        checkoutStep2.classList.add("hidden");
        stepIndicatorShipping.classList.add("active");
        stepIndicatorPayment.classList.remove("active");
    } else if (step === 2) {
        checkoutStep1.classList.add("hidden");
        checkoutStep2.classList.remove("hidden");
        stepIndicatorShipping.classList.add("active");
        stepIndicatorPayment.classList.add("active");
    }
}

function validateShippingForm() {
    const fields = [
        "shipping-first-name",
        "shipping-last-name",
        "shipping-email",
        "shipping-address",
        "shipping-city",
        "shipping-zip"
    ];
    
    let isValid = true;
    fields.forEach(fieldId => {
        const input = document.getElementById(fieldId);
        if (!input.checkValidity()) {
            input.reportValidity();
            isValid = false;
        }
    });

    return isValid;
}

function submitOrder() {
    // Collect email for confirmation screen
    const email = document.getElementById("shipping-email").value.trim();
    successEmailDisplay.innerText = email;
    
    // Generate Random Order ID
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    successOrderId.innerText = `#ASTX-${randomNum}`;

    // Close Checkout Modal & Clear Cart
    closeCheckoutModal();
    cart = [];
    updateCartCount();

    // Trigger Success Screen
    orderSuccessModal.classList.add("active");
    document.body.style.overflow = "hidden";

    // Play Confetti
    startConfetti();
}

function closeSuccessModal() {
    orderSuccessModal.classList.remove("active");
    document.body.style.overflow = "";
    stopConfetti();
}

/* ==========================================
   CONFETTI MICRO-ANIMATION
   ========================================== */
let confettiInterval;
function startConfetti() {
    confettiContainer.innerHTML = "";
    const colors = ["#2d6a4f", "#52b788", "#74c69d", "#b7e4c7", "#ffb703", "#ffffff"];
    
    function createParticle() {
        const particle = document.createElement("div");
        particle.className = "confetti-particle";
        
        // Random style details
        const size = Math.floor(Math.random() * 6) + 6;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.floor(Math.random() * 100);
        const duration = (Math.random() * 1.5) + 1.5;
        const delay = Math.random() * 0.5;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = color;
        particle.style.left = `${left}%`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;
        
        // Random shapes
        if (Math.random() > 0.5) {
            particle.style.borderRadius = "0"; // Square
        }

        confettiContainer.appendChild(particle);

        // Remove after animation finishes
        setTimeout(() => {
            particle.remove();
        }, (duration + delay) * 1000);
    }

    // Launch initial burst
    for (let i = 0; i < 60; i++) {
        createParticle();
    }

    // Keep adding a few particles over time
    confettiInterval = setInterval(() => {
        for (let i = 0; i < 5; i++) {
            createParticle();
        }
    }, 300);
}

function stopConfetti() {
    clearInterval(confettiInterval);
    confettiContainer.innerHTML = "";
}

/* ==========================================
   APP START
   ========================================== */
document.addEventListener("DOMContentLoaded", init);
