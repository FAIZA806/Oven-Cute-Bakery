// Oven Cute Bakery - Main JavaScript

// Global cart array
let cart = [];

document.addEventListener('DOMContentLoaded', function() {
    // Carousel functionality
    initCarousel();
    
    // Cart functionality
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.querySelector('.cart-items');
    const cartTotal = document.querySelector('.cart-total span');
    const cartModalItems = document.querySelector('.cart-modal-items');
    const cartModalTotal = document.querySelector('.cart-modal-total span');
    const emptyCartMessage = document.querySelector('.empty-cart');
    
    // Initialize cart on page load
    loadCart();

    // Add event listeners to the Add to Cart buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const pastryCard = this.closest('.pastry-card');
            const pastry = {
                id: parseInt(this.getAttribute('data-id')),
                name: pastryCard.querySelector('h3').textContent,
                price: parseFloat(pastryCard.querySelector('.pastry-price').textContent.replace('₦', '').replace(',', '')),
                image: pastryCard.querySelector('img').src
            };
            addToCart(pastry);
        });
    });

    // Add item to cart
    function addToCart(pastry) {
        console.log('Adding to cart:', pastry);
        const existingItem = cart.find(item => item.id === pastry.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...pastry,
                quantity: 1
            });
        }

        console.log('Cart after adding:', cart);
        updateCart();
        showNotification(`${pastry.name} added to cart!`);
    }

    // Update cart display
    function updateCart() {
        // Update cart count
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;

        // Update cart items display
        if (cartItems) {
            if (cart.length === 0) {
                cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
                if (emptyCartMessage) emptyCartMessage.style.display = 'block';
            } else {
                if (emptyCartMessage) emptyCartMessage.style.display = 'none';
                cartItems.innerHTML = '';
                cart.forEach(item => {
                    const cartItem = document.createElement('div');
                    cartItem.classList.add('cart-item');
                    cartItem.innerHTML = `
                        <div class="cart-item-image">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div class="cart-item-info">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">₦${item.price.toFixed(2)}</div>
                            <div class="cart-item-quantity">
                                <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                                <span class="quantity-value">${item.quantity}</span>
                                <button class="quantity-btn increase" data-id="${item.id}">+</button>
                                <button class="cart-item-remove" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                            </div>
                        </div>
                    `;
                    cartItems.appendChild(cartItem);
                });

                // Add event listeners to quantity buttons
                const decreaseButtons = cartItems.querySelectorAll('.decrease');
                const increaseButtons = cartItems.querySelectorAll('.increase');
                const removeButtons = cartItems.querySelectorAll('.cart-item-remove');

                decreaseButtons.forEach(button => {
                    button.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        decreaseQuantity(id);
                    });
                });

                increaseButtons.forEach(button => {
                    button.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        increaseQuantity(id);
                    });
                });

                removeButtons.forEach(button => {
                    button.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        removeFromCart(id);
                    });
                });
            }
        }

        // Update cart modal items
        if (cartModalItems) {
            if (cart.length === 0) {
                cartModalItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
            } else {
                cartModalItems.innerHTML = '';
                cart.forEach(item => {
                    const cartItem = document.createElement('div');
                    cartItem.classList.add('cart-item');
                    cartItem.innerHTML = `
                        <div class="cart-item-image">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div class="cart-item-info">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">₦${item.price.toFixed(2)}</div>
                            <div class="cart-item-quantity">
                                <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                                <span class="quantity-value">${item.quantity}</span>
                                <button class="quantity-btn increase" data-id="${item.id}">+</button>
                                <button class="cart-item-remove" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                            </div>
                        </div>
                    `;
                    cartModalItems.appendChild(cartItem);
                });

                // Add event listeners to quantity buttons in modal
                const modalDecreaseButtons = cartModalItems.querySelectorAll('.decrease');
                const modalIncreaseButtons = cartModalItems.querySelectorAll('.increase');
                const modalRemoveButtons = cartModalItems.querySelectorAll('.cart-item-remove');

                modalDecreaseButtons.forEach(button => {
                    button.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        decreaseQuantity(id);
                    });
                });

                modalIncreaseButtons.forEach(button => {
                    button.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        increaseQuantity(id);
                    });
                });

                modalRemoveButtons.forEach(button => {
                    button.addEventListener('click', function() {
                        const id = this.getAttribute('data-id');
                        removeFromCart(id);
                    });
                });
            }
        }

        // Update cart total
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        if (cartTotal) cartTotal.textContent = `₦${total.toFixed(2)}`;
        if (cartModalTotal) cartModalTotal.textContent = `₦${total.toFixed(2)}`;

        // Save cart to local storage
        localStorage.setItem('bakeryCart', JSON.stringify(cart));
    }

    // Decrease item quantity
    function decreaseQuantity(id) {
        const item = cart.find(item => item.id === id);
        if (item) {
            item.quantity -= 1;
            if (item.quantity <= 0) {
                removeFromCart(id);
            } else {
                updateCart();
            }
        }
    }

    // Increase item quantity
    function increaseQuantity(id) {
        const item = cart.find(item => item.id === id);
        if (item) {
            item.quantity += 1;
            updateCart();
        }
    }

    // Remove item from cart
    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        updateCart();
    }

    // Show notification
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.classList.add('notification');
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 2000);
    }

    // Load cart from local storage
    function loadCart() {
        const savedCart = localStorage.getItem('bakeryCart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
            updateCart();
        }
    }

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // Function to toggle mobile menu
    function toggleMobileMenu() {
        if (navMenu) {
            navMenu.classList.toggle('show');
            document.body.classList.toggle('noscroll');
        }
        if (hamburger) {
            hamburger.classList.toggle('show');
        }
    }

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }


    // Cart modal functionality
    const cartIcon = document.querySelector('.hamburger .cart');
    const cartModal = document.getElementById('cartModal');
    const closeModal = document.querySelector('.close-modal');
    const closeCartBtn = document.querySelector('.close-cart');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const clearCartBtn = document.getElementById('clearCart');

    if (cartIcon && cartModal) {
        cartIcon.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent hamburger menu toggle
            cartModal.classList.add('active');
            document.body.classList.add('noscroll');
        });
    }

    if (closeModal) {
        closeModal.addEventListener('click', function() {
            cartModal.classList.remove('active');
            document.body.classList.remove('noscroll');
        });
    }

    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', function() {
            cartModal.classList.remove('active');
            document.body.classList.remove('noscroll');
        });
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            cartModal.classList.remove('active');
            document.body.classList.remove('noscroll');
        });
    }

    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', function() {
            cart = [];
            updateCart();
            showNotification('Cart cleared!');
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === cartModal) {
            cartModal.classList.remove('active');
            document.body.classList.remove('noscroll');
        }
    });

    // Smooth scrolling for navigation links
    const allNavLinks = document.querySelectorAll('.nav-menu a, .footer-links a, #checkoutBtn');
    
    allNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href;
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    // Close mobile menu if open
                    if (navMenu.classList.contains('show')) {
                        toggleMobileMenu();
                    }
                    
                    // Close cart modal if open
                    if (cartModal && cartModal.classList.contains('active')) {
                        cartModal.classList.remove('active');
                    }
                    
                    // Scroll to target
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Testimonial slider
    const testimonials = document.querySelectorAll('.testimonial');
    const prevButton = document.querySelector('.testimonial-controls .prev');
    const nextButton = document.querySelector('.testimonial-controls .next');
    let currentTestimonial = 0;

    function showTestimonial(index) {
        testimonials.forEach((testimonial, i) => {
            testimonial.style.display = i === index ? 'block' : 'none';
        });
    }

    if (testimonials.length > 0) {
        showTestimonial(currentTestimonial);

        if (prevButton) {
            prevButton.addEventListener('click', function() {
                currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
                showTestimonial(currentTestimonial);
            });
        }

        if (nextButton) {
            nextButton.addEventListener('click', function() {
                currentTestimonial = (currentTestimonial + 1) % testimonials.length;
                showTestimonial(currentTestimonial);
            });
        }
    }

    // Form submission
    const orderForm = document.getElementById('orderForm');
    const newsletterForm = document.getElementById('newsletterForm');

    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Order form submitted, cart length:', cart.length);
            console.log('Cart contents:', cart);
            
            if (cart.length === 0) {
                showNotification('Please add items to your cart before placing an order.');
                return;
            }
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const address = formData.get('address');
            const deliveryDate = formData.get('delivery_date');
            const deliveryTime = formData.get('delivery_time');
            const notes = formData.get('notes');
            
            // Create WhatsApp message
            let whatsappMessage = `*NEW ORDER FROM OVEN CUTE BAKERY*\n\n`;
            whatsappMessage += `*Customer Information:*\n`;
            whatsappMessage += `Name: ${name}\n`;
            whatsappMessage += `Email: ${email}\n`;
            whatsappMessage += `Phone: ${phone}\n`;
            whatsappMessage += `Address: ${address}\n`;
            whatsappMessage += `Delivery Date: ${deliveryDate}\n`;
            whatsappMessage += `Delivery Time: ${deliveryTime}\n`;
            if (notes) whatsappMessage += `Special Instructions: ${notes}\n`;
            whatsappMessage += `\n*Order Items:*\n`;
            
            // Add cart items
            cart.forEach(item => {
                const itemTotal = (item.price * item.quantity).toFixed(2);
                whatsappMessage += `• ${item.name} x${item.quantity} - ₦${itemTotal}\n`;
            });
            
            // Add total
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            whatsappMessage += `\n*Total: ₦${total.toFixed(2)}*\n`;
            whatsappMessage += `\nThank you for your order!`;
            
            // WhatsApp number (replace with actual number)
            const whatsappNumber = '2348033466304'; // Replace with your WhatsApp number
            
            // Create WhatsApp URL
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
            
            // Open WhatsApp
            window.open(whatsappUrl, '_blank');
            
            // Clear cart after sending
            cart = [];
            updateCart();
            this.reset();
            
            showNotification('Order sent to WhatsApp! Please complete your order there.');
        });
    }

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            // In a real application, you would send the email to the server here
            showNotification(`Thank you for subscribing with ${email}!`);
            this.reset();
        });
    }

    // Sticky navigation
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            navbar.classList.add('sticky');
            
            if (scrollTop > lastScrollTop) {
                // Scrolling down
                navbar.classList.add('hide');
            } else {
                // Scrolling up
                navbar.classList.remove('hide');
            }
        } else {
            navbar.classList.remove('sticky');
            navbar.classList.remove('hide');
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Carousel functionality
    function initCarousel() {
        const carouselContainer = document.querySelector('.hero-carousel');
        if (!carouselContainer) return;

        const items = carouselContainer.querySelectorAll('.carousel-item');
        const prevBtn = carouselContainer.querySelector('.carousel-control.prev');
        const nextBtn = carouselContainer.querySelector('.carousel-control.next');
        const indicators = carouselContainer.querySelectorAll('.indicator');
        const heroTitle = carouselContainer.querySelector('.hero-content h1');
        const heroSubtitle = carouselContainer.querySelector('.hero-content p');

        let currentIndex = 0;
        const totalItems = items.length;
        
        // Function to show a specific slide
        function showSlide(index) {
            // Remove active class from all items
            items.forEach(item => item.classList.remove('active'));
            indicators.forEach(dot => dot.classList.remove('active'));
            
            // Add active class to current item and indicator
            items[index].classList.add('active');
            indicators[index].classList.add('active');

            // Update text content
            const newTitle = items[index].querySelector('.hero-text-content h1').textContent;
            const newSubtitle = items[index].querySelector('.hero-text-content p').textContent;
            heroTitle.textContent = newTitle;
            heroSubtitle.textContent = newSubtitle;
        }
        
        // Event listeners for controls
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + totalItems) % totalItems;
                showSlide(currentIndex);
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % totalItems;
                showSlide(currentIndex);
            });
        }
        
        // Event listeners for indicators
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentIndex = index;
                showSlide(currentIndex);
            });
        });
        
        // Auto-advance slides every 5 seconds
        setInterval(() => {
            currentIndex = (currentIndex + 1) % totalItems;
            showSlide(currentIndex);
        }, 5000);
        
        // Initialize first slide
        showSlide(currentIndex);
    }

    // Initialize
    loadCart();
});
