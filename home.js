// Home Page Interactive Features

// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const closeMenu = document.getElementById('closeMenu');
const mobileMenu = document.getElementById('mobileMenu');
const adminBtn = document.getElementById('adminBtn');

// Animated Number Counters
class AnimatedCounter {
    constructor(element) {
        this.element = element;
        this.target = parseInt(element.getAttribute('data-target')) || 0;
        this.duration = 2000;
        this.startTime = null;
        this.current = 0;
        this.easeOutQuart = t => 1 - --t * t * t * t;
    }

    start() {
        this.startTime = performance.now();
        this.animate();
    }

    animate(currentTime = performance.now()) {
        const elapsed = currentTime - this.startTime;
        const progress = Math.min(elapsed / this.duration, 1);
        const easedProgress = this.easeOutQuart(progress);
        
        this.current = Math.floor(easedProgress * this.target);
        this.element.textContent = this.current.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame((time) => this.animate(time));
        } else {
            this.element.textContent = this.target.toLocaleString();
        }
    }
}

// Initialize all counters
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-value, .stat-number, .hero-stat .stat-value');
    counters.forEach(counter => {
        const animatedCounter = new AnimatedCounter(counter);
        
        // Create intersection observer to trigger animation when in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animatedCounter.start();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(counter);
    });
}

// Live Market Data Simulation
function simulateMarketData() {
    const pairs = document.querySelectorAll('.pair');
    
    pairs.forEach(pair => {
        const priceElement = pair.querySelector('.pair-price');
        const changeElement = pair.querySelector('.pair-change');
        const chartElement = pair.querySelector('.mini-chart');
        
        let currentPrice = parseFloat(priceElement.textContent);
        const pairName = pair.getAttribute('data-pair');
        
        // Different volatility for different pairs
        const volatility = {
            'EUR/USD': 0.0003,
            'GBP/USD': 0.0004,
            'USD/JPY': 0.0005,
            'XAU/USD': 0.8
        }[pairName] || 0.0003;
        
        // Simulate price movement
        setInterval(() => {
            const change = (Math.random() - 0.5) * 2 * volatility;
            currentPrice += change;
            
            // Update price display
            priceElement.textContent = currentPrice.toFixed(pairName === 'XAU/USD' ? 2 : 4);
            
            // Calculate percentage change
            const percentChange = (change / currentPrice) * 100;
            
            // Update change display
            if (percentChange >= 0) {
                changeElement.textContent = `+${percentChange.toFixed(2)}%`;
                changeElement.className = 'pair-change positive';
                chartElement.setAttribute('data-trend', 'up');
            } else {
                changeElement.textContent = `${percentChange.toFixed(2)}%`;
                changeElement.className = 'pair-change negative';
                chartElement.setAttribute('data-trend', 'down');
            }
            
            // Add visual feedback
            pair.style.backgroundColor = percentChange >= 0 
                ? 'rgba(46, 204, 113, 0.05)' 
                : 'rgba(255, 71, 87, 0.05)';
            
            setTimeout(() => {
                pair.style.backgroundColor = '';
            }, 500);
            
        }, 2000 + Math.random() * 3000); // Random intervals for realism
    });
}

// Ripple Effect for Buttons
function addRippleEffect() {
    const buttons = document.querySelectorAll('.btn-primary');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = this.querySelector('.btn-ripple') || document.createElement('span');
            
            if (!this.querySelector('.btn-ripple')) {
                ripple.classList.add('btn-ripple');
                this.appendChild(ripple);
            }
            
            const diameter = Math.max(this.clientWidth, this.clientHeight);
            const radius = diameter / 2;
            
            ripple.style.width = ripple.style.height = `${diameter}px`;
            ripple.style.left = `${e.clientX - this.getBoundingClientRect().left - radius}px`;
            ripple.style.top = `${e.clientY - this.getBoundingClientRect().top - radius}px`;
            
            ripple.style.animation = 'none';
            setTimeout(() => {
                ripple.style.animation = 'ripple 0.6s linear';
            }, 10);
        });
    });
}

