// Simple Dynamic Page Navigation
console.log('Loading navigation system...');

function showPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.style.display = 'none';
        page.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageName);
    if (targetPage) {
        targetPage.style.display = 'block';
        targetPage.classList.add('active');
    }
    
    // Update navigation active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('onclick')?.includes(pageName)) {
            link.classList.add('active');
        }
    });
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Show home page by default
    showPage('home');
    
    // Make all navigation links work
    document.querySelectorAll('a[onclick*="showPage"], button[onclick*="showPage"], div[onclick*="showPage"]').forEach(element => {
        element.addEventListener('click', function(e) {
            e.preventDefault();
            const onclick = this.getAttribute('onclick');
            if (onclick) {
                const match = onclick.match(/showPage\('([^']+)'\)/);
                if (match) {
                    showPage(match[1]);
                }
            }
        });
    });
});

// Export to global scope
window.showPage = showPage;