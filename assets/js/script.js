// Design System Documentation JavaScript

// Smooth scroll to sections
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

// Highlight active section in navigation
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-links a');

function highlightActiveSection() {
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 100) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
            link.style.color = 'var(--primary-blue)';
            link.style.backgroundColor = 'var(--bg-light)';
        } else {
            link.style.color = '';
            link.style.backgroundColor = '';
        }
    });
}

window.addEventListener('scroll', highlightActiveSection);
window.addEventListener('load', highlightActiveSection);

// Mobile menu toggle
const createMobileMenuToggle = () => {
    if (window.innerWidth <= 768) {
        let menuButton = document.querySelector('.mobile-menu-toggle');
        
        if (!menuButton) {
            menuButton = document.createElement('button');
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
                box-shadow: var(--shadow-md);
            `;
            document.body.appendChild(menuButton);
            
            menuButton.addEventListener('click', () => {
                const sidebar = document.querySelector('.sidebar');
                sidebar.classList.toggle('open');
                
                if (sidebar.classList.contains('open')) {
                    menuButton.innerHTML = 'âœ•';
                } else {
                    menuButton.innerHTML = 'â˜°';
                }
            });
        }
        
        // Close menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                const sidebar = document.querySelector('.sidebar');
                sidebar.classList.remove('open');
                menuButton.innerHTML = 'â˜°';
            });
        });
    }
};

window.addEventListener('load', createMobileMenuToggle);
window.addEventListener('resize', createMobileMenuToggle);

// Copy color codes to clipboard
document.querySelectorAll('.color-code').forEach(colorCode => {
    colorCode.style.cursor = 'pointer';
    colorCode.title = 'Click to copy';
    
    colorCode.addEventListener('click', function() {
        const text = this.textContent;
        navigator.clipboard.writeText(text).then(() => {
            const originalText = this.textContent;
            this.textContent = 'Copied!';
            setTimeout(() => {
                this.textContent = originalText;
            }, 1000);
        });
    });
});

console.log('Design System Documentation loaded successfully');
