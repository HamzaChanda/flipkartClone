document.addEventListener('DOMContentLoaded', () => {
    let allProducts = [];
    let cart = [];

    // --- CORE FUNCTIONS ---

    const loadPartials = async () => {
        const [navbarRes, footerRes] = await Promise.all([
            fetch('navbar.html'),
            fetch('footer.html')
        ]);
        
        if (navbarRes.ok) {
            document.getElementById('navbar-placeholder').innerHTML = await navbarRes.text();
        }
        if (footerRes.ok) {
            document.getElementById('footer-placeholder').innerHTML = await footerRes.text();
        }
    };

    const loadProducts = async () => {
        try {
            const response = await fetch('assets/data/products.json');
            if (!response.ok) throw new Error('Network response was not ok');
            allProducts = await response.json();
        } catch (error) {
            console.error('Failed to load products:', error);
        }
    };

    const loadCart = () => {
        const cartData = localStorage.getItem('flipkartCloneCart');
        cart = cartData ? JSON.parse(cartData) : [];
    };

    const saveCart = () => {
        localStorage.setItem('flipkartCloneCart', JSON.stringify(cart));
        updateCartCount();
    };

    const updateCartCount = () => {
        const cartCountBadge = document.getElementById('cart-count-badge');
        if (cartCountBadge) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCountBadge.textContent = totalItems;
        }
    };

    // --- RENDER FUNCTIONS ---

    const getProductCardHTML = (product) => {
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        // UPDATED: Pass the 'event' object to stop the link from firing on button click
        return `
            <div class="col mb-4">
                <div class="card h-100 product-card">
                    <a href="product-details.html?id=${product.id}" class="product-img-container">
                        <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='https://placehold.co/400x400/f1f2f6/878787?text=Image+Error';">
                    </a>
                    <div class="card-body d-flex flex-column">
                        <h6 class="card-title">${product.name.substring(0, 50)}...</h6>
                        <div class="d-flex align-items-center my-2">
                            <span class="rating-badge">${product.rating} ★</span>
                        </div>
                        <div class="mt-auto">
                            <p class="card-text mb-2">
                                <span class="price">₹${product.price.toLocaleString('en-IN')}</span>
                                <span class="original-price ms-2">₹${product.originalPrice.toLocaleString('en-IN')}</span>
                                <span class="discount ms-2">${discount}% off</span>
                            </p>
                            <button class="btn btn-primary w-100 btn-add-to-cart" onclick="addToCart(event, '${product.id}')">Add to Cart</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    };
    
    const renderProductCarousel = (containerId, products) => {
        const container = document.getElementById(containerId);
        if (container) {
            let content = '<div class="horizontal-scroll-container">';
            products.forEach(product => {
                content += `<div class="product-wrapper">${getProductCardHTML(product)}</div>`;
            });
            content += '</div>';
            container.innerHTML = content;
        }
    };

    // --- PAGE-SPECIFIC LOGIC ---

    const initHomePage = () => {
        if (document.getElementById('home-page-deals')) {
            const deals = allProducts.filter(p => p.rating > 4.5).slice(0, 8);
            renderProductCarousel('home-page-deals', deals);
            const topFashion = allProducts.filter(p => p.category === 'Fashion').slice(0, 8);
            renderProductCarousel('home-page-fashion', topFashion);
        }
    };

    const initProductsPage = () => {
        const grid = document.getElementById('product-grid-container');
        if (!grid) return;

        const renderGrid = (products) => {
            grid.innerHTML = products.length > 0 ? products.map(p => getProductCardHTML(p)).join('') : '<p class="text-center col-12 fs-4 mt-5">No products match your filters.</p>';
            grid.querySelectorAll('.product-card').forEach(card => {
                card.style.animation = 'none';
                card.offsetHeight;
                card.style.animation = null; 
            });
        };

        const applyFilters = () => {
            let filtered = [...allProducts];
            const checkedBrands = [...document.querySelectorAll('#brand-filters input:checked')].map(cb => cb.value);
            if (checkedBrands.length > 0) {
                filtered = filtered.filter(p => checkedBrands.includes(p.brand));
            }
            const priceRange = document.getElementById('price-range');
            if (priceRange) {
                const maxPrice = parseInt(priceRange.value);
                document.getElementById('price-range-value').textContent = `₹${maxPrice.toLocaleString('en-IN')}`;
                filtered = filtered.filter(p => p.price <= maxPrice);
            }
            renderGrid(filtered);
        };
        
        const brandFiltersContainer = document.getElementById('brand-filters');
        if (brandFiltersContainer) {
            const uniqueBrands = [...new Set(allProducts.map(p => p.brand))];
            brandFiltersContainer.innerHTML = uniqueBrands.map(brand => `
                <div class="form-check">
                    <input class="form-check-input" type="checkbox" value="${brand}" id="brand-${brand}">
                    <label class="form-check-label" for="brand-${brand}">${brand}</label>
                </div>
            `).join('');
            brandFiltersContainer.addEventListener('change', applyFilters);
        }
        
        document.getElementById('price-range')?.addEventListener('input', applyFilters);

        renderGrid(allProducts);
    };

    const initProductDetailsPage = () => {
        const container = document.getElementById('product-detail-container');
        if (!container) return;
        
        const urlParams = new URLSearchParams(window.location.search);
        const productId = urlParams.get('id');
        const product = allProducts.find(p => p.id === productId);

        if (product) {
            const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
            const highlightsHTML = product.highlights ? `
                <h5 class="mt-4">Highlights</h5>
                <ul>
                    ${product.highlights.map(h => `<li>${h}</li>`).join('')}
                </ul>
            ` : '';

            container.innerHTML = `
                <div class="row">
                    <div class="col-md-5 text-center">
                        <img src="${product.image}" alt="${product.name}" class="product-detail-img" onerror="this.onerror=null;this.src='https://placehold.co/400x400?text=Image+Error';">
                    </div>
                    <div class="col-md-7 mt-4 mt-md-0">
                        <h2>${product.name}</h2>
                        <p class="lead text-muted">${product.brand}</p>
                        <p><span class="rating-badge fs-6">${product.rating} ★</span></p>
                        <hr>
                        <h3>
                            <span class="price">₹${product.price.toLocaleString('en-IN')}</span>
                            <span class="original-price ms-3">₹${product.originalPrice.toLocaleString('en-IN')}</span>
                            <span class="discount ms-3">${discount}% off</span>
                        </h3>
                        ${highlightsHTML}
                        <div class="mt-4">
                            <button class="btn btn-primary btn-lg btn-add-to-cart" onclick="addToCart(event, '${product.id}')"><i class="bi bi-cart-plus-fill me-2"></i>Add to Cart</button>
                            <button class="btn btn-warning btn-lg ms-2" onclick="buyNow('${product.id}')"><i class="bi bi-lightning-fill me-2"></i>Buy Now</button>
                        </div>
                    </div>
                </div>
            `;
        } else {
            container.innerHTML = '<p class="text-center fs-3">Product not found.</p>';
        }
    };

    const initCartPage = () => {
        const container = document.getElementById('cart-items-container');
        if (!container) return;

        const renderCart = () => {
            if (cart.length === 0) {
                container.innerHTML = `
                    <div class="text-center p-5 bg-white rounded shadow-custom">
                        <img src="https://placehold.co/150x150/f1f2f6/878787?text=Empty+Cart" class="mb-3 rounded-circle" alt="Empty Cart"/>
                        <h4>Your cart is empty!</h4>
                        <p>Looks like you haven't added anything to your cart yet.</p>
                        <a href="products.html" class="btn btn-primary">Shop Now</a>
                    </div>
                `;
                document.getElementById('cart-summary').style.display = 'none';
                return;
            }

            document.getElementById('cart-summary').style.display = 'block';
            let subtotal = 0;
            container.innerHTML = cart.map(item => {
                const product = allProducts.find(p => p.id === item.id);
                if (!product) return '';
                subtotal += product.price * item.quantity;
                return `
                    <div class="card mb-3 cart-item shadow-sm">
                        <div class="row g-0">
                            <div class="col-md-2 d-flex justify-content-center align-items-center p-2">
                                <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='https://placehold.co/110x110?text=Image';">
                            </div>
                            <div class="col-md-10">
                                <div class="card-body">
                                    <h5 class="card-title">${product.name}</h5>
                                    <p class="card-text fw-bold">₹${product.price.toLocaleString('en-IN')}</p>
                                    <div class="d-flex align-items-center">
                                        <label>Quantity: ${item.quantity}</label>
                                        <button class="btn btn-danger btn-sm ms-auto" onclick="removeFromCart('${item.id}')">Remove</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
            
            const delivery = subtotal > 500 ? 0 : 40;
            const total = subtotal + delivery;
            document.getElementById('summary-subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
            document.getElementById('summary-delivery').textContent = delivery > 0 ? `₹${delivery.toLocaleString('en-IN')}` : 'FREE';
            document.getElementById('summary-total').textContent = `₹${total.toLocaleString('en-IN')}`;
        };
        renderCart();
    };

    const initSearch = () => {
        const searchInput = document.getElementById('search-input');
        const suggestionsContainer = document.getElementById('search-suggestions');
        if (!searchInput) return;

        searchInput.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase();
            if (query.length < 2) {
                suggestionsContainer.innerHTML = '';
                return;
            }
            const suggestions = allProducts.filter(p => p.name.toLowerCase().includes(query)).slice(0, 5);
            suggestionsContainer.innerHTML = suggestions.map(p => 
                `<a href="product-details.html?id=${p.id}" class="list-group-item list-group-item-action">${p.name}</a>`
            ).join('');
        });

        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target)) {
                suggestionsContainer.innerHTML = '';
            }
        });
    };

    // --- GLOBAL FUNCTIONS & UTILITIES ---

    const showToast = (message) => {
        const toastContainer = document.getElementById('toast-container');
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = 'toast show';
        toast.textContent = message;
        
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toastContainer.removeChild(toast);
            }, 500);
        }, 3000);
    };

    // UPDATED: Accepts 'event' to stop link redirection
    window.addToCart = (event, productId) => {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ id: productId, quantity: 1 });
        }
        saveCart();
        showToast('Item added to cart!');
    };

    window.buyNow = (productId) => {
        const existingItem = cart.find(item => item.id === productId);
        if (!existingItem) {
            cart.push({ id: productId, quantity: 1 });
        }
        saveCart();
        window.location.href = 'cart.html';
    };

    window.removeFromCart = (productId) => {
        cart = cart.filter(item => item.id !== productId);
        saveCart();
        initCartPage();
    };

    // NEW: Function to handle placing an order
    window.placeOrder = () => {
        if (cart.length === 0) {
            showToast("Your cart is empty!");
            return;
        }
        showToast("Order placed successfully! Redirecting to homepage...");
        cart = [];
        saveCart();
        // Redirect after showing the message
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    };

    // --- INITIALIZATION ---
    const initializeApp = async () => {
        await loadPartials();
        loadCart();
        await loadProducts();
        
        initHomePage();
        initProductsPage();
        initProductDetailsPage(); 
        initCartPage();
        initSearch();

        updateCartCount();
    };

    initializeApp();
});