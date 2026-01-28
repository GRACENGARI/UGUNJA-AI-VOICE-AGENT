// Global Variables
let currentPage = 'home';
let isLoading = true;

// Initialize Website when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Starting initialization...');
    // Skip loading screen entirely for now
    initializeWebsiteDirectly();
    
    // Force show home page after a short delay
    setTimeout(() => {
        const homePage = document.getElementById('home');
        if (homePage) {
            homePage.style.display = 'block';
            homePage.classList.add('active');
            console.log('Home page force-shown');
        }
        
        // Test navigation
        console.log('Available pages:', document.querySelectorAll('.page').length);
        document.querySelectorAll('.page').forEach(page => {
            console.log('Page found:', page.id);
        });
    }, 500);
});

// Direct initialization without loading screen
function initializeWebsiteDirectly() {
    console.log('Initializing Ugunja website directly...');
    
    // Hide loading screen immediately
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.style.display = 'none';
    }
    
    // Show home page immediately
    showPage('home');
    
    // Initialize components
    try {
        initializeComponents();
        console.log('Website initialized successfully!');
        
        // Add click handlers to all navigation elements
        setupNavigationHandlers();
        
    } catch (error) {
        console.error('Error initializing components:', error);
    }
    
    isLoading = false;
}

// Setup navigation handlers
function setupNavigationHandlers() {
    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const onclick = this.getAttribute('onclick');
            if (onclick) {
                const pageName = onclick.match(/showPage\('([^']+)'\)/);
                if (pageName) {
                    showPage(pageName[1]);
                }
            }
        });
    });
    
    // Logo click
    const logo = document.querySelector('.nav-logo');
    if (logo) {
        logo.addEventListener('click', function(e) {
            e.preventDefault();
            showPage('home');
        });
    }
    
    // Button clicks
    const buttons = document.querySelectorAll('[onclick*="showPage"]');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const onclick = this.getAttribute('onclick');
            if (onclick) {
                const pageName = onclick.match(/showPage\('([^']+)'\)/);
                if (pageName) {
                    showPage(pageName[1]);
                }
            }
        });
    });
    
    console.log('Navigation handlers setup complete');
}

// Initialize Website
function initializeWebsite() {
    console.log('Initializing Ugunja website...');
    
    // Show loading screen
    showLoadingScreen();
    
    // Simulate loading time
    setTimeout(() => {
        try {
            hideLoadingScreen();
            showPage('home');
            initializeComponents();
            console.log('Website initialized successfully!');
        } catch (error) {
            console.error('Error initializing website:', error);
            // Force show the website even if there's an error
            forceShowWebsite();
        }
    }, 2000);
}

// Force show website if there are errors
function forceShowWebsite() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.style.display = 'none';
    }
    
    const homePage = document.getElementById('home');
    if (homePage) {
        homePage.style.display = 'block';
        homePage.classList.add('active');
    }
    
    isLoading = false;
    console.log('Website force-loaded successfully!');
}

// Loading Screen Functions
function showLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.style.display = 'flex';
    }
}

function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }
    isLoading = false;
}

// Page Navigation System
function showPage(pageName) {
    console.log('Switching to page:', pageName);
    
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.style.display = 'none';
        page.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById(pageName);
    if (targetPage) {
        targetPage.style.display = 'block';
        setTimeout(() => {
            targetPage.classList.add('active');
        }, 50);
        console.log('Page shown:', pageName);
    } else {
        console.error('Page not found:', pageName);
    }
    
    // Update navigation
    updateNavigation(pageName);
    
    // Update current page
    currentPage = pageName;
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Page-specific initializations
    initializePageSpecific(pageName);
    
    // Show success notification
    const pageNames = {
        'home': 'Home',
        'about': 'About Us', 
        'solutions': 'Solutions',
        'features': 'Features',
        'demo': 'Interactive Demo',
        'contact': 'Contact Us'
    };
    
    showNotification(`📄 Switched to ${pageNames[pageName]} page`, 'success');
}

// Update Navigation Active State
function updateNavigation(activePage) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('onclick')?.includes(activePage)) {
            link.classList.add('active');
        }
    });
}

// Initialize Page-Specific Components
function initializePageSpecific(pageName) {
    switch(pageName) {
        case 'home':
            initializeHomePage();
            break;
        case 'demo':
            initializeDemoPage();
            break;
        case 'contact':
            initializeContactPage();
            break;
    }
}

// Initialize Home Page
function initializeHomePage() {
    // Animate counters
    setTimeout(() => {
        animateCounters();
    }, 1000);
    
    // Initialize AI dashboard animations
    initializeAIDashboard();
}

// Initialize Demo Page
function initializeDemoPage() {
    // Set default demo tab
    switchDemoTab('route');
}

// Initialize Contact Page
function initializeContactPage() {
    // Animate contact stats
    setTimeout(() => {
        animateCounters();
    }, 500);
    
    // Add form field animations
    const formInputs = document.querySelectorAll('#contactForm input, #contactForm select, #contactForm textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.classList.remove('focused');
            }
        });
    });
}

// Initialize Components
function initializeComponents() {
    try {
        // Mobile navigation
        initializeMobileNavigation();
        
        // Navbar scroll effect
        initializeNavbarScroll();
        
        // Button interactions
        initializeButtonInteractions();
        
        // Enhanced button interactions for all CTAs
        enhanceAllButtonInteractions();
        
        // Smooth scrolling
        initializeSmoothScrolling();
        
        // Intersection observers
        initializeIntersectionObservers();
        
        // Voice Agent
        initializeVoiceAgent();
        
        console.log('All components initialized successfully!');
    } catch (error) {
        console.error('Error initializing components:', error);
        // Continue anyway - basic functionality should still work
    }
}

// Mobile Navigation
function initializeMobileNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
}

function toggleMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Navbar Scroll Effect
function initializeNavbarScroll() {
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Button Interactions
function initializeButtonInteractions() {
    // Add hover effects to buttons
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translateY(0)';
        });
    });
    
    // Add click effects
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Create ripple effect
            createRippleEffect(e, button);
        });
    });
}

// Create Ripple Effect
function createRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add CSS for ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Smooth Scrolling
function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Intersection Observers
function initializeIntersectionObservers() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.benefit-card, .problem-card, .team-member, .value-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Counter Animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current * 10) / 10;
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// AI Dashboard Animations
function initializeAIDashboard() {
    // Animate metric cards
    const metricCards = document.querySelectorAll('.metric-card');
    metricCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.transform = 'scale(1.05)';
            setTimeout(() => {
                card.style.transform = 'scale(1)';
            }, 200);
        }, index * 300);
    });
    
    // Simulate real-time updates
    setInterval(() => {
        updateLiveMetrics();
    }, 5000);
}

// Update Live Metrics
function updateLiveMetrics() {
    const metricValues = document.querySelectorAll('.metric-value');
    metricValues.forEach(value => {
        const currentValue = parseInt(value.textContent);
        const variation = Math.floor(Math.random() * 10) - 5; // -5 to +5
        const newValue = Math.max(0, currentValue + variation);
        
        // Animate value change
        value.style.transform = 'scale(1.1)';
        value.style.color = '#fbbf24';
        
        setTimeout(() => {
            value.textContent = newValue;
            value.style.transform = 'scale(1)';
            value.style.color = '';
        }, 200);
    });
}

// Demo Tab System
function switchDemoTab(tabName) {
    // Remove active class from all tabs and contents
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Add active class to selected tab and content
    const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
    const activeContent = document.getElementById(`${tabName}-demo`);
    
    if (activeTab) activeTab.classList.add('active');
    if (activeContent) activeContent.classList.add('active');
    
    // Initialize tab-specific animations
    initializeDemoAnimations(tabName);
}

// Demo Animations
function initializeDemoAnimations(tabName) {
    switch(tabName) {
        case 'route':
            animateRouteOptimization();
            break;
        case 'maintenance':
            animateMaintenanceDashboard();
            break;
        case 'demand':
            animateDemandForecasting();
            break;
        case 'auth':
            animateAuthentication();
            break;
    }
}

// Route Optimization Animation
function animateRouteOptimization() {
    const routeSegments = document.querySelectorAll('.route-segment');
    const deliveryStops = document.querySelectorAll('.delivery-stop');
    
    // Reset animations
    routeSegments.forEach(segment => {
        segment.style.transform = 'scaleX(0)';
        segment.style.transformOrigin = 'left';
        segment.style.transition = 'transform 0.8s ease';
    });
    
    // Animate route segments
    routeSegments.forEach((segment, index) => {
        setTimeout(() => {
            segment.style.transform = 'scaleX(1)';
        }, index * 500);
    });
    
    // Animate delivery stops
    deliveryStops.forEach((stop, index) => {
        setTimeout(() => {
            stop.style.transform = 'scale(1.2)';
            setTimeout(() => {
                stop.style.transform = 'scale(1)';
            }, 300);
        }, (index + 1) * 500);
    });
}

// Maintenance Dashboard Animation
function animateMaintenanceDashboard() {
    const vehicleItems = document.querySelectorAll('.vehicle-item');
    
    vehicleItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.transform = 'translateX(0)';
            item.style.opacity = '1';
        }, index * 200);
    });
}

// Demand Forecasting Animation
function animateDemandForecasting() {
    const bars = document.querySelectorAll('.chart-bar');
    
    bars.forEach((bar, index) => {
        setTimeout(() => {
            bar.style.transform = 'scaleY(1)';
        }, index * 200);
    });
}

// Authentication Animation
function animateAuthentication() {
    const qrCode = document.querySelector('.qr-code');
    const scanResult = document.querySelector('.scan-result');
    
    if (qrCode && scanResult) {
        // Scanning animation
        qrCode.style.border = '2px solid #3b82f6';
        qrCode.style.animation = 'pulse 1s ease-in-out 3';
        
        // Show result after scanning
        setTimeout(() => {
            scanResult.style.opacity = '1';
            scanResult.style.transform = 'translateY(0)';
        }, 2000);
    }
}

// Contact Form Handler
function handleContactForm(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        // Show success message
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        
        // Reset form
        form.reset();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 1rem;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Add notification animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex: 1;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0.2rem;
        border-radius: 4px;
        transition: background 0.2s ease;
    }
    
    .notification-close:hover {
        background: rgba(255, 255, 255, 0.2);
    }
