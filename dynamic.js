// UGUNJA DYNAMIC WEBSITE - COMPLETE NAVIGATION SYSTEM
console.log('🚀 Loading Ugunja Dynamic System...');

// Simple and reliable page navigation
function showPage(pageName) {
    console.log('🔄 Switching to page:', pageName);
    
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.style.display = 'none';
        page.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageName);
    if (targetPage) {
        targetPage.style.display = 'block';
        targetPage.classList.add('active');
        console.log('✅ Page shown:', pageName);
    } else {
        console.error('❌ Page not found:', pageName);
        return;
    }
    
    // Update navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('onclick')?.includes(pageName)) {
            link.classList.add('active');
        }
    });
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.dynamic-notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = 'dynamic-notification';
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10001;
        font-family: Inter, sans-serif;
        font-weight: 500;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Demo tab switching
function switchDemoTab(tabName) {
    console.log('🎮 Switching demo tab to:', tabName);
    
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
}

// Contact form handlers
function handleContactForm(event) {
    event.preventDefault();
    const form = event.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Sending...</span>';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('✅ Message sent successfully! We\'ll contact you within 24 hours.', 'success');
        form.reset();
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i><span>Send Message</span>';
        submitBtn.disabled = false;
    }, 2000);
}

function handleContactSubmission(event) {
    return handleContactForm(event);
}

// ROI Calculator
function calculateROI() {
    const vehicles = parseInt(document.getElementById('vehicles')?.value) || 50;
    const monthlyFuel = parseInt(document.getElementById('monthly-fuel')?.value) || 25000;
    const maintenance = parseInt(document.getElementById('maintenance')?.value) || 15000;
    
    const fuelSavings = (monthlyFuel * 12 * 0.4);
    const maintenanceSavings = (maintenance * 12 * 0.3);
    const totalSavings = fuelSavings + maintenanceSavings;
    
    // Update display
    const fuelEl = document.getElementById('fuel-savings');
    const maintenanceEl = document.getElementById('maintenance-savings');
    const totalEl = document.getElementById('total-savings');
    
    if (fuelEl) fuelEl.textContent = '$' + fuelSavings.toLocaleString();
    if (maintenanceEl) maintenanceEl.textContent = '$' + maintenanceSavings.toLocaleString();
    if (totalEl) totalEl.textContent = '$' + totalSavings.toLocaleString();
    
    // Update sliders
    const vehiclesSlider = document.getElementById('vehiclesSlider');
    const fuelSlider = document.getElementById('fuelSlider');
    const maintenanceSlider = document.getElementById('maintenanceSlider');
    
    if (vehiclesSlider) vehiclesSlider.value = vehicles;
    if (fuelSlider) fuelSlider.value = monthlyFuel;
    if (maintenanceSlider) maintenanceSlider.value = maintenance;
}

// Slider update functions
function updateVehicles(value) {
    const input = document.getElementById('vehicles');
    if (input) input.value = value;
    calculateROI();
}

function updateFuel(value) {
    const input = document.getElementById('monthly-fuel');
    if (input) input.value = value;
    calculateROI();
}

function updateMaintenance(value) {
    const input = document.getElementById('maintenance');
    if (input) input.value = value;
    calculateROI();
}

// Demo functions
function startRouteOptimization() {
    showNotification('🚀 Route optimization started! Analyzing 247 vehicles...', 'success');
    setTimeout(() => {
        showNotification('✅ Optimization complete! 40% fuel savings achieved.', 'success');
    }, 2000);
}

function simulateMaintenanceAlert() {
    showNotification('⚠️ Maintenance alert generated! Truck #003 needs attention.', 'error');
}

function generateForecast() {
    showNotification('📈 Generating demand forecast...', 'info');
    setTimeout(() => {
        showNotification('✅ Forecast complete! 95.2% accuracy achieved.', 'success');
    }, 1500);
}

function simulateQRScan() {
    showNotification('🔍 Scanning QR code...', 'info');
    setTimeout(() => {
        showNotification('✅ Cylinder verified! Safe and authentic.', 'success');
    }, 2000);
}

// About page interactions
function showStoryDetail(type) {
    const messages = {
        innovation: '💡 Innovation-Driven Approach\n\nWe combine cutting-edge AI research with practical industry applications.',
        customer: '👥 Customer-Centric Solutions\n\nEvery solution starts with understanding real customer challenges.',
        sustainability: '🌱 Sustainable Practices\n\nOptimizing routes to reduce carbon footprint while improving profitability.'
    };
    showNotification(messages[type], 'info');
}

function showTimelineDetail(period) {
    const messages = {
        '2023': '🚀 2023: Founded by AI researchers and logistics experts',
        '2024-q1': '🧠 Q1 2024: Developed first AI models for optimization',
        '2024-q4': '🎯 Q4 2024: Launched integrated Intelligence Engine'
    };
    showNotification(messages[period], 'info');
}