// Interactive Dashboard Widgets
function initializeDashboardWidgets() {
    const widgetBtns = document.querySelectorAll('.widget-btn');
    
    widgetBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            widgetBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Simulate loading new data
            const period = this.getAttribute('data-period');
            updateChartData(period);
        });
    });
    
    // Initialize chart
    initializePerformanceChart();
}

// Performance Chart using Chart.js
function initializePerformanceChart() {
    const ctx = document.getElementById('chartCanvas').getContext('2d');
    
    // Create gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(0, 212, 255, 0.3)');
    gradient.addColorStop(1, 'rgba(0, 212, 255, 0)');
    
    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            datasets: [{
                label: 'Performance',
                data: [65, 75, 80, 88, 92, 95, 98],
                backgroundColor: gradient,
                borderColor: '#00d4ff',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#00d4ff',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    borderColor: '#00d4ff',
                    borderWidth: 1,
                    cornerRadius: 8,
                    displayColors: false
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        color: '#8a9bb2'
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        color: '#8a9bb2',
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
    
    window.performanceChart = chart;
}

function updateChartData(period) {
    if (!window.performanceChart) return;
    
    let labels, data;
    
    switch(period) {
        case 'day':
            labels = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:59'];
            data = [92, 93, 94.5, 95, 95.5, 96, 97];
            break;
        case 'week':
            labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            data = [88, 89, 91, 93, 94, 95, 96];
            break;
        case 'month':
            labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
            data = [85, 90, 93, 95];
            break;
    }
    
    window.performanceChart.data.labels = labels;
    window.performanceChart.data.datasets[0].data = data;
    window.performanceChart.update();
}

// Generate Recent Signals
function generateRecentSignals() {
    const signalsList = document.getElementById('signalsList');
    const signals = [
        { pair: 'EUR/USD', type: 'BUY', result: 'win', time: '5 min ago' },
        { pair: 'GBP/USD', type: 'SELL', result: 'win', time: '12 min ago' },
        { pair: 'USD/JPY', type: 'BUY', result: 'win', time: '25 min ago' },
        { pair: 'XAU/USD', type: 'SELL', result: 'loss', time: '45 min ago' },
        { pair: 'EUR/GBP', type: 'BUY', result: 'win', time: '1 hour ago' }
    ];
    
    signals.forEach(signal => {
        const signalItem = document.createElement('div');
        signalItem.className = 'signal-item';
        
        signalItem.innerHTML = `
            <div class="signal-info">
                <span class="signal-pair">${signal.pair}</span>
                <span class="signal-type ${signal.type.toLowerCase()}">${signal.type}</span>
            </div>
            <div class="signal-result ${signal.result}">${signal.result.toUpperCase()}</div>
            <div class="signal-time">${signal.time}</div>
        `;
        
        signalsList.appendChild(signalItem);
    });
}

// Parallax Scrolling Effect
function initializeParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const background = document.querySelector('.background-animation');
        
        if (background) {
            background.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        // Fade in elements on scroll
        const elements = document.querySelectorAll('.feature-card, .stat-card, .widget');
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('animate-in');
            }
        });
    });
}

// Mobile Menu Toggle
function initializeMobileMenu() {
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (closeMenu) {
        closeMenu.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && 
            !menuToggle.contains(e.target) && 
            mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// Admin Panel Access
function initializeAdminAccess() {
    if (adminBtn) {
        adminBtn.addEventListener('click', () => {
            // Redirect to admin panel or open modal
            window.location.href = 'admin.html';
        });
    }
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', () => {
    initializeCounters();
    simulateMarketData();
    addRippleEffect();
    initializeDashboardWidgets();
    generateRecentSignals();
    initializeParallax();
    initializeMobileMenu();
    initializeAdminAccess();
    
    // Add animation classes to hero elements
    const heroElements = document.querySelectorAll('.hero-content > *, .hero-visual');
    heroElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.2}s`;
    });
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl + D for dashboard
    if (e.ctrlKey && e.key === 'd') {
        e.preventDefault();
        document.getElementById('dashboard').scrollIntoView({ behavior: 'smooth' });
    }
    
    // Escape to close mobile menu
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Ctrl + A for admin (hidden feature)
    if (e.ctrlKey && e.key === 'a') {
        e.preventDefault();
        adminBtn.click();
    }
});