`;
document.head.appendChild(notificationStyle);

// Particle System for Hero Background
function createParticleSystem() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const particleContainer = hero.querySelector('.hero-particles');
    if (!particleContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particleFloat ${Math.random() * 10 + 10}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        particleContainer.appendChild(particle);
    }
}

// Add particle animation
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes particleFloat {
        0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleStyle);

// Initialize particle system when home page loads
setTimeout(() => {
    createParticleSystem();
}, 1000);

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.altKey) {
        switch(e.key) {
            case '1':
                e.preventDefault();
                showPage('home');
                break;
            case '2':
                e.preventDefault();
                showPage('about');
                break;
            case '3':
                e.preventDefault();
                showPage('solutions');
                break;
            case '4':
                e.preventDefault();
                showPage('features');
                break;
            case '5':
                e.preventDefault();
                showPage('demo');
                break;
            case '6':
                e.preventDefault();
                showPage('contact');
                break;
        }
    }
});

// Performance Monitoring
function initializePerformanceMonitoring() {
    // Monitor page load performance
    window.addEventListener('load', () => {
        const loadTime = performance.now();
        console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
        
        // Show performance notification for development
        if (loadTime > 3000) {
            console.warn('Page load time is above 3 seconds');
        }
    });
    
    // Monitor memory usage (if available)
    if ('memory' in performance) {
        setInterval(() => {
            const memory = performance.memory;
            if (memory.usedJSHeapSize > 50 * 1024 * 1024) { // 50MB
                console.warn('High memory usage detected');
            }
        }, 30000);
    }
}

// Initialize performance monitoring
initializePerformanceMonitoring();

// Service Worker Registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Demo Interactions
let demoStates = {
    route: { active: false, optimized: false },
    maintenance: { alertShown: false },
    demand: { forecastGenerated: false },
    auth: { scanned: false }
};

// Route Optimization Demo
function startRouteOptimization() {
    const btn = document.getElementById('routeOptimizeBtn');
    const status = document.getElementById('optimizationStatus');
    const routes = document.querySelectorAll('.route-path');
    const results = document.getElementById('optimizationResults');
    
    if (demoStates.route.active) return;
    
    demoStates.route.active = true;
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Optimizing...';
    status.textContent = 'AI Processing Routes...';
    
    // Animate route optimization
    routes.forEach((route, index) => {
        setTimeout(() => {
            const segment = route.querySelector('.route-segment');
            segment.style.transform = 'scaleX(1)';
            segment.style.background = '#10b981';
            
            const stop = route.querySelector('.delivery-stop');
            stop.style.transform = 'scale(1.1)';
            setTimeout(() => {
                stop.style.transform = 'scale(1)';
            }, 300);
        }, index * 800);
    });
    
    // Show results after animation
    setTimeout(() => {
        document.getElementById('distanceValue').textContent = '156 km';
        document.getElementById('distanceImprovement').textContent = '-40% vs manual';
        document.getElementById('timeValue').textContent = '2.5 hrs';
        document.getElementById('timeImprovement').textContent = '-60% faster';
        document.getElementById('savingsValue').textContent = '$245';
        
        status.textContent = 'Optimization Complete!';
        btn.innerHTML = '<i class="fas fa-check"></i> Optimized';
        btn.style.background = '#10b981';
        demoStates.route.optimized = true;
        
        showNotification('Route optimization complete! 40% fuel savings achieved.', 'success');
    }, 3000);
}

function resetRouteDemo() {
    const btn = document.getElementById('routeOptimizeBtn');
    const status = document.getElementById('optimizationStatus');
    const routes = document.querySelectorAll('.route-path');
    
    demoStates.route = { active: false, optimized: false };
    
    routes.forEach(route => {
        const segment = route.querySelector('.route-segment');
        segment.style.transform = 'scaleX(0)';
        segment.style.background = '#d1d5db';
    });
    
    document.getElementById('distanceValue').textContent = '-- km';
    document.getElementById('distanceImprovement').textContent = '--';
    document.getElementById('timeValue').textContent = '-- hrs';
    document.getElementById('timeImprovement').textContent = '--';
    document.getElementById('savingsValue').textContent = '$--';
    
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-play"></i> Start Optimization';
    btn.style.background = '';
    status.textContent = 'Ready to Optimize';
}

// Maintenance Demo
function simulateMaintenanceAlert() {
    const btn = document.getElementById('maintenanceSimulateBtn');
    const vehicle3 = document.querySelector('[data-vehicle="3"]');
    
    if (demoStates.maintenance.alertShown) return;
    
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
    
    setTimeout(() => {
        // Update vehicle 3 to critical state
        document.getElementById('health3').textContent = '25%';
        document.getElementById('engine3').textContent = 'Critical';
        document.getElementById('service3').textContent = 'IMMEDIATE';
        document.getElementById('status3').className = 'status-indicator red';
        
        vehicle3.classList.add('critical');
        vehicle3.style.animation = 'pulse 1s infinite';
        
        btn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Alert Generated';
        btn.style.background = '#ef4444';
        demoStates.maintenance.alertShown = true;
        
        showNotification('Critical maintenance alert! Truck #003 requires immediate attention.', 'error');
    }, 2000);
}

function resetMaintenanceDemo() {
    const btn = document.getElementById('maintenanceSimulateBtn');
    const vehicle3 = document.querySelector('[data-vehicle="3"]');
    
    document.getElementById('health3').textContent = '98%';
    document.getElementById('engine3').textContent = 'Excellent';
    document.getElementById('service3').textContent = '30 days';
    document.getElementById('status3').className = 'status-indicator green';
    
    vehicle3.classList.remove('critical');
    vehicle3.style.animation = '';
    
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Simulate Alert';
    btn.style.background = '';
    demoStates.maintenance.alertShown = false;
}

// Demand Forecasting Demo
function generateForecast() {
    const btn = document.getElementById('forecastBtn');
    const bars = document.querySelectorAll('.bar.predicted');
    
    if (demoStates.demand.forecastGenerated) return;
    
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
    
    setTimeout(() => {
        // Animate predicted bars
        bars.forEach((bar, index) => {
            const heights = ['90%', '85%'];
            const values = ['180', '170'];
            
            setTimeout(() => {
                bar.style.height = heights[index];
                bar.querySelector('.bar-value').textContent = values[index];
            }, index * 500);
        });
        
        // Update insights
        setTimeout(() => {
            document.getElementById('accuracyValue').textContent = '95.2%';
            document.getElementById('stockValue').textContent = '350 units';
            document.getElementById('savingsInsight').textContent = '$12,500';
            
            btn.innerHTML = '<i class="fas fa-check"></i> Forecast Complete';
            btn.style.background = '#10b981';
            demoStates.demand.forecastGenerated = true;
            
            showNotification('Demand forecast generated with 95.2% accuracy!', 'success');
        }, 1500);
    }, 2000);
}

function resetDemandDemo() {
    const btn = document.getElementById('forecastBtn');
    const bars = document.querySelectorAll('.bar.predicted');
    
    bars.forEach(bar => {
        bar.style.height = '0%';
        bar.querySelector('.bar-value').textContent = '--';
    });
    
    document.getElementById('accuracyValue').textContent = '--';
    document.getElementById('stockValue').textContent = '--';
    document.getElementById('savingsInsight').textContent = '--';
    
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-chart-line"></i> Generate Forecast';
    btn.style.background = '';
    demoStates.demand.forecastGenerated = false;
}

// Authentication Demo
function simulateQRScan() {
    const btn = document.getElementById('scanBtn');
    const qrCode = document.getElementById('qrCode');
    const scanLine = document.getElementById('scanLine');
    const result = document.getElementById('scanResult');
    const resultIcon = document.getElementById('resultIcon');
    const resultStatus = document.getElementById('resultStatus');
    
    if (demoStates.auth.scanned) return;
    
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Scanning...';
    
    // Start scanning animation
    qrCode.classList.add('scanning');
    scanLine.style.opacity = '1';
    resultStatus.textContent = 'Scanning QR Code...';
    
    setTimeout(() => {
        // Show verification result
        result.classList.add('verified');
        resultIcon.className = 'fas fa-check-circle';
        resultStatus.textContent = 'Cylinder Verified';
        
        document.getElementById('cylinderId').textContent = 'CYL-2024-001';
        document.getElementById('inspectionDate').textContent = 'Jan 15, 2024';
        document.getElementById('safetyStatus').textContent = 'Safe';
        document.getElementById('safetyStatus').className = 'value safe';
        document.getElementById('authenticityStatus').textContent = 'Genuine';
        document.getElementById('authenticityStatus').className = 'value authentic';
        
        qrCode.classList.remove('scanning');
        scanLine.style.opacity = '0';
        btn.innerHTML = '<i class="fas fa-check"></i> Verified';
        btn.style.background = '#10b981';
        demoStates.auth.scanned = true;
        
        showNotification('Cylinder authenticated successfully! Safe and genuine.', 'success');
    }, 3000);
}

function resetAuthDemo() {
    const btn = document.getElementById('scanBtn');
    const qrCode = document.getElementById('qrCode');
    const scanLine = document.getElementById('scanLine');
    const result = document.getElementById('scanResult');
    const resultIcon = document.getElementById('resultIcon');
    const resultStatus = document.getElementById('resultStatus');
    
    result.classList.remove('verified', 'error');
    qrCode.classList.remove('scanning');
    scanLine.style.opacity = '0';
    
    resultIcon.className = 'fas fa-question-circle';
    resultStatus.textContent = 'Ready to Scan';
    
    document.getElementById('cylinderId').textContent = '--';
    document.getElementById('inspectionDate').textContent = '--';
    document.getElementById('safetyStatus').textContent = '--';
    document.getElementById('safetyStatus').className = 'value';
    document.getElementById('authenticityStatus').textContent = '--';
    document.getElementById('authenticityStatus').className = 'value';
    
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-qrcode"></i> Simulate Scan';
    btn.style.background = '';
    demoStates.auth.scanned = false;
}

// Contact Form Handler
function handleContactSubmission(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitBtn = document.getElementById('submitContactBtn');
    const formStatus = document.getElementById('formStatus');
    const formData = new FormData(form);
    
    // Validate form
    if (!validateContactForm(formData)) {
        return;
    }
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Sending...</span>';
    formStatus.className = 'form-status loading';
    formStatus.textContent = 'Processing your message...';
    
    // Simulate form submission
    setTimeout(() => {
        // Simulate success (in real app, this would be an API call)
        const success = Math.random() > 0.1; // 90% success rate for demo
        
        if (success) {
            // Success state
            submitBtn.innerHTML = '<i class="fas fa-check"></i><span>Message Sent!</span>';
            submitBtn.style.background = var(--accent-color);
            formStatus.className = 'form-status success';
            formStatus.innerHTML = `
                <i class="fas fa-check-circle"></i>
                Thank you! Your message has been sent successfully. 
                We'll get back to you within 24 hours.
            `;
            
            // Reset form after delay
            setTimeout(() => {
                form.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i><span>Send Message</span>';
                submitBtn.style.background = '';
                formStatus.className = 'form-status';
                formStatus.textContent = '';
            }, 3000);
            
            // Show success notification
            showNotification('Message sent successfully! We\'ll contact you soon.', 'success');
            
            // Track conversion (demo purposes)
            trackContactConversion(formData);
            
        } else {
            // Error state
            submitBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i><span>Try Again</span>';
            submitBtn.disabled = false;
            formStatus.className = 'form-status error';
            formStatus.innerHTML = `
                <i class="fas fa-exclamation-circle"></i>
                Sorry, there was an error sending your message. Please try again or contact us directly.
            `;
            
            showNotification('Error sending message. Please try again.', 'error');
        }
    }, 2000);
}

// Form Validation
function validateContactForm(formData) {
    const name = formData.get('name');
    const email = formData.get('email');
    const interest = formData.get('interest');
    const message = formData.get('message');
    
    if (!name || name.length < 2) {
        showNotification('Please enter a valid name (at least 2 characters).', 'error');
        document.getElementById('name').focus();
        return false;
    }
    
    if (!email || !isValidEmail(email)) {
        showNotification('Please enter a valid email address.', 'error');
        document.getElementById('email').focus();
        return false;
    }
    
    if (!interest) {
        showNotification('Please select your area of interest.', 'error');
        document.getElementById('interest').focus();
        return false;
    }
    
    if (!message || message.length < 10) {
        showNotification('Please enter a message (at least 10 characters).', 'error');
        document.getElementById('message').focus();
        return false;
    }
    
    return true;
}

// Email Validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Contact Actions
function initiateEmailContact() {
    const subject = encodeURIComponent('Inquiry about Ugunja AI Logistics Platform');
    const body = encodeURIComponent(`Hello Ugunja Team,

