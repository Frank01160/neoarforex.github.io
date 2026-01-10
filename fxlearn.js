// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const navLinks = document.querySelectorAll('.nav-link, .mobile-link');
const learnNavLinks = document.querySelectorAll('.learn-nav-link');
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');
const backToTop = document.getElementById('backToTop');

// Mobile Menu Toggle
menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Active navigation highlighting
function setActiveNav() {
    const sections = document.querySelectorAll('.learn-section');
    const scrollPos = window.scrollY + 200;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            // Update learning navigation
            learnNavLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Tab functionality
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabId = button.getAttribute('data-tab');
        
        // Remove active class from all buttons and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        button.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

// Scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offset = 100;
        const sectionTop = section.offsetTop - offset;
        
        window.scrollTo({
            top: sectionTop,
            behavior: 'smooth'
        });
    }
}

// Back to top button
function toggleBackToTop() {
    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
}

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Position size calculator
function calculatePosition() {
    const accountBalance = parseFloat(document.getElementById('accountBalance').value);
    const riskPercent = parseFloat(document.getElementById('riskPercent').value);
    const stopLoss = parseFloat(document.getElementById('stopLoss').value);
    const pairValue = parseFloat(document.getElementById('pairSelect').value);
    
    if (!accountBalance || !riskPercent || !stopLoss) {
        alert('Please fill in all fields');
        return;
    }
    
    // Calculate risk amount
    const riskAmount = (accountBalance * riskPercent) / 100;
    
    // Calculate position size in lots
    // For standard lot (100,000 units)
    const pipValue = 10; // For standard lot, 1 pip = $10 for EUR/USD
    const positionSize = (riskAmount / (stopLoss * pipValue * pairValue)).toFixed(2);
    
    // Calculate position in units
    const positionUnits = Math.round(positionSize * 100000);
    
    // Update results
    document.getElementById('riskAmount').textContent = `$${riskAmount.toFixed(2)}`;
    document.getElementById('positionSize').textContent = positionSize;
    document.getElementById('positionUnits').textContent = positionUnits.toLocaleString();
    
    // Show result
    const calcResult = document.getElementById('calcResult');
    calcResult.style.display = 'block';
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href === '#' || href === '#home') {
            return; // Don't scroll for empty or home anchors
        }
        
        e.preventDefault();
        const targetId = href.substring(1);
        scrollToSection(targetId);
        
        // Close mobile menu if open
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Update active nav on scroll
window.addEventListener('scroll', () => {
    setActiveNav();
    toggleBackToTop();
});

// Update learning navigation on scroll
window.addEventListener('scroll', setActiveNav);

// Initialize active navigation on load
document.addEventListener('DOMContentLoaded', () => {
    setActiveNav();
    
    // Initialize calculator result display
    calculatePosition();
    
    // Add click event to all learn nav links
    learnNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            learnNavLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Close mobile menu with Escape key
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
        
        // Tab navigation with arrow keys
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            const activeTab = document.querySelector('.tab-button.active');
            const tabs = Array.from(tabButtons);
            const currentIndex = tabs.indexOf(activeTab);
            
            if (e.key === 'ArrowRight' && currentIndex < tabs.length - 1) {
                tabs[currentIndex + 1].click();
            } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
                tabs[currentIndex - 1].click();
            }
        }
    });
    
    // Add intersection observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe sections for animations
    document.querySelectorAll('.learn-section').forEach(section => {
        observer.observe(section);
    });
});

// Add some CSS animations
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .learn-section:nth-child(even).animate-in {
        animation-delay: 0.2s;
    }
`;
document.head.appendChild(style);