// Global variables
let selectedTier = '';
let selectedAmount = 0;
let selectedPlanName = '';

// DOM Elements
const paymentModal = document.getElementById('paymentModal');
const successModal = document.getElementById('successModal');
const toast = document.getElementById('toast');
const walletAddress = '0x28f707ddcae2b3bb6bdb7a3c3791c5cae8b9e8cb';

// Plan duration mapping
const planDurations = {
    'tier1': '7 days',
    'tier2': '14 days',
    'tier3': '30 days'
};

// Plan amount mapping (in USDT)
const planAmounts = {
    'tier1': 15,
    'tier2': 25,
    'tier3': 40
};

// Plan name mapping
const planNames = {
    'tier1': 'Weekly Pass',
    'tier2': 'Bi-Weekly Plan',
    'tier3': 'Monthly Mastery'
};

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Set up copy buttons
    setupCopyButtons();
    
    // Set up modal close on outside click
    setupModalClose();
});

// Show payment modal
function showPaymentModal(tier, amount, planName) {
    selectedTier = tier;
    selectedAmount = amount;
    selectedPlanName = planName;
    
    // Update modal content
    document.getElementById('selectedPlan').textContent = planName;
    document.getElementById('selectedAmount').textContent = '$' + amount;
    document.getElementById('selectedDuration').textContent = planDurations[tier];
    document.getElementById('paymentAmount').textContent = amount;
    
    // Show modal with animation
    paymentModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close payment modal
function closePaymentModal() {
    paymentModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// User confirms they've sent payment
function paymentCompleted() {
    closePaymentModal();
    showSuccessModal();
    
    // In a real application, you would send this data to your backend
    console.log('Payment recorded:', {
        tier: selectedTier,
        amount: selectedAmount,
        plan: selectedPlanName,
        timestamp: new Date().toISOString()
    });
}

// Show success modal
function showSuccessModal() {
    successModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close success modal
function closeSuccessModal() {
    successModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Copy wallet address to clipboard
function copyWalletAddress() {
    copyToClipboard(walletAddress);
    showToast('Wallet address copied to clipboard!');
}

function copyModalAddress() {
    copyToClipboard(walletAddress);
    showToast('Wallet address copied to clipboard!');
}

// Generic copy to clipboard function
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        console.log('Text copied to clipboard');
    }).catch(err => {
        console.error('Failed to copy text: ', err);
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
    });
}

// Show toast notification
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Setup copy buttons
function setupCopyButtons() {
    // Additional copy buttons if needed
}

// Setup modal close on outside click
function setupModalClose() {
    paymentModal.addEventListener('click', function(e) {
        if (e.target === paymentModal) {
            closePaymentModal();
        }
    });
    
    successModal.addEventListener('click', function(e) {
        if (e.target === successModal) {
            closeSuccessModal();
        }
    });
}

// Scroll to signals section
function scrollToSignals() {
    document.getElementById('signals').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Escape key closes modals
    if (e.key === 'Escape') {
        if (paymentModal.classList.contains('active')) {
            closePaymentModal();
        }
        if (successModal.classList.contains('active')) {
            closeSuccessModal();
        }
    }
});

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});




// Home Button Enhancement
document.addEventListener('DOMContentLoaded', function() {
    const homeBtn = document.querySelector('.floating-home-btn');
    
    if (homeBtn) {
        // Add pulse animation when page loads
        homeBtn.classList.add('pulse');
        
        // Remove pulse after 3 seconds
        setTimeout(() => {
            homeBtn.classList.remove('pulse');
        }, 3000);
        
        // Add scroll effect - button gets smaller when scrolling
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            if (scrolled > 100) {
                homeBtn.style.transform = 'scale(0.9)';
            } else {
                homeBtn.style.transform = 'scale(1)';
            }
        });
        
        // Add click animation
        homeBtn.addEventListener('click', function(e) {
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.width = '100px';
            ripple.style.height = '100px';
            ripple.style.top = '50%';
            ripple.style.left = '50%';
            ripple.style.transform = 'translate(-50%, -50%)';
            
            this.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                if (ripple.parentNode === this) {
                    this.removeChild(ripple);
                }
            }, 600);
        });
    }
});

// Add ripple animation to CSS if not already present
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: translate(-50%, -50%) scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);
// Add active class to nav links on scroll