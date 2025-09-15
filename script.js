// FarmConnect JavaScript Functions

// Global Variables
let currentUserType = '';
let isLoggedIn = false;

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    setupAnimations();
});

// Initialize Application
function initializeApp() {
    // Check if user is already logged in
    checkLoginStatus();
    
    // Setup smooth scrolling for navigation links
    setupSmoothScrolling();
    
    // Initialize counters animation
    setupCounterAnimation();
    
    // Setup intersection observer for animations
    setupScrollAnimations();
}

// Event Listeners
function setupEventListeners() {
    // Close modal when clicking outside
    document.addEventListener('click', function(event) {
        const modal = document.getElementById('login-modal');
        if (event.target === modal) {
            closeLoginModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeLoginModal();
        }
    });
    
    // Form submission
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenu.classList.toggle('hidden');
}

// Login Modal Functions
function showLoginModal(userType) {
    currentUserType = userType;
    const modal = document.getElementById('login-modal');
    const modalTitle = document.getElementById('modal-title');
    const loginBtn = document.getElementById('login-btn');
    const signupLink = document.getElementById('signup-link');
    
    // Set modal content based on user type
    if (userType === 'farmer') {
        modalTitle.textContent = 'Farmer Login';
        loginBtn.textContent = 'Login as Farmer';
        loginBtn.className = 'w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition duration-300';
        signupLink.textContent = 'Register as Farmer';
    } else {
        modalTitle.textContent = 'Retailer/Wholesaler Login';
        loginBtn.textContent = 'Login as Retailer';
        loginBtn.className = 'w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition duration-300';
        signupLink.textContent = 'Register as Retailer';
    }
    
    modal.classList.remove('hidden');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Focus on first input
    setTimeout(() => {
        const firstInput = modal.querySelector('input[type="email"]');
        if (firstInput) firstInput.focus();
    }, 300);
}

function closeLoginModal() {
    const modal = document.getElementById('login-modal');
    modal.classList.remove('show');
    setTimeout(() => {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}

// Handle Login Form Submission
function handleLogin(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const email = formData.get('email') || event.target.querySelector('input[type="email"]').value;
    const password = formData.get('password') || event.target.querySelector('input[type="password"]').value;
    
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Show loading state
    const loginBtn = document.getElementById('login-btn');
    const originalText = loginBtn.textContent;
    loginBtn.textContent = 'Logging in...';
    loginBtn.disabled = true;
    loginBtn.classList.add('loading');
    
    // Simulate API call
    setTimeout(() => {
        // Reset button
        loginBtn.textContent = originalText;
        loginBtn.disabled = false;
        loginBtn.classList.remove('loading');
        
        // Mock successful login
        if (email && password) {
            handleSuccessfulLogin(email, currentUserType);
        } else {
            showNotification('Invalid credentials', 'error');
        }
    }, 2000);
}

// Handle Successful Login
function handleSuccessfulLogin(email, userType) {
    isLoggedIn = true;
    
    // Store login info (in real app, use secure storage)
    const userData = {
        email: email,
        userType: userType,
        loginTime: new Date().toISOString()
    };
    
    // Show success message
    showNotification(`Welcome! Logged in as ${userType}`, 'success');
    
    // Close modal
    closeLoginModal();
    
    // Update UI for logged-in state
    updateUIForLoggedInUser(userData);
    
    // Redirect to dashboard (in real app)
    setTimeout(() => {
        redirectToDashboard(userType);
    }, 1500);
}

// Update UI for logged-in user
function updateUIForLoggedInUser(userData) {
    // Update navigation buttons
    const farmerLoginBtn = document.querySelector('button[onclick="showLoginModal(\'farmer\')"]');
    const retailerLoginBtn = document.querySelector('button[onclick="showLoginModal(\'retailer\')"]');
    
    if (userData.userType === 'farmer') {
        farmerLoginBtn.textContent = 'Farmer Dashboard';
        farmerLoginBtn.onclick = () => redirectToDashboard('farmer');
        retailerLoginBtn.style.display = 'none';
    } else {
        retailerLoginBtn.textContent = 'Retailer Dashboard';
        retailerLoginBtn.onclick = () => redirectToDashboard('retailer');
        farmerLoginBtn.style.display = 'none';
    }
}

// Redirect to Dashboard
function redirectToDashboard(userType) {
    // In a real application, this would redirect to the actual dashboard
    if (userType === 'farmer') {
        showNotification('Redirecting to Farmer Dashboard...', 'success');
        // window.location.href = '/farmer-dashboard';
    } else {
        showNotification('Redirecting to Retailer Dashboard...', 'success');
        // window.location.href = '/retailer-dashboard';
    }
}

// Check Login Status (on page load)
function checkLoginStatus() {
    // In real app, check with backend/localStorage
    // For demo purposes, assume not logged in
    isLoggedIn = false;
}

// Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300 ${
        type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Slide in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Slide out and remove
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Smooth Scrolling Setup
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerOffset = 80;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const mobileMenu = document.getElementById('mobile-menu');
                if (!mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    });
}