I'm interested in learning more about your AI-powered logistics platform. Please provide more information about:

- Route Optimization
- Predictive Maintenance
- Demand Forecasting
- Digital Authentication

Best regards,`);
    
    const mailtoLink = `mailto:info@ugunja.com?subject=${subject}&body=${body}`;
    
    // Show loading state
    showNotification('Opening email client...', 'info');
    
    setTimeout(() => {
        window.open(mailtoLink, '_blank');
        showNotification('Email client opened! If it didn\'t work, please email us at info@ugunja.com', 'success');
    }, 500);
}

function initiatePhoneContact() {
    const phoneNumber = '+15551234567';
    
    // Show phone options
    const phoneOptions = `
        <div class="phone-options">
            <h4>Contact Options</h4>
            <div class="phone-buttons">
                <button onclick="window.open('tel:${phoneNumber}', '_self')" class="phone-btn">
                    <i class="fas fa-phone"></i>
                    Call Now: ${phoneNumber}
                </button>
                <button onclick="copyToClipboard('${phoneNumber}')" class="phone-btn secondary">
                    <i class="fas fa-copy"></i>
                    Copy Number
                </button>
            </div>
            <p>Available Monday-Friday, 9 AM - 6 PM PST</p>
        </div>
    `;
    
    showCustomModal('Phone Contact', phoneOptions);
}

function showLocationMap() {
    const address = 'Tech Hub, Innovation District, San Francisco, CA 94105';
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    
    showNotification('Opening location in maps...', 'info');
    
    setTimeout(() => {
        window.open(mapsUrl, '_blank');
        showNotification('Location opened in maps!', 'success');
    }, 500);
}

function scheduleDemo() {
    // Pre-fill contact form for demo request
    document.getElementById('interest').value = 'demo-request';
    document.getElementById('message').value = 'I would like to schedule a personalized demo of the Ugunja AI platform. Please let me know your available times.';
    
    // Scroll to form
    document.getElementById('contactForm').scrollIntoView({ 
        behavior: 'smooth',
        block: 'center'
    });
    
    // Highlight form
    const form = document.getElementById('contactForm');
    form.style.border = '2px solid var(--primary-color)';
    form.style.borderRadius = 'var(--border-radius-lg)';
    form.style.padding = '2rem';
    form.style.background = 'rgba(37, 99, 235, 0.05)';
    
    setTimeout(() => {
        form.style.border = '';
        form.style.background = '';
        form.style.padding = '';
    }, 3000);
    
    showNotification('Demo request form pre-filled! Please complete and submit.', 'success');
    
    // Focus on name field
    document.getElementById('name').focus();
}

// Utility Functions
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification(`Copied ${text} to clipboard!`, 'success');
    }).catch(() => {
        showNotification('Could not copy to clipboard. Please copy manually.', 'error');
    });
}

function showCustomModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'custom-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close" onclick="this.closest('.custom-modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles
    const modalStyle = document.createElement('style');
    modalStyle.textContent = `
        .custom-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(5px);
        }
        
        .modal-content {
            background: white;
            border-radius: 16px;
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
            z-index: 1;
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 2rem 2rem 1rem;
            border-bottom: 1px solid #e5e7eb;
        }
        
        .modal-close {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #6b7280;
            padding: 0.5rem;
            border-radius: 50%;
            transition: all 0.2s ease;
        }
        
        .modal-close:hover {
            background: #f3f4f6;
            color: #374151;
        }
        
        .modal-body {
            padding: 1rem 2rem 2rem;
        }
        
        .phone-options {
            text-align: center;
        }
        
        .phone-buttons {
            display: flex;
            flex-direction: column;
            gap: 1rem;
            margin: 1.5rem 0;
        }
        
        .phone-btn {
            padding: 1rem 2rem;
            border: none;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            background: var(--primary-color);
            color: white;
        }
        
        .phone-btn.secondary {
            background: var(--gray-200);
            color: var(--gray-700);
        }
        
        .phone-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
    `;
    document.head.appendChild(modalStyle);
}

function trackContactConversion(formData) {
    // Demo analytics tracking
    const conversionData = {
        timestamp: new Date().toISOString(),
        name: formData.get('name'),
        email: formData.get('email'),
        company: formData.get('company'),
        interest: formData.get('interest'),
        source: 'website_contact_form'
    };
    
    console.log('Contact conversion tracked:', conversionData);
    
    // In a real app, this would send to analytics service
    // analytics.track('contact_form_submitted', conversionData);
}

// Enhanced Button Interactions for all CTAs
function enhanceAllButtonInteractions() {
    // Get Started buttons
    const getStartedButtons = document.querySelectorAll('#getStartedBtn, .btn-cta-secondary, #ctaContactBtn');
    getStartedButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (!btn.onclick || btn.onclick.toString().includes('showPage')) {
                e.preventDefault();
                
                const originalHTML = btn.innerHTML;
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Loading Contact...</span>';
                btn.disabled = true;
                
                setTimeout(() => {
                    showPage('contact');
                    btn.innerHTML = originalHTML;
                    btn.disabled = false;
                    
                    // Auto-focus on contact form
                    setTimeout(() => {
                        document.getElementById('name').focus();
                        showNotification('Ready to get started! Please fill out the form below.', 'success');
                    }, 500);
                }, 1000);
            }
        });
    });
    
    // Try Demo buttons
    const tryDemoButtons = document.querySelectorAll('#tryDemoBtn, .btn-cta-primary, #ctaDemoBtn, #heroDemoBtn');
    tryDemoButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (!btn.onclick || btn.onclick.toString().includes('showPage')) {
                e.preventDefault();
                
                const originalHTML = btn.innerHTML;
                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Loading Demo...</span>';
                btn.disabled = true;
                
                setTimeout(() => {
                    showPage('demo');
                    btn.innerHTML = originalHTML;
                    btn.disabled = false;
                    
                    // Auto-start first demo
                    setTimeout(() => {
                        switchDemoTab('route');
                        showNotification('Welcome to our interactive demos! Try the route optimization.', 'success');
                    }, 500);
                }, 1000);
            }
        });
    });
}

// Export contact functions
window.handleContactSubmission = handleContactSubmission;
window.initiateEmailContact = initiateEmailContact;
window.initiatePhoneContact = initiatePhoneContact;
window.showLocationMap = showLocationMap;
window.scheduleDemo = scheduleDemo;

// Voice Agent Integration
let voiceAgentActive = false;

// Toggle Voice Agent
function toggleVoiceAgent() {
    const convaiWidget = document.querySelector('elevenlabs-convai');
    const voiceBtn = document.querySelector('.btn-voice');
    const body = document.body;
    
    if (convaiWidget) {
        if (!voiceAgentActive) {
            // Activate voice agent
            convaiWidget.style.display = 'block';
            body.classList.add('voice-ai-active');
            voiceAgentActive = true;
            
            // Update button text
            if (voiceBtn) {
                voiceBtn.innerHTML = '<i class="fas fa-microphone-slash"></i><span>Stop Voice</span>';
            }
            
            // Show notification
            showNotification('Voice AI Assistant activated! You can now speak with Ugunja.', 'success');
            
            // Trigger the widget to start listening (if supported)
            try {
                convaiWidget.click();
            } catch (e) {
                console.log('Auto-activation not supported, user needs to click the widget');
            }
        } else {
            // Deactivate voice agent
            convaiWidget.style.display = 'none';
            body.classList.remove('voice-ai-active');
            voiceAgentActive = false;
            
            // Update button text
            if (voiceBtn) {
                voiceBtn.innerHTML = '<i class="fas fa-microphone"></i><span>Voice AI</span>';
            }
            
            // Show notification
            showNotification('Voice AI Assistant deactivated.', 'info');
        }
    } else {
        showNotification('Voice AI is loading... Please try again in a moment.', 'info');
    }
}

// Initialize Voice Agent when page loads
function initializeVoiceAgent() {
    // Simple voice agent initialization
    setTimeout(() => {
        const convaiWidget = document.querySelector('elevenlabs-convai');
        if (convaiWidget) {
            // Initially hide the widget
            convaiWidget.style.display = 'none';
            console.log('Voice AI Agent ready');
        }
    }, 2000);
}

// Export voice functions
// Export functions for global access
window.showPage = showPage;
window.switchDemoTab = switchDemoTab;
window.toggleMobileMenu = toggleMobileMenu;
window.forceShowWebsite = forceShowWebsite;

// Test navigation function
window.testNavigation = function() {
    console.log('Testing navigation...');
    const pages = ['home', 'about', 'solutions', 'features', 'demo', 'contact'];
    let index = 0;
    
    const testNext = () => {
        if (index < pages.length) {
            console.log(`Testing page: ${pages[index]}`);
            showPage(pages[index]);
            index++;
            setTimeout(testNext, 2000);
        } else {
            console.log('Navigation test complete!');
            showPage('home');
        }
    };
    
    testNext();
};

// Quick navigation functions for testing
window.goHome = () => showPage('home');
window.goAbout = () => showPage('about');
window.goSolutions = () => showPage('solutions');
window.goFeatures = () => showPage('features');
window.goDemo = () => showPage('demo');
window.goContact = () => showPage('contact');
// Export demo functions
window.startRouteOptimization = startRouteOptimization;
window.resetRouteDemo = resetRouteDemo;
window.simulateMaintenanceAlert = simulateMaintenanceAlert;
window.resetMaintenanceDemo = resetMaintenanceDemo;
window.generateForecast = generateForecast;
window.resetDemandDemo = resetDemandDemo;
window.simulateQRScan = simulateQRScan;
window.resetAuthDemo = resetAuthDemo;

// Dynamic About Page Functions
function showStoryDetail(type) {
    const details = {
        innovation: "Our innovation-driven approach combines cutting-edge AI research with practical industry applications. We continuously invest in R&D to stay ahead of technological trends and deliver breakthrough solutions.",
        customer: "Every solution we develop starts with understanding our customers' real challenges. We work closely with LPG companies to ensure our AI platform addresses their specific needs and delivers measurable results.",
        sustainability: "Sustainability is at the core of our mission. By optimizing routes and reducing fuel consumption, we help companies reduce their carbon footprint while improving profitability."
    };
    
    showNotification(`💡 ${details[type]}`, 'info');
}

function showTimelineDetail(period) {
    const details = {
        '2023': "🚀 Ugunja was founded by a team of AI researchers and logistics experts who recognized the massive potential for AI transformation in the LPG industry.",
        '2024-q1': "🧠 Our team developed and tested the first versions of our AI models for route optimization, predictive maintenance, and demand forecasting.",
        '2024-q4': "🎯 We successfully launched our integrated Intelligence Engine, combining all four core solutions into a unified platform."
    };
    
    showNotification(details[period], 'success');
}

function showTeamMemberDetail(member) {
    const profiles = {
        sarah: {
            name: "Dr. Sarah Chen",
            role: "Chief AI Officer",
            details: "PhD in Machine Learning from Stanford. Previously led AI initiatives at Google and Tesla. Expert in predictive analytics and neural networks. Published 50+ research papers.",
            achievements: ["Led development of route optimization AI", "Reduced prediction errors by 95%", "Patent holder for 3 AI algorithms"]
        },
        michael: {
            name: "Michael Rodriguez",
            role: "Head of Logistics",
            details: "15+ years at FedEx and UPS. Expert in supply chain optimization and fleet management. MBA from Wharton. Transformed logistics for Fortune 500 companies.",
            achievements: ["Optimized 10,000+ delivery routes", "Reduced operational costs by 40%", "Industry speaker and consultant"]
        },
        emily: {
            name: "Emily Johnson",
            role: "Security & Authentication Lead",
            details: "Cybersecurity expert with focus on IoT and blockchain. Former NSA analyst. MS in Cybersecurity from MIT. Specialist in digital authentication systems.",
            achievements: ["Designed blockchain authentication system", "Zero security breaches in 5 years", "Certified Ethical Hacker (CEH)"]
        },
        david: {
            name: "David Kim",
            role: "Data Science Director",
            details: "Specialist in demand forecasting and predictive modeling. PhD in Statistics from UC Berkeley. Former Amazon and Netflix data scientist.",
            achievements: ["Built demand models with 95% accuracy", "Processed 100TB+ of logistics data", "Created 20+ predictive algorithms"]
        }
    };
    
    const profile = profiles[member];
    const modalContent = `
        <div class="team-profile">
            <div class="profile-header">
                <div class="profile-avatar">
                    <i class="fas fa-user-tie"></i>
                </div>
                <div class="profile-info">
                    <h3>${profile.name}</h3>
                    <p class="profile-role">${profile.role}</p>
                </div>
            </div>
            <div class="profile-details">
                <p>${profile.details}</p>
                <h4>Key Achievements:</h4>
                <ul>
                    ${profile.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;
    
    showCustomModal(`Team Profile - ${profile.name}`, modalContent);
}

