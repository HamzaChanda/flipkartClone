// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    // --- PRODUCT DATABASE ---
    // A centralized array of product objects. This acts as our mini-database for the frontend.
   const products = [
        { id: 1, name: 'Samsung Galaxy S23 Ultra 5G', category: 'Mobiles', price: 124999, originalPrice: 149999, rating: 4.7, brand: 'Samsung', imageUrl: 'https://placehold.co/300x300/2a2a2a/ffffff?text=Galaxy+S23' },
        { id: 2, name: 'Apple iPhone 14 Pro', category: 'Mobiles', price: 129900, originalPrice: 139900, rating: 4.8, brand: 'Apple', imageUrl: 'https://placehold.co/300x300/e0e0e0/000000?text=iPhone+14+Pro' },
        { id: 3, name: 'Sony Bravia 55" 4K UHD LED TV', category: 'Electronics', price: 79990, originalPrice: 99990, rating: 4.6, brand: 'Sony', imageUrl: 'https://placehold.co/300x300/007bff/ffffff?text=Sony+TV' },
        { id: 4, name: 'Dell XPS 15 Laptop (i7, 16GB RAM)', category: 'Electronics', price: 145000, originalPrice: 165000, rating: 4.5, brand: 'Dell', imageUrl: 'https://placehold.co/300x300/555555/ffffff?text=Dell+XPS' },
        { id: 5, name: 'Nike Air Max Running Shoes', category: 'Fashion', price: 8995, originalPrice: 9995, rating: 4.4, brand: 'Nike', imageUrl: 'https://placehold.co/300x300/f44336/ffffff?text=Nike+Air+Max' },
        { id: 6, name: 'Levis 511 Slim Fit Jeans', category: 'Fashion', price: 2799, originalPrice: 3999, rating: 4.3, brand: 'Levis', imageUrl: 'https://placehold.co/300x300/1e88e5/ffffff?text=Levis+Jeans' },
        { id: 7, name: 'LG 260L Frost Free Refrigerator', category: 'Appliances', price: 24990, originalPrice: 28990, rating: 4.5, brand: 'LG', imageUrl: 'https://placehold.co/300x300/cddc39/000000?text=LG+Fridge' },
        { id: 8, name: 'American Tourister Cabin Suitcase', category: 'Travel', price: 4500, originalPrice: 6000, rating: 4.2, brand: 'American Tourister', imageUrl: 'https://placehold.co/300x300/ff9800/ffffff?text=Suitcase' },
        { id: 9, name: 'Google Pixel 7a', category: 'Mobiles', price: 39999, originalPrice: 43999, rating: 4.5, brand: 'Google', imageUrl: 'https://placehold.co/300x300/4285F4/ffffff?text=Pixel+7a' },
        { id: 10, name: 'Bose QuietComfort 45 Headphones', category: 'Electronics', price: 27900, originalPrice: 29900, rating: 4.8, brand: 'Bose', imageUrl: 'https://placehold.co/300x300/3F51B5/ffffff?text=Bose+QC45' }
    ];

    // --- UTILITY FUNCTIONS ---
    function renderProducts(productList, containerId) { /* ... same as previous version ... */ }
    function showToast(message, type = 'dark') {
        const toastContainer = document.getElementById('toast-container');
        if (!toastContainer) return;
        const toast = document.createElement('div');
        toast.className = `toast show align-items-center text-white bg-${type} border-0`;
        toast.innerHTML = `<div class="d-flex"><div class="toast-body">${message}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div>`;
        toastContainer.appendChild(toast);
        const bsToast = new bootstrap.Toast(toast);
        bsToast.show();
        setTimeout(() => { bsToast.hide(); setTimeout(() => toast.remove(), 500); }, 3000);
    }

    // --- USER AUTHENTICATION (using localStorage) ---
    const users = JSON.parse(localStorage.getItem('users')) || [];
    let currentUser = sessionStorage.getItem('currentUser');

    function saveUsers() {
        localStorage.setItem('users', JSON.stringify(users));
    }

    function handleSignup(event) {
        event.preventDefault();
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        if (users.find(user => user.email === email)) {
            showToast('An account with this email already exists.', 'danger');
            return;
        }
        users.push({ email, password });
        saveUsers();
        showToast('Account successfully created! Please log in.', 'success');
        // Switch to login form
        document.getElementById('signupForm').style.display = 'none';
        document.getElementById('loginForm').style.display = 'block';
    }

    function handleLogin(event) {
        event.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            currentUser = user.email;
            sessionStorage.setItem('currentUser', currentUser);
            showToast('Login successful!', 'success');
            const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
            loginModal.hide();
            updateHeaderUI();
        } else {
            showToast('Invalid email or password.', 'danger');
        }
    }

    function handleLogout() {
        currentUser = null;
        sessionStorage.removeItem('currentUser');
        updateHeaderUI();
        showToast('You have been logged out.');
    }
    
    function updateHeaderUI() {
        const loggedOutView = document.getElementById('logged-out-view');
        const loggedInView = document.getElementById('logged-in-view');
        const userEmailSpan = document.getElementById('user-email-span');

        if (currentUser) {
            loggedOutView.style.display = 'none';
            loggedInView.style.display = 'flex';
            userEmailSpan.textContent = currentUser;
        } else {
            loggedOutView.style.display = 'flex';
            loggedInView.style.display = 'none';
        }
    }

    // --- CART FUNCTIONALITY (using sessionStorage) ---
    // let cart = JSON.parse(sessionStorage.getItem('cart')) || [];
    function saveCart() { /* ... same as previous version ... */ }
    function updateCartCount() { /* ... same as previous version ... */ }
    function addToCart(productId) { /* ... same as previous version ... */ }
    
    // --- EVENT LISTENERS ---
    document.getElementById('signupForm')?.addEventListener('submit', handleSignup);
    document.getElementById('loginForm')?.addEventListener('submit', handleLogin);
    document.getElementById('logout-link')?.addEventListener('click', handleLogout);

    // Event delegation for dynamically created elements
    document.body.addEventListener('click', event => {
        if (event.target.classList.contains('add-to-cart')) {
            const productId = event.target.dataset.productId;
            addToCart(productId);
        }
        if (event.target.id === 'showSignup') {
            event.preventDefault();
            document.getElementById('loginForm').style.display = 'none';
            document.getElementById('signupForm').style.display = 'block';
        }
        if (event.target.id === 'showLogin') {
            event.preventDefault();
            document.getElementById('signupForm').style.display = 'none';
            document.getElementById('loginForm').style.display = 'block';
        }
    });
    
    function renderProducts(productList, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return; // Exit if the container doesn't exist on the current page

        container.innerHTML = ''; // Clear existing content
        if (productList.length === 0) {
            container.innerHTML = '<p class="text-center w-100">No products found matching your criteria.</p>';
            return;
        }

        productList.forEach(product => {
            const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
            const productCard = `
                <div class="col">
                    <div class="card h-100 product-card">
                        <a href="product-details.html?id=${product.id}" class="text-decoration-none text-dark">
                            <img src="${product.imageUrl}" class="card-img-top p-3" alt="${product.name}">
                        </a>
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title fs-6 text-truncate">${product.name}</h5>
                            <p class="card-text">
                                <span class="badge bg-success">${product.rating} <i class="fas fa-star"></i></span>
                            </p>
                            <p class="card-text mt-auto">
                                <strong>₹${product.price.toLocaleString('en-IN')}</strong>
                                <s class="text-muted ms-2">₹${product.originalPrice.toLocaleString('en-IN')}</s>
                                <span class="text-success ms-2">${discount}% off</span>
                            </p>
                            <button class="btn btn-warning mt-2 add-to-cart" data-product-id="${product.id}"><i class="fas fa-shopping-cart"></i> Add to Cart</button>
                        </div>
                    </div>
                </div>
            `;
            container.innerHTML += productCard;
        });
    }
    
    /**
     * Shows a toast notification for user feedback.
     * @param {string} message - The message to display in the toast.
     */
    function showToast(message) {
        const toastContainer = document.getElementById('toast-container');
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = 'toast show align-items-center text-white bg-dark border-0';
        toast.setAttribute('role', 'alert');
        toast.setAttribute('aria-live', 'assertive');
        toast.setAttribute('aria-atomic', 'true');
        
        toast.innerHTML = `
          <div class="d-flex">
            <div class="toast-body">
              ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
          </div>
        `;
        
        toastContainer.appendChild(toast);

        const bsToast = new bootstrap.Toast(toast);
        bsToast.show();
        
        // Auto-hide the toast after 3 seconds
        setTimeout(() => {
            bsToast.hide();
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }

    // --- CART FUNCTIONALITY (using sessionStorage) ---
    let cart = JSON.parse(sessionStorage.getItem('cart')) || [];

    function saveCart() {
        sessionStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
    }

    function updateCartCount() {
        const cartCountElements = document.querySelectorAll('.cart-count');
        if (cartCountElements) {
            cartCountElements.forEach(el => el.textContent = cart.reduce((sum, item) => sum + item.quantity, 0));
        }
    }

    function addToCart(productId) {
        const product = products.find(p => p.id === parseInt(productId));
        if (product) {
            const existingProduct = cart.find(item => item.id === product.id);
            if (existingProduct) {
                existingProduct.quantity++;
            } else {
                cart.push({ ...product, quantity: 1 });
            }
            saveCart();
            showToast(`'${product.name}' added to cart!`);
        }
    }

    // Event delegation for "Add to Cart" buttons
    document.body.addEventListener('click', event => {
        if (event.target.classList.contains('add-to-cart')) {
            const productId = event.target.dataset.productId;
            addToCart(productId);
        }
    });

    // --- PAGE-SPECIFIC LOGIC ---

    // Home Page Logic
    if (document.getElementById('deals-of-the-day-container')) {
        const deals = products.filter(p => p.category === 'Mobiles' || p.category === 'Electronics').slice(0, 4);
        renderProducts(deals, 'deals-of-the-day-container');
        
        const fashion = products.filter(p => p.category === 'Fashion').slice(0, 4);
        renderProducts(fashion, 'fashion-container');
    }

    // Product List Page Logic
    if (document.getElementById('product-grid-container')) {
        const urlParams = new URLSearchParams(window.location.search);
        let currentFilters = {
            category: urlParams.get('category') || 'All',
            brands: [],
            minRating: 0,
            searchQuery: ''
        };

        function applyFilters() {
            let filteredProducts = [...products];

            if (currentFilters.searchQuery) {
                filteredProducts = filteredProducts.filter(p => 
                    p.name.toLowerCase().includes(currentFilters.searchQuery)
                );
            }
            
            if (currentFilters.category && currentFilters.category !== 'All') {
                filteredProducts = filteredProducts.filter(p => p.category === currentFilters.category);
            }

            if (currentFilters.brands.length > 0) {
                filteredProducts = filteredProducts.filter(p => currentFilters.brands.includes(p.brand));
            }

            if (currentFilters.minRating > 0) {
                filteredProducts = filteredProducts.filter(p => p.rating >= currentFilters.minRating);
            }

            renderProducts(filteredProducts, 'product-grid-container');
        }

        document.getElementById('product-search-input')?.addEventListener('keyup', (e) => {
            currentFilters.searchQuery = e.target.value.toLowerCase();
            applyFilters();
        });
        
        document.querySelectorAll('.brand-filter').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                if (e.target.checked) {
                    currentFilters.brands.push(e.target.value);
                } else {
                    currentFilters.brands = currentFilters.brands.filter(brand => brand !== e.target.value);
                }
                applyFilters();
            });
        });

        document.querySelectorAll('.rating-filter').forEach(radio => {
            radio.addEventListener('change', (e) => {
                currentFilters.minRating = parseFloat(e.target.value);
                applyFilters();
            });
        });
        
        applyFilters(); // Initial render
    }
    
    // Product Details Page Logic
    if (document.getElementById('product-detail-container')) {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = parseInt(urlParams.get('id'));
        const product = products.find(p => p.id === productId);

        if (product) {
            const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
            document.getElementById('product-detail-container').innerHTML = `
                <div class="col-md-6 text-center">
                    <div class="product-zoom">
                        <img src="${product.imageUrl}" class="img-fluid" alt="${product.name}">
                    </div>
                </div>
                <div class="col-md-6">
                    <h2>${product.name}</h2>
                    <p>
                        <span class="badge bg-success">${product.rating} <i class="fas fa-star"></i></span>
                        <span class="ms-2 text-muted">1,234 Ratings & 567 Reviews</span>
                    </p>
                    <h3>
                        ₹${product.price.toLocaleString('en-IN')}
                        <s class="text-muted fs-5 ms-2">₹${product.originalPrice.toLocaleString('en-IN')}</s>
                        <span class="text-success fs-5 ms-2">${discount}% off</span>
                    </h3>
                    <h5>Highlights</h5>
                    <ul>
                        <li>Brand: ${product.brand}</li>
                        <li>Category: ${product.category}</li>
                        <li>High-quality build and assurance</li>
                    </ul>
                    <button class="btn btn-warning btn-lg add-to-cart" data-product-id="${product.id}"><i class="fas fa-shopping-cart"></i> Add to Cart</button>
                    <button class="btn btn-success btn-lg ms-2"><i class="fas fa-bolt"></i> Buy Now</button>
                </div>
            `;
        } else {
            document.getElementById('product-detail-container').innerHTML = '<p class="text-center w-100">Product not found.</p>';
        }
    }

    // Cart Page Logic
    if (document.getElementById('cart-items-container')) {
        const cartItemsContainer = document.getElementById('cart-items-container');
        const priceSummaryContainer = document.getElementById('price-summary-container');

        function renderCart() {
            cartItemsContainer.innerHTML = '';
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = `
                    <div class="text-center w-100 bg-white p-5 shadow-sm">
                        <img src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png?q=90" alt="Empty Cart" class="img-fluid mb-3" style="max-height: 150px;">
                        <h4>Your cart is empty!</h4>
                        <p>Add items to it now.</p>
                        <a href="index.html" class="btn btn-primary">Shop Now</a>
                    </div>
                `;
                priceSummaryContainer.style.display = 'none';
                return;
            }

            priceSummaryContainer.style.display = 'block';
            let subtotal = 0;
            let totalDiscount = 0;

            cart.forEach(item => {
                subtotal += item.price * item.quantity;
                totalDiscount += (item.originalPrice - item.price) * item.quantity;
                const cartItemHTML = `
                    <div class="card mb-3 cart-item">
                        <div class="row g-0">
                            <div class="col-md-2 text-center p-2">
                                <img src="${item.imageUrl}" class="img-fluid rounded-start" alt="${item.name}">
                            </div>
                            <div class="col-md-6">
                                <div class="card-body">
                                    <h5 class="card-title">${item.name}</h5>
                                    <p class="card-text text-muted">Brand: ${item.brand}</p>
                                    <p class="card-text"><strong>₹${item.price.toLocaleString('en-IN')}</strong></p>
                                </div>
                            </div>
                            <div class="col-md-4 d-flex align-items-center justify-content-center p-2">
                                <input type="number" class="form-control quantity-input" value="${item.quantity}" min="1" style="width: 70px;" data-product-id="${item.id}">
                                <button class="btn btn-link text-danger remove-from-cart ms-3" data-product-id="${item.id}">Remove</button>
                            </div>
                        </div>
                    </div>
                `;
                cartItemsContainer.innerHTML += cartItemHTML;
            });

            document.getElementById('price-subtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
            document.getElementById('price-discount').textContent = `-₹${totalDiscount.toLocaleString('en-IN')}`;
            document.getElementById('price-total').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
        }
        
        cartItemsContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('remove-from-cart')) {
                const productId = parseInt(e.target.dataset.productId);
                cart = cart.filter(item => item.id !== productId);
                saveCart();
                renderCart();
            }
        });

        cartItemsContainer.addEventListener('change', (e) => {
            if (e.target.classList.contains('quantity-input')) {
                const productId = parseInt(e.target.dataset.productId);
                const newQuantity = parseInt(e.target.value);
                const itemInCart = cart.find(item => item.id === productId);
                if (itemInCart && newQuantity > 0) {
                    itemInCart.quantity = newQuantity;
                    saveCart();
                    renderCart();
                }
            }
        });

        renderCart();
    }

    // --- LOGIN/SIGNUP MODAL TOGGLE ---
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const showSignupLink = document.getElementById('showSignup');
    const showLoginLink = document.getElementById('showLogin');

    showSignupLink?.addEventListener('click', (e) => {
        e.preventDefault();
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
    });

    showLoginLink?.addEventListener('click', (e) => {
        e.preventDefault();
        signupForm.style.display = 'none';
        loginForm.style.display = 'block';
    });
    
    // --- INITIALIZATION ---
    updateCartCount(); // Update cart count on every page load
});