// Counter Animation
function setupCounterAnimation() {
    const counters = document.querySelectorAll('.stat-item .text-3xl');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString() + (counter.textContent.includes('₹') ? '₹' : '+');
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString() + (counter.textContent.includes('₹') ? '₹M+' : '+');
            }
        };
        
        updateCounter();
    };
    
    // Trigger animation when stats come into view
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target.querySelector('.text-3xl');
                if (counter && !counter.dataset.animated) {
                    counter.dataset.animated = 'true';
                    animateCounter(counter);
                }
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.stat-item').forEach(stat => {
        statsObserver.observe(stat);
    });
}

// Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach((card, index) => {
        card.classList.add('animate-on-scroll');
        card.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Observe section headings
    document.querySelectorAll('section h2').forEach(heading => {
        heading.classList.add('animate-on-scroll');
        observer.observe(heading);
    });
}

// General Animations Setup
function setupAnimations() {
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('button, .feature-card, .stat-item');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.classList.add('interactive');
        });
        
        element.addEventListener('mouseleave', function() {
            this.classList.remove('interactive');
        });
    });
}

// Utility Functions

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Scroll to top function
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Scroll to top functionality is removed to avoid interference with chatbot button

// Form Validation Helpers
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

// API Simulation Functions (for demo purposes)
function simulateAPICall(endpoint, data, delay = 1000) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate success/failure based on data
            if (data.email && data.password) {
                resolve({
                    success: true,
                    message: 'Login successful',
                    user: {
                        id: Math.random().toString(36).substr(2, 9),
                        email: data.email,
                        userType: data.userType
                    }
                });
            } else {
                reject({
                    success: false,
                    message: 'Invalid credentials'
                });
            }
        }, delay);
    });
}

// Error Handling
window.addEventListener('error', function(event) {
    console.error('Global error:', event.error);
    showNotification('Something went wrong. Please try again.', 'error');
});

// Unhandled Promise Rejection
window.addEventListener('unhandledrejection', function(event) {
    console.error('Unhandled promise rejection:', event.reason);
    showNotification('Network error. Please check your connection.', 'error');
    event.preventDefault();
});

// Chatbot Functionality
document.addEventListener('DOMContentLoaded', function() {
    const chatButton = document.getElementById('chat-button');
    const chatWindow = document.getElementById('chat-window');
    const closeChat = document.getElementById('close-chat');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');

    // Toggle chat window
    chatButton.addEventListener('click', () => {
        chatWindow.classList.toggle('hidden');
        setTimeout(() => {
            chatWindow.classList.toggle('scale-95');
            chatWindow.classList.toggle('opacity-0');
        }, 100);
        if (chatMessages.children.length === 0) {
            addBotMessage("Hello! 👋 How can I help you today?");
        }
    });

    // Close chat window
    closeChat.addEventListener('click', () => {
        chatWindow.classList.add('scale-95', 'opacity-0');
        setTimeout(() => {
            chatWindow.classList.add('hidden');
        }, 300);
    });

    // Handle message submission
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const message = chatInput.value.trim();
        if (message) {
            addUserMessage(message);
            chatInput.value = '';
            handleUserMessage(message);
        }
    });

    // Add user message to chat
    function addUserMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'flex justify-end';
        messageDiv.innerHTML = `
            <div class="bg-green-500 text-white rounded-lg py-2 px-4 max-w-[80%]">
                ${message}
            </div>
        `;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Add bot message to chat
    function addBotMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'flex justify-start';
        messageDiv.innerHTML = `
            <div class="bg-gray-100 rounded-lg py-2 px-4 max-w-[80%]">
                ${message}
            </div>
        `;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Handle user message and generate response
    function handleUserMessage(message) {
        // Simulate typing delay
        setTimeout(() => {
            const responses = {
                'hello': 'Hello! How can I help you today?',
                'hi': 'Hi there! What can I do for you?',
                'pricing': 'Our pricing varies based on the products. You can check current market rates in your dashboard once you register.',
                'register': 'You can register as a farmer or retailer using the buttons in the navigation bar.',
                'help': 'I can help you with: \n- Registration process\n- Product listings\n- Market rates\n- Payment process\n- Delivery information',
                'contact': 'You can reach us at support@farmconnect.com or call us at +1234567890',
                'default': 'I apologize, but I\'m not sure about that. Would you like to speak with our support team?'
            };

            let botResponse = responses[message.toLowerCase()] || responses['default'];
            addBotMessage(botResponse);
        }, 1000);
    }
});