// Dynamic Solutions Page Functions
function updateVehicles(value) {
    document.getElementById('vehicles').value = value;
    calculateROI();
}

function updateFuel(value) {
    document.getElementById('monthly-fuel').value = value;
    calculateROI();
}

function updateMaintenance(value) {
    document.getElementById('maintenance').value = value;
    calculateROI();
}

function generateROIReport() {
    const vehicles = document.getElementById('vehicles').value;
    const fuel = document.getElementById('monthly-fuel').value;
    const maintenance = document.getElementById('maintenance').value;
    const totalSavings = document.getElementById('total-savings').textContent;
    
    const report = `
        📊 UGUNJA ROI REPORT
        
        Fleet Size: ${vehicles} vehicles
        Monthly Fuel Cost: $${parseInt(fuel).toLocaleString()}
        Monthly Maintenance: $${parseInt(maintenance).toLocaleString()}
        
        PROJECTED ANNUAL SAVINGS: ${totalSavings}
        
        🎯 Key Benefits:
        • 40% reduction in fuel costs
        • 30% savings on maintenance
        • 98.5% delivery efficiency
        • 24/7 real-time monitoring
        
        Ready to transform your logistics? Contact us for a personalized demo!
    `;
    
    // Create downloadable report
    const blob = new Blob([report], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Ugunja-ROI-Report.txt';
    a.click();
    window.URL.revokeObjectURL(url);
    
    showNotification('📊 ROI Report generated and downloaded!', 'success');
}

function shareROI() {
    const totalSavings = document.getElementById('total-savings').textContent;
    const shareText = `🚀 Ugunja AI can save our company ${totalSavings} annually through intelligent logistics optimization! Check out their ROI calculator: http://localhost:8000`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Ugunja AI ROI Results',
            text: shareText,
            url: window.location.href
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(shareText).then(() => {
            showNotification('📋 ROI results copied to clipboard!', 'success');
        });
    }
}

