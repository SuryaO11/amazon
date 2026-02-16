// ===== INTERACTIVE FEATURES FOR AMAZON CLONE =====

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== CART FUNCTIONALITY =====
    let cartCount = 0;
    const cartCountElement = document.querySelector('.cart-count');
    const boxes = document.querySelectorAll('.box');

    // Add click event to all product boxes
    boxes.forEach(box => {
        box.addEventListener('click', function(e) {
            // Don't add if clicking "See more" link
            if (e.target.classList.contains('see-more')) {
                return;
            }
            
            addToCart();
            showAddedAnimation(this);
        });
    });

    function addToCart() {
        cartCount++;
        cartCountElement.textContent = cartCount;
        
        // Animate cart icon
        const navCart = document.querySelector('.nav-cart');
        navCart.style.transform = 'scale(1.2)';
        setTimeout(() => {
            navCart.style.transform = 'scale(1)';
        }, 200);
    }

    function showAddedAnimation(box) {
        const originalText = box.querySelector('h2').textContent;
        box.querySelector('h2').textContent = '✓ Added to Cart!';
        box.style.backgroundColor = '#e8f5e9';
        
        setTimeout(() => {
            box.querySelector('h2').textContent = originalText;
            box.style.backgroundColor = '#ffffff';
        }, 1000);
    }

    // ===== BACK TO TOP BUTTON =====
    const backToTopBtn = document.querySelector('.back-to-top');
    
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ===== SEARCH FUNCTIONALITY =====
    const searchInput = document.querySelector('.search-input');
    const searchIcon = document.querySelector('.search-icon');

    if (searchInput) {
        // Search on Enter key
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });

        // Search on icon click
        if (searchIcon) {
            searchIcon.addEventListener('click', performSearch);
        }
    }

    function performSearch() {
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
            alert(`Searching for: "${searchTerm}"\n\nThis is a demo. In a real application, this would filter products or navigate to search results.`);
            // In real app: window.location.href = `/search?q=${encodeURIComponent(searchTerm)}`;
        }
    }

    // ===== STICKY HEADER SHADOW =====
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 10) {
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
        }
        
        lastScroll = currentScroll;
    });

    // ===== PRODUCT BOX ANIMATIONS =====
    // Animate boxes on scroll (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all boxes with a slight delay for stagger effect
    boxes.forEach((box, index) => {
        box.style.opacity = '0';
        box.style.transform = 'translateY(30px)';
        box.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(box);
    });

    // ===== ACCOUNT DROPDOWN HOVER EFFECT =====
    const navSignin = document.querySelector('.nav-signin');
    
    if (navSignin) {
        navSignin.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        });
        
        navSignin.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'transparent';
        });
    }

    // ===== CATEGORY SELECT CHANGE =====
    const searchSelect = document.querySelector('.search-select');
    
    if (searchSelect) {
        searchSelect.addEventListener('change', function() {
            const selectedCategory = this.value;
            if (selectedCategory !== 'All') {
                console.log(`Category selected: ${selectedCategory}`);
                // In real app: filter products or update search context
            }
        });
    }

    // ===== HERO MESSAGE CLOSE BUTTON (OPTIONAL) =====
    const heroMsg = document.querySelector('.hero-msg');
    
    if (heroMsg) {
        // Add close button
        const closeBtn = document.createElement('span');
        closeBtn.innerHTML = '&times;';
        closeBtn.style.cssText = 'cursor: pointer; margin-left: 15px; font-size: 1.5rem; font-weight: bold;';
        closeBtn.title = 'Close';
        
        closeBtn.addEventListener('click', function() {
            heroMsg.style.animation = 'slideUp 0.3s ease';
            setTimeout(() => {
                heroMsg.style.display = 'none';
            }, 300);
        });
        
        heroMsg.appendChild(closeBtn);
    }

    // ===== PANEL OPTIONS CLICK HANDLERS =====
    const panelOps = document.querySelectorAll('.panel-ops p');
    
    panelOps.forEach(option => {
        option.addEventListener('click', function() {
            alert(`Navigating to: ${this.textContent}\n\nThis is a demo interface.`);
        });
    });

    // ===== CONSOLE WELCOME MESSAGE =====
    console.log('%c🛒 Amazon Clone Enhanced', 'color: #FF9900; font-size: 20px; font-weight: bold;');
    console.log('%cFeatures: Responsive Design, Interactive Cart, Smooth Animations', 'color: #232F3E; font-size: 14px;');

});

// ===== KEYFRAME ANIMATION FOR HERO MESSAGE =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
`;
document.head.appendChild(style);