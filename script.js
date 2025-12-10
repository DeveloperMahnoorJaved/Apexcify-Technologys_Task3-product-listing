  const products = [
            {
                id: 1,
                name: "Bunny Plushie",
                category: "Toys",
                price: 24.99,
                image: "https://images.unsplash.com/photo-1599623560574-39d485900c95?w=400&h=400&fit=crop",
                description: "Super soft bunny plushie with floppy ears. Perfect for cuddling and decoration.",
                color: "Pink"
            },
            {
                id: 2,
                name: "Cat Ear Headphones",
                category: "Electronics",
                price: 59.99,
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
                description: "Wireless headphones with cute cat ears that light up in rainbow colors.",
                color: "White"
            },
            {
                id: 3,
                name: "Strawberry Purse",
                category: "Fashion",
                price: 34.99,
                image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop",
                description: "Adorable strawberry-shaped purse with ample space for essentials.",
                color: "Red"
            },
            {
                id: 4,
                name: "Unicorn Lamp",
                category: "Home",
                price: 42.50,
                image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=400&fit=crop",
                description: "Magical unicorn lamp that changes colors with touch control.",
                color: "Rainbow"
            },
            {
                id: 5,
                name: "Mochi Keychain",
                category: "Accessories",
                price: 12.99,
                image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=400&fit=crop",
                description: "Squishy mochi keychain in various food designs. So cute!",
                color: "Various"
            },
            {
                id: 6,
                name: "Cloud Blanket",
                category: "Home",
                price: 39.99,
                image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
                description: "Fluffy cloud-shaped blanket made from ultra-soft material.",
                color: "White"
            },
            {
                id: 7,
                name: "Bear Hoodie",
                category: "Fashion",
                price: 45.00,
                image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop",
                description: "Cozy hoodie with bear ears and paw pockets. Perfect for winter!",
                color: "Brown"
            },
            {
                id: 8,
                name: "Rainbow Notebook",
                category: "Stationery",
                price: 18.50,
                image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop",
                description: "Colorful notebook with unicorn cover and glitter pages.",
                color: "Rainbow"
            },
            {
                id: 9,
                name: "Kawaii Stickers",
                category: "Stationery",
                price: 8.99,
                image: "https://images.unsplash.com/photo-1563089145-599997674d42?w=400&h=400&fit=crop",
                description: "Set of 50 adorable kawaii stickers for your notebooks and laptops.",
                color: "Multicolor"
            },
            {
                id: 10,
                name: "Panda Mug",
                category: "Home",
                price: 16.99,
                image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=400&h=400&fit=crop",
                description: "Cute panda-shaped mug that keeps your drinks warm.",
                color: "Black & White"
            }
        ];

        let cart = [];
        let cartTotal = 0;


        const productsGrid = document.getElementById('productsGrid');
        const cartIcon = document.getElementById('cartIcon');
        const cartDashboard = document.getElementById('cartDashboard');
        const cartBody = document.getElementById('cartBody');
        const cartTotalElement = document.getElementById('cartTotal');
        const emptyCart = document.getElementById('emptyCart');
        const productModal = document.getElementById('productModal');
        const modalBody = document.getElementById('modalBody');
        const closeModal = document.getElementById('closeModal');
        const closeCart = document.getElementById('closeCart');
        const overlay = document.getElementById('overlay');
        const themeToggle = document.getElementById('themeToggle');
        const cartCount = document.querySelector('.cart-count');

    
        document.addEventListener('DOMContentLoaded', function() {
            loadProducts();
            setupEventListeners();
        });

      
        function loadProducts() {
            productsGrid.innerHTML = '';
            
            products.forEach(product => {
                const productCard = createProductCard(product);
                productsGrid.appendChild(productCard);
            });
        }

     
        function createProductCard(product) {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.dataset.id = product.id;
            
            card.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" 
                         onerror="this.src='https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=400&fit=crop'">
                </div>
                <div class="product-info">
                    <h3 class="product-name">
                        <i class="fas fa-heart"></i> ${product.name}
                    </h3>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <div class="product-actions">
                        <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                        <button class="btn btn-secondary view-details" data-id="${product.id}">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </div>
            `;
            
      
            const addToCartBtn = card.querySelector('.add-to-cart');
            const viewDetailsBtn = card.querySelector('.view-details');
            
            addToCartBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                addToCart(product);
            });
            
            viewDetailsBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                showProductDetails(product);
            });
            
            card.addEventListener('click', () => showProductDetails(product));
            
            return card;
        }

        function showProductDetails(product) {
            modalBody.innerHTML = `
                <div class="modal-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="modal-details">
                    <h3>${product.name}</h3>
                    <div class="modal-price">$${product.price.toFixed(2)}</div>
                    <p class="modal-description">${product.description}</p>
                    <div class="product-meta">
                        <p><strong>Category:</strong> ${product.category}</p>
                        <p><strong>Color:</strong> ${product.color}</p>
                    </div>
                    <div class="modal-actions">
                        <button class="btn btn-primary" id="modalAddToCart" data-id="${product.id}">
                            <i class="fas fa-cart-plus"></i> Add to Cart - $${product.price.toFixed(2)}
                        </button>
                    </div>
                </div>
            `;
            
            const modalAddBtn = document.getElementById('modalAddToCart');
            modalAddBtn.addEventListener('click', () => {
                addToCart(product);
                closeModal.click();
            });
            
            showModal(productModal);
        }

        function addToCart(product) {
            const existingItem = cart.find(item => item.id === product.id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    ...product,
                    quantity: 1
                });
            }
            
            updateCart();
            
         
            const cartBtn = cartIcon;
            cartBtn.style.transform = 'scale(1.2)';
            setTimeout(() => {
                cartBtn.style.transform = 'scale(1)';
            }, 300);
            
           
            createConfetti();
        }

        function createConfetti() {
            const colors = ['#ff9cd9', '#a8e6cf', '#ffd3b6', '#c9b8ff'];
            for (let i = 0; i < 20; i++) {
                const confetti = document.createElement('div');
                confetti.style.cssText = `
                    position: fixed;
                    width: 10px;
                    height: 10px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    border-radius: 50%;
                    top: ${window.innerHeight * 0.1}px;
                    left: ${Math.random() * window.innerWidth}px;
                    pointer-events: none;
                    z-index: 10000;
                    animation: confettiFall 1s ease-out forwards;
                `;
                document.body.appendChild(confetti);
                
                setTimeout(() => confetti.remove(), 1000);
            }
            
       
            if (!document.getElementById('confetti-style')) {
                const style = document.createElement('style');
                style.id = 'confetti-style';
                style.textContent = `
                    @keyframes confettiFall {
                        0% {
                            transform: translateY(0) rotate(0deg);
                            opacity: 1;
                        }
                        100% {
                            transform: translateY(${window.innerHeight}px) rotate(360deg);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(style);
            }
        }

        function updateCart() {
       
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
            
   
            cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            cartTotalElement.textContent = `$${cartTotal.toFixed(2)}`;
            
     
            updateCartDisplay();
        }

        function updateCartDisplay() {
            cartBody.innerHTML = '';
            
            if (cart.length === 0) {
                cartBody.appendChild(emptyCart.cloneNode(true));
                emptyCart.style.display = 'block';
            } else {
                emptyCart.style.display = 'none';
                
                cart.forEach(item => {
                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-item';
                    cartItem.innerHTML = `
                        <div class="cart-item-image">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div class="cart-item-details">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">$${item.price.toFixed(2)} × ${item.quantity}</div>
                        </div>
                        <div class="cart-item-actions">
                            <button class="quantity-btn minus" data-id="${item.id}">-</button>
                            <button class="quantity-btn plus" data-id="${item.id}">+</button>
                            <button class="remove-item" data-id="${item.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    `;
                    
                    cartBody.appendChild(cartItem);
                });
                
             
                cartBody.querySelectorAll('.minus').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const id = parseInt(e.target.dataset.id);
                        updateCartItem(id, -1);
                    });
                });
                
                cartBody.querySelectorAll('.plus').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const id = parseInt(e.target.closest('.plus').dataset.id);
                        updateCartItem(id, 1);
                    });
                });
                
                cartBody.querySelectorAll('.remove-item').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const id = parseInt(e.target.closest('.remove-item').dataset.id);
                        removeFromCart(id);
                    });
                });
            }
        }

        function updateCartItem(productId, change) {
            const item = cart.find(item => item.id === productId);
            
            if (item) {
                item.quantity += change;
                
                if (item.quantity <= 0) {
                    cart = cart.filter(item => item.id !== productId);
                }
                
                updateCart();
            }
        }

        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCart();
        }

        function showModal(modal) {
            modal.style.display = 'flex';
            overlay.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }

        function hideModal(modal) {
            modal.style.display = 'none';
            overlay.style.display = 'none';
            document.body.style.overflow = 'auto';
        }

   
        function toggleTheme() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            
       
            const icon = themeToggle.querySelector('i');
            icon.className = newTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
            
       
            localStorage.setItem('theme', newTheme);
        }


        function setupEventListeners() {
    
            cartIcon.addEventListener('click', () => {
                cartDashboard.classList.add('open');
                overlay.style.display = 'block';
                document.body.style.overflow = 'hidden';
            });

            closeCart.addEventListener('click', () => {
                cartDashboard.classList.remove('open');
                overlay.style.display = 'none';
                document.body.style.overflow = 'auto';
            });

            closeModal.addEventListener('click', () => hideModal(productModal));

          
            overlay.addEventListener('click', () => {
                hideModal(productModal);
                cartDashboard.classList.remove('open');
                overlay.style.display = 'none';
                document.body.style.overflow = 'auto';
            });

            themeToggle.addEventListener('click', toggleTheme);

            document.querySelector('.checkout-btn').addEventListener('click', () => {
                if (cart.length === 0) {
                    alert('Your cart is empty! Add some cute products first. 🎀');
                    return;
                }
                
                alert(`🎉 Thank you for your order!\n\nTotal: $${cartTotal.toFixed(2)}\n\nYour cute products will be delivered with extra love! 💖`);
                cart = [];
                updateCart();
                cartDashboard.classList.remove('open');
                overlay.style.display = 'none';
                document.body.style.overflow = 'auto';
            });

            const savedTheme = localStorage.getItem('theme') || 'light';
            document.documentElement.setAttribute('data-theme', savedTheme);
            themeToggle.querySelector('i').className = savedTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                hideModal(productModal);
                cartDashboard.classList.remove('open');
                overlay.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    