// Enhanced Demo Functions (already exist but let me add more interactivity)
let demoStates = {
    route: { active: false, optimized: false },
    maintenance: { alertShown: false },
    demand: { forecastGenerated: false },
    auth: { scanned: false }
};

// Route Optimization Demo
function startRouteOptimization() {
    const btn = document.getElementById('routeOptimizeBtn');
    const status = document.getElementById('optimizationStatus');
    const routes = document.querySelectorAll('.route-path');
    
    if (demoStates.route.active) return;
    
    demoStates.route.active = true;
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Optimizing...';
    status.textContent = 'AI Processing Routes...';
    
    // Animate route optimization
    routes.forEach((route, index) => {
        setTimeout(() => {
            const segment = route.querySelector('.route-segment');
            segment.style.transform = 'scaleX(1)';
            segment.style.background = '#10b981';
            
            const stop = route.querySelector('.delivery-stop');
            stop.style.transform = 'scale(1.1)';
            setTimeout(() => {
                stop.style.transform = 'scale(1)';
            }, 300);
        }, index * 800);
    });
    
    // Show results after animation
    setTimeout(() => {
        document.getElementById('distanceValue').textContent = '156 km';
        document.getElementById('distanceImprovement').textContent = '-40% vs manual';
        document.getElementById('timeValue').textContent = '2.5 hrs';
        document.getElementById('timeImprovement').textContent = '-60% faster';
        document.getElementById('savingsValue').textContent = '$245';
        
        status.textContent = 'Optimization Complete!';
        btn.innerHTML = '<i class="fas fa-check"></i> Optimized';
        btn.style.background = '#10b981';
        demoStates.route.optimized = true;
        
        showNotification('🎯 Route optimization complete! 40% fuel savings achieved.', 'success');
    }, 3000);
}

