// VIP Page JavaScript

class VIPPage {
    constructor() {
        this.selectedPlan = null;
        this.selectedAmount = 0;
        this.initialize();
    }

    initialize() {
        this.setupEventListeners();
        this.setupMobileMenu();
        this.setupPlanSelection();
        this.setupPaymentModal();
        this.setupCopyButtons();
        this.setupAnimations();
    }

    // Setup event listeners
    setupEventListeners() {
        // Join VIP button
        const joinBtn = document.getElementById('joinVipBtn');
        if (joinBtn) {
            joinBtn.addEventListener('click', () => {
                this.showPlanSelection();
            });
        }

        // Schedule call button
        const scheduleBtn = document.getElementById('scheduleCallBtn');
        if (scheduleBtn) {
            scheduleBtn.addEventListener('click', () => {
                this.scheduleCall();
            });
        }

        // Plan selection buttons
        const planButtons = document.querySelectorAll('.plan-select-btn');
        planButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const plan = e.target.getAttribute('data-plan');
                const amount = e.target.getAttribute('data-amount');
                this.selectPlan(plan, amount);
            });
        });

        // Modal close buttons
        const closeModalBtns = document.querySelectorAll('.vip-modal-close, .vip-modal-cancel, .vip-close-success');
        closeModalBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.closeAllModals();
            });
        });

        // Confirm payment button
        const confirmBtn = document.querySelector('.vip-modal-confirm');
        if (confirmBtn) {
            confirmBtn.addEventListener('click', () => {
                this.confirmPayment();
            });
        }

        // Close on overlay click
        const overlays = document.querySelectorAll('.vip-modal-overlay');
        overlays.forEach(overlay => {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    this.closeAllModals();
                }
            });
        });
    }

    // Setup mobile menu
    setupMobileMenu() {
        const toggleBtn = document.querySelector('.vip-nav-toggle');
        const closeBtn = document.querySelector('.vip-close-menu');
        const mobileMenu = document.querySelector('.vip-mobile-menu');

        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                mobileMenu.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        }

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileMenu.contains(e.target) && 
                !toggleBtn.contains(e.target) && 
                mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });

        // Close menu with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Setup plan selection
    setupPlanSelection() {
        const planCards = document.querySelectorAll('.vip-plan-card');
        
        planCards.forEach(card => {
            card.addEventListener('click', (e) => {
                // Don't trigger if clicking on button (button has its own handler)
                if (!e.target.closest('.plan-select-btn')) {
                    const button = card.querySelector('.plan-select-btn');
                    if (button) {
                        const plan = button.getAttribute('data-plan');
                        const amount = button.getAttribute('data-amount');
                        this.selectPlan(plan, amount);
                    }
                }
            });
        });
    }

    // Setup payment modal
    setupPaymentModal() {
        // Plan selection triggers modal
        const planButtons = document.querySelectorAll('.plan-select-btn');
        planButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent card click event
                const plan = e.target.getAttribute('data-plan');
                const amount = e.target.getAttribute('data-amount');
                this.showPaymentModal(plan, amount);
            });
        });
    }

    // Setup copy buttons
    setupCopyButtons() {
        const copyBtn = document.querySelector('.copy-wallet-btn');
        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                this.copyWalletAddress();
            });
        }
    }

    // Setup animations
    setupAnimations() {
        // Animate numbers in stats
        this.animateStats();
        
        // Add hover effects to feature cards
        this.setupFeatureCardAnimations();
        
        // Add scroll animations
        this.setupScrollAnimations();
    }

    // Animate statistics
    animateStats() {
        const stats = document.querySelectorAll('.vip-stat h3');
        
        stats.forEach(stat => {
            const target = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
            const duration = 2000;
            const steps = 60;
            const increment = target / steps;
            let current = 0;
            let step = 0;
            
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    const timer = setInterval(() => {
                        if (step < steps) {
                            current += increment;
                            stat.textContent = Math.floor(current).toLocaleString() + 
                                (stat.textContent.includes('%') ? '%' : 
                                 stat.textContent.includes('+') ? '+' : '');
                            step++;
                        } else {
                            stat.textContent = target.toLocaleString() + 
                                (stat.textContent.includes('%') ? '%' : 
                                 stat.textContent.includes('+') ? '+' : '');
                            clearInterval(timer);
                        }
                    }, duration / steps);
                    
                    observer.unobserve(stat);
                }
            }, { threshold: 0.5 });
            
            observer.observe(stat);
        });
    }

    // Setup feature card animations
    setupFeatureCardAnimations() {
        const featureCards = document.querySelectorAll('.vip-feature-card');
        
        featureCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
            card.classList.add('animate-in');
        });
    }

    // Setup scroll animations
    setupScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, { threshold: 0.1 });
        
        const elements = document.querySelectorAll('.vip-plan-card, .testimonial-card');
        elements.forEach(element => {
            observer.observe(element);
        });
    }

    // Show plan selection
    showPlanSelection() {
        // Scroll to plans section
        const plansSection = document.querySelector('.vip-plans');
        if (plansSection) {
            plansSection.scrollIntoView({ behavior: 'smooth' });
            
            // Highlight the featured plan
            const featuredCard = document.querySelector('.vip-plan-card.featured');
            if (featuredCard) {
                featuredCard.style.animation = 'pulse 2s';
                setTimeout(() => {
                    featuredCard.style.animation = '';
                }, 2000);
            }
        }
    }

    // Select plan
    selectPlan(plan, amount) {
        this.selectedPlan = plan;
        this.selectedAmount = parseInt(amount);
        
        // Update UI to show selected plan
        const planCards = document.querySelectorAll('.vip-plan-card');
        planCards.forEach(card => {
            card.classList.remove('selected');
        });
        
        const selectedCard = document.querySelector(`.vip-plan-card.${plan}`);
        if (selectedCard) {
            selectedCard.classList.add('selected');
        }
        
        // Show payment modal
        this.showPaymentModal(plan, amount);
    }

    // Show payment modal
    showPaymentModal(plan, amount) {
        this.selectedPlan = plan;
        this.selectedAmount = parseInt(amount);
        
        // Update modal content
        const planName = this.getPlanName(plan);
        document.getElementById('selectedVipPlan').textContent = planName;
        document.getElementById('selectedVipAmount').textContent = `$${amount}`;
        document.getElementById('vipPaymentAmount').textContent = amount;
        
        // Show modal
        const paymentModal = document.getElementById('vipPaymentModal');
        paymentModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Get plan name
    getPlanName(plan) {
        const names = {
            'silver': 'Silver VIP',
            'gold': 'Gold VIP',
            'platinum': 'Platinum VIP'
        };
        return names[plan] || 'VIP Plan';
    }

    // Schedule call
    scheduleCall() {
        const telegramLink = 'https://t.me/mistyforex';
        const message = `Hello! I'm interested in Neoar Forex VIP membership and would like to schedule a call.`;
        
        const url = `${telegramLink}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    }

    // Copy wallet address
    copyWalletAddress() {
        const address = '0x28f707ddcae2b3bb6bdb7a3c3791c5cae8b9e8cb';
        navigator.clipboard.writeText(address).then(() => {
            this.showToast('Wallet address copied to clipboard!', 'success');
            
            // Visual feedback
            const copyBtn = document.querySelector('.copy-wallet-btn');
            if (copyBtn) {
                copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
                copyBtn.style.background = '#2ecc71';
                
                setTimeout(() => {
                    copyBtn.innerHTML = '<i class="far fa-copy"></i> Copy';
                    copyBtn.style.background = '';
                }, 2000);
            }
        }).catch(err => {
            this.showToast('Failed to copy address', 'error');
            console.error('Copy failed:', err);
        });
    }

    // Confirm payment
    confirmPayment() {
        // Close payment modal
        this.closeAllModals();
        
        // Show success modal
        const successModal = document.getElementById('vipSuccessModal');
        successModal.classList.add('active');
        
        // Log payment (in real app, send to backend)
        console.log('VIP Payment Confirmed:', {
            plan: this.selectedPlan,
            amount: this.selectedAmount,
            timestamp: new Date().toISOString()
        });
        
        // Track in analytics if available
        if (window.websiteAnalytics) {
            // Add VIP conversion tracking
        }
    }

    // Close all modals
    closeAllModals() {
        const modals = document.querySelectorAll('.vip-modal-overlay');
        modals.forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = 'auto';
    }

    // Show toast notification
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = 'vip-toast';
        toast.textContent = message;
        
        const colors = {
            info: '#00d4ff',
            success: '#2ecc71',
            warning: '#f39c12',
            error: '#ff4757'
        };
        
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: ${colors[type] || colors.info};
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: toastSlideIn 0.3s ease-out;
            max-width: 300px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255,255,255,0.2);
        `;
        
        document.body.appendChild(toast);
        
        // Add animation styles if not present
        if (!document.querySelector('#toast-animations')) {
            const style = document.createElement('style');
            style.id = 'toast-animations';
            style.textContent = `
                @keyframes toastSlideIn {
                    from {
                        transform: translateY(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateY(0);
                        opacity: 1;
                    }
                }
                @keyframes toastSlideOut {
                    from {
                        transform: translateY(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateY(100%);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        // Remove after 3 seconds
        setTimeout(() => {
            toast.style.animation = 'toastSlideOut 0.3s ease-out forwards';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }

    // Export VIP data
    exportVIPData() {
        const data = {
            selectedPlan: this.selectedPlan,
            selectedAmount: this.selectedAmount,
            timestamp: new Date().toISOString(),
            page: 'VIP Access'
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `vip_data_${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.vipPage = new VIPPage();
    
    // Add CSS animations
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
        
        @keyframes pulse {
            0% {
                box-shadow: 0 0 0 0 rgba(255, 215, 0, 0.4);
            }
            70% {
                box-shadow: 0 0 0 20px rgba(255, 215, 0, 0);
            }
            100% {
                box-shadow: 0 0 0 0 rgba(255, 215, 0, 0);
            }
        }
        
        .vip-plan-card.selected {
            border-color: var(--vip-gold);
            box-shadow: 0 0 30px rgba(255, 215, 0, 0.3);
        }
    `;
    document.head.appendChild(style);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl + P to open payment modal for featured plan
        if (e.ctrlKey && e.key === 'p') {
            e.preventDefault();
            const featuredBtn = document.querySelector('.plan-select-btn.featured');
            if (featuredBtn) {
                featuredBtn.click();
            }
        }
        
        // Escape to close modals
        if (e.key === 'Escape') {
            const modals = document.querySelectorAll('.vip-modal-overlay.active');
            if (modals.length > 0) {
                window.vipPage.closeAllModals();
            }
        }
        
        // Ctrl + E to export data
        if (e.ctrlKey && e.key === 'e') {
            e.preventDefault();
            if (window.vipPage) {
                window.vipPage.exportVIPData();
                window.vipPage.showToast('VIP data exported!', 'success');
            }
        }
    });
    
    console.log('VIP Page Initialized');
    console.log('Available functions:');
    console.log('- vipPage.selectPlan(plan, amount)');
    console.log('- vipPage.showPaymentModal(plan, amount)');
    console.log('- vipPage.exportVIPData()');
});