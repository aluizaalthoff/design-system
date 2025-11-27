// Multi-Brand Design System JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const brandSelect = document.getElementById('brand-select');
    const brandShowcases = document.querySelectorAll('.brand-showcase');
    
    // Brand filtering
    brandSelect.addEventListener('change', function() {
        const selectedBrand = this.value;
        
        brandShowcases.forEach(showcase => {
            const showcaseBrand = showcase.getAttribute('data-brand');
            
            if (selectedBrand === 'all') {
                showcase.style.display = 'block';
            } else if (selectedBrand === showcaseBrand) {
                showcase.style.display = 'block';
            } else {
                showcase.style.display = 'none';
            }
        });
    });
    
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Mobile menu toggle
    if (window.innerWidth <= 768) {
        const menuButton = document.createElement('button');
        menuButton.className = 'mobile-menu-toggle';
        menuButton.innerHTML = 'â˜°';
        menuButton.style.cssText = `
            position: fixed;
            top: 20px;
            left: 20px;
            z-index: 200;
            background: var(--primary-blue);
            color: white;
            border: none;
            width: 50px;
            height: 50px;
            border-radius: 8px;
            font-size: 24px;
            cursor: pointer;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        `;
        document.body.appendChild(menuButton);
        
        menuButton.addEventListener('click', () => {
            const sidebar = document.querySelector('.sidebar');
            sidebar.classList.toggle('open');
            menuButton.innerHTML = sidebar.classList.contains('open') ? 'âœ•' : 'â˜°';
        });
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                const sidebar = document.querySelector('.sidebar');
                sidebar.classList.remove('open');
                menuButton.innerHTML = 'â˜°';
            });
        });
    }
    
    console.log('Multi-Brand Design System loaded');
});