function resetRouteDemo() {
    const btn = document.getElementById('routeOptimizeBtn');
    const status = document.getElementById('optimizationStatus');
    const routes = document.querySelectorAll('.route-path');
    
    demoStates.route = { active: false, optimized: false };
    
    routes.forEach(route => {
        const segment = route.querySelector('.route-segment');
        segment.style.transform = 'scaleX(0)';
        segment.style.background = '#d1d5db';
    });
    
    document.getElementById('distanceValue').textContent = '-- km';
    document.getElementById('distanceImprovement').textContent = '--';
    document.getElementById('timeValue').textContent = '-- hrs';
    document.getElementById('timeImprovement').textContent = '--';
    document.getElementById('savingsValue').textContent = '$--';
    
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-play"></i> Start Optimization';
    btn.style.background = '';
    status.textContent = 'Ready to Optimize';
}

// Maintenance Demo
function simulateMaintenanceAlert() {
    const btn = document.getElementById('maintenanceSimulateBtn');
    const vehicle3 = document.querySelector('[data-vehicle="3"]');
    
    if (demoStates.maintenance.alertShown) return;
    
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
    
    setTimeout(() => {
        // Update vehicle 3 to critical state
        document.getElementById('health3').textContent = '25%';
        document.getElementById('engine3').textContent = 'Critical';
        document.getElementById('service3').textContent = 'IMMEDIATE';
        document.getElementById('status3').className = 'status-indicator red';
        
        vehicle3.classList.add('critical');
        vehicle3.style.animation = 'pulse 1s infinite';
        
        btn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Alert Generated';
        btn.style.background = '#ef4444';
        demoStates.maintenance.alertShown = true;
        
        showNotification('⚠️ Critical maintenance alert! Truck #003 requires immediate attention.', 'error');
    }, 2000);
}