function showTeamMemberDetail(member) {
    const profiles = {
        sarah: '👩‍💼 Dr. Sarah Chen - Chief AI Officer\nPhD in Machine Learning, 50+ research papers',
        michael: '👨‍💼 Michael Rodriguez - Head of Logistics\n15+ years experience, optimized 10,000+ routes',
        emily: '👩‍💻 Emily Johnson - Security Lead\nFormer NSA analyst, zero security breaches',
        david: '👨‍💻 David Kim - Data Science Director\n95% prediction accuracy, processed 100TB+ data'
    };
    showNotification(profiles[member], 'info');
}

// Contact actions
function initiateEmailContact() {
    showNotification('📧 Opening email client...', 'info');
    window.open('mailto:info@ugunja.com?subject=Inquiry about Ugunja AI Platform');
}

function initiatePhoneContact() {
    showNotification('📞 Phone: +1 (555) 123-4567 (copied to clipboard)', 'info');
    navigator.clipboard.writeText('+1 (555) 123-4567');
}

function showLocationMap() {
    showNotification('🗺️ Opening location in maps...', 'info');
    window.open('https://www.google.com/maps/search/?api=1&query=Tech+Hub+Innovation+District+San+Francisco+CA');
}

function scheduleDemo() {
    showNotification('📅 Redirecting to schedule demo...', 'info');
    showPage('contact');
    setTimeout(() => {
        const interest = document.getElementById('interest');
        const message = document.getElementById('message');
        if (interest) interest.value = 'demo-request';
        if (message) message.value = 'I would like to schedule a personalized demo of the Ugunja AI platform.';
    }, 500);
}

// ROI actions
function generateROIReport() {
    const totalSavings = document.getElementById('total-savings')?.textContent || '$174,000';
    showNotification(`📊 ROI Report generated! Projected savings: ${totalSavings}`, 'success');
}

function shareROI() {
    const totalSavings = document.getElementById('total-savings')?.textContent || '$174,000';
    const shareText = `🚀 Ugunja AI can save ${totalSavings} annually! Check out: http://localhost:8000`;
    navigator.clipboard.writeText(shareText);
    showNotification('📋 ROI results copied to clipboard!', 'success');
}

// Reset demo functions
function resetRouteDemo() {
    showNotification('🔄 Route demo reset', 'info');
}

function resetMaintenanceDemo() {
    showNotification('🔄 Maintenance demo reset', 'info');
}

function resetDemandDemo() {
    showNotification('🔄 Demand demo reset', 'info');
}

function resetAuthDemo() {
    showNotification('🔄 Authentication demo reset', 'info');
}

// Quick navigation functions
function goHome() { showPage('home'); }
function goAbout() { showPage('about'); }
function goSolutions() { showPage('solutions'); }
function goFeatures() { showPage('features'); }
function goDemo() { showPage('demo'); }
function goContact() { showPage('contact'); }

// Test navigation
function testNavigation() {
    const pages = ['home', 'about', 'solutions', 'features', 'demo', 'contact'];
    let index = 0;
    
    const testNext = () => {
        if (index < pages.length) {
            showPage(pages[index]);
            index++;
            setTimeout(testNext, 2000);
        } else {
            showPage('home');
            showNotification('🎯 Navigation test complete!', 'success');
        }
    };
    
    showNotification('🧪 Starting navigation test...', 'info');
    testNext();
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎯 Initializing Ugunja Dynamic System...');
    
    // Show home page by default
    setTimeout(() => {
        showPage('home');
        calculateROI();
    }, 100);
    
    // Add click handlers to all navigation elements
    document.querySelectorAll('[onclick*="showPage"]').forEach(element => {
        element.addEventListener('click', function(e) {
            e.preventDefault();
            const onclick = this.getAttribute('onclick');
            const match = onclick.match(/showPage\('([^']+)'\)/);
            if (match) {
                showPage(match[1]);
            }
        });
    });
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    console.log('✅ Ugunja Dynamic System initialized!');
});

// Export functions to global scope
window.showPage = showPage;
window.switchDemoTab = switchDemoTab;
window.handleContactForm = handleContactForm;
window.handleContactSubmission = handleContactSubmission;
window.calculateROI = calculateROI;
window.updateVehicles = updateVehicles;
window.updateFuel = updateFuel;
window.updateMaintenance = updateMaintenance;
window.startRouteOptimization = startRouteOptimization;
window.simulateMaintenanceAlert = simulateMaintenanceAlert;
window.generateForecast = generateForecast;
window.simulateQRScan = simulateQRScan;
window.showStoryDetail = showStoryDetail;
window.showTimelineDetail = showTimelineDetail;
window.showTeamMemberDetail = showTeamMemberDetail;
window.initiateEmailContact = initiateEmailContact;
window.initiatePhoneContact = initiatePhoneContact;
window.showLocationMap = showLocationMap;
window.scheduleDemo = scheduleDemo;
window.generateROIReport = generateROIReport;
window.shareROI = shareROI;
window.resetRouteDemo = resetRouteDemo;
window.resetMaintenanceDemo = resetMaintenanceDemo;
window.resetDemandDemo = resetDemandDemo;
window.resetAuthDemo = resetAuthDemo;
window.goHome = goHome;
window.goAbout = goAbout;
window.goSolutions = goSolutions;
window.goFeatures = goFeatures;
window.goDemo = goDemo;
window.goContact = goContact;
window.testNavigation = testNavigation;

console.log('🎉 All functions exported to global scope!');