function resetMaintenanceDemo() {
    const btn = document.getElementById('maintenanceSimulateBtn');
    const vehicle3 = document.querySelector('[data-vehicle="3"]');
    
    document.getElementById('health3').textContent = '98%';
    document.getElementById('engine3').textContent = 'Excellent';
    document.getElementById('service3').textContent = '30 days';
    document.getElementById('status3').className = 'status-indicator green';
    
    vehicle3.classList.remove('critical');
    vehicle3.style.animation = '';
    
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Simulate Alert';
    btn.style.background = '';
    demoStates.maintenance.alertShown = false;
}

// Demand Forecasting Demo
function generateForecast() {
    const btn = document.getElementById('forecastBtn');
    const bars = document.querySelectorAll('.bar.predicted');
    
    if (demoStates.demand.forecastGenerated) return;
    
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
    
    setTimeout(() => {
        // Animate predicted bars
        bars.forEach((bar, index) => {
            const heights = ['90%', '85%'];
            const values = ['180', '170'];
            
            setTimeout(() => {
                bar.style.height = heights[index];
                bar.querySelector('.bar-value').textContent = values[index];
            }, index * 500);
        });
        
        // Update insights
        setTimeout(() => {
            document.getElementById('accuracyValue').textContent = '95.2%';
            document.getElementById('stockValue').textContent = '350 units';
            document.getElementById('savingsInsight').textContent = '$12,500';
            
            btn.innerHTML = '<i class="fas fa-check"></i> Forecast Complete';
            btn.style.background = '#10b981';
            demoStates.demand.forecastGenerated = true;
            
            showNotification('📈 Demand forecast generated with 95.2% accuracy!', 'success');
        }, 1500);
    }, 2000);
}

function resetDemandDemo() {
    const btn = document.getElementById('forecastBtn');
    const bars = document.querySelectorAll('.bar.predicted');
    
    bars.forEach(bar => {
        bar.style.height = '0%';
        bar.querySelector('.bar-value').textContent = '--';
    });
    
    document.getElementById('accuracyValue').textContent = '--';
    document.getElementById('stockValue').textContent = '--';
    document.getElementById('savingsInsight').textContent = '--';
    
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-chart-line"></i> Generate Forecast';
    btn.style.background = '';
    demoStates.demand.forecastGenerated = false;
}

// Authentication Demo
function simulateQRScan() {
    const btn = document.getElementById('scanBtn');
    const qrCode = document.getElementById('qrCode');
    const scanLine = document.getElementById('scanLine');
    const result = document.getElementById('scanResult');
    const resultIcon = document.getElementById('resultIcon');
    const resultStatus = document.getElementById('resultStatus');
    
    if (demoStates.auth.scanned) return;
    
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Scanning...';
    
    // Start scanning animation
    qrCode.classList.add('scanning');
    scanLine.style.opacity = '1';
    resultStatus.textContent = 'Scanning QR Code...';
    
    setTimeout(() => {
        // Show verification result
        result.classList.add('verified');
        resultIcon.className = 'fas fa-check-circle';
        resultStatus.textContent = 'Cylinder Verified';
        
        document.getElementById('cylinderId').textContent = 'CYL-2024-001';
        document.getElementById('inspectionDate').textContent = 'Jan 15, 2024';
        document.getElementById('safetyStatus').textContent = 'Safe';
        document.getElementById('safetyStatus').className = 'value safe';
        document.getElementById('authenticityStatus').textContent = 'Genuine';
        document.getElementById('authenticityStatus').className = 'value authentic';
        
        qrCode.classList.remove('scanning');
        scanLine.style.opacity = '0';
        btn.innerHTML = '<i class="fas fa-check"></i> Verified';
        btn.style.background = '#10b981';
        demoStates.auth.scanned = true;
        
        showNotification('✅ Cylinder authenticated successfully! Safe and genuine.', 'success');
    }, 3000);
}

function resetAuthDemo() {
    const btn = document.getElementById('scanBtn');
    const qrCode = document.getElementById('qrCode');
    const scanLine = document.getElementById('scanLine');
    const result = document.getElementById('scanResult');
    const resultIcon = document.getElementById('resultIcon');
    const resultStatus = document.getElementById('resultStatus');
    
    result.classList.remove('verified', 'error');
    qrCode.classList.remove('scanning');
    scanLine.style.opacity = '0';
    
    resultIcon.className = 'fas fa-question-circle';
    resultStatus.textContent = 'Ready to Scan';
    
    document.getElementById('cylinderId').textContent = '--';
    document.getElementById('inspectionDate').textContent = '--';
    document.getElementById('safetyStatus').textContent = '--';
    document.getElementById('safetyStatus').className = 'value';
    document.getElementById('authenticityStatus').textContent = '--';
    document.getElementById('authenticityStatus').className = 'value';
    
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-qrcode"></i> Simulate Scan';
    btn.style.background = '';
    demoStates.auth.scanned = false;
}

// Export new dynamic functions
window.showStoryDetail = showStoryDetail;
window.showTimelineDetail = showTimelineDetail;
window.showTeamMemberDetail = showTeamMemberDetail;
window.updateVehicles = updateVehicles;
window.updateFuel = updateFuel;
window.updateMaintenance = updateMaintenance;
window.generateROIReport = generateROIReport;
window.shareROI = shareROI;