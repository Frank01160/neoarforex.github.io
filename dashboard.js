// Dashboard Interactive Features (No Chart.js Required)

class DashboardManager {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.signalsData = [];
        this.chartData = [];
        this.chartLabels = [];
        this.currentPeriod = 'week';
        this.initialize();
    }

    initialize() {
        this.setupPerformanceChart();
        this.loadSignalsData();
        this.setupDashboardWidgets();
        this.setupLiveUpdates();
        this.setupChartControls();
    }

    // Setup Performance Chart with pure Canvas
    setupPerformanceChart() {
        const canvas = document.getElementById('chartCanvas');
        if (!canvas) return;

        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        
        // Set canvas dimensions
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());

        // Draw initial chart
        this.updateChartPeriod('week');
    }

    // Resize canvas to fit container
    resizeCanvas() {
        const container = this.canvas.parentElement;
        const dpr = window.devicePixelRatio || 1;
        
        this.canvas.width = container.clientWidth * dpr;
        this.canvas.height = container.clientHeight * dpr;
        this.canvas.style.width = container.clientWidth + 'px';
        this.canvas.style.height = container.clientHeight + 'px';
        
        this.ctx.scale(dpr, dpr);
        
        // Redraw chart
        this.drawChart();
    }

    // Generate performance data based on period
    generatePerformanceData(period) {
        switch(period) {
            case 'day':
                return [92, 93, 94.5, 95, 95.5, 96, 97];
            case 'week':
                return [88, 89, 91, 93, 94, 95, 96];
            case 'month':
                return [85, 90, 93, 95];
            default:
                return [88, 89, 91, 93, 94, 95, 96];
        }
    }

    // Generate time labels based on period
    generateTimeLabels(period) {
        switch(period) {
            case 'day':
                return ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:59'];
            case 'week':
                return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            case 'month':
                return ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
            default:
                return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        }
    }

    // Draw chart on canvas
    drawChart() {
        if (!this.ctx || !this.chartData.length) return;

        const canvas = this.canvas;
        const ctx = this.ctx;
        const width = canvas.width / (window.devicePixelRatio || 1);
        const height = canvas.height / (window.devicePixelRatio || 1);
        
        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Calculate chart dimensions
        const padding = 40;
        const chartWidth = width - padding * 2;
        const chartHeight = height - padding * 2;
        
        // Find min and max values
        const minValue = Math.min(...this.chartData) * 0.95;
        const maxValue = Math.max(...this.chartData) * 1.05;
        const valueRange = maxValue - minValue;

        // Draw grid
        this.drawGrid(ctx, width, height, padding, chartHeight, minValue, maxValue);

        // Draw data line
        this.drawDataLine(ctx, padding, chartWidth, chartHeight, minValue, valueRange);

        // Draw labels
        this.drawLabels(ctx, width, height, padding, chartWidth);
    }

    // Draw grid lines
    drawGrid(ctx, width, height, padding, chartHeight, minValue, maxValue) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.lineWidth = 1;
        
        // Horizontal grid lines
        const gridLines = 5;
        for (let i = 0; i <= gridLines; i++) {
            const y = padding + (chartHeight / gridLines) * i;
            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(width - padding, y);
            ctx.stroke();
            
            // Draw value labels
            const value = maxValue - ((maxValue - minValue) / gridLines) * i;
            ctx.fillStyle = '#8a9bb2';
            ctx.font = '12px Segoe UI';
            ctx.textAlign = 'right';
            ctx.fillText(value.toFixed(0) + '%', padding - 10, y + 4);
        }
        
        // Vertical grid lines
        const pointCount = this.chartData.length;
        for (let i = 0; i < pointCount; i++) {
            const x = padding + (i * ((width - padding * 2) / (pointCount - 1)));
            ctx.beginPath();
            ctx.moveTo(x, padding);
            ctx.lineTo(x, height - padding);
            ctx.stroke();
            
            // Draw time labels
            if (this.chartLabels[i]) {
                ctx.fillStyle = '#8a9bb2';
                ctx.font = '12px Segoe UI';
                ctx.textAlign = 'center';
                ctx.fillText(this.chartLabels[i], x, height - padding + 20);
            }
        }
    }

    // Draw data line
    drawDataLine(ctx, padding, chartWidth, chartHeight, minValue, valueRange) {
        const pointCount = this.chartData.length;
        
        // Create gradient for line
        const gradient = ctx.createLinearGradient(0, padding, 0, padding + chartHeight);
        gradient.addColorStop(0, 'rgba(0, 212, 255, 0.3)');
        gradient.addColorStop(1, 'rgba(0, 212, 255, 0)');
        
        // Create gradient for fill
        const fillGradient = ctx.createLinearGradient(0, padding, 0, padding + chartHeight);
        fillGradient.addColorStop(0, 'rgba(0, 212, 255, 0.15)');
        fillGradient.addColorStop(1, 'rgba(0, 212, 255, 0.02)');
        
        // Draw filled area
        ctx.beginPath();
        ctx.moveTo(padding, padding + chartHeight);
        
        for (let i = 0; i < pointCount; i++) {
            const x = padding + (i * (chartWidth / (pointCount - 1)));
            const value = this.chartData[i];
            const y = padding + chartHeight - ((value - minValue) / valueRange) * chartHeight;
            
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        
        ctx.lineTo(padding + chartWidth, padding + chartHeight);
        ctx.closePath();
        ctx.fillStyle = fillGradient;
        ctx.fill();
        
        // Draw line
        ctx.beginPath();
        for (let i = 0; i < pointCount; i++) {
            const x = padding + (i * (chartWidth / (pointCount - 1)));
            const value = this.chartData[i];
            const y = padding + chartHeight - ((value - minValue) / valueRange) * chartHeight;
            
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        
        ctx.strokeStyle = '#00d4ff';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
        
        // Draw data points
        for (let i = 0; i < pointCount; i++) {
            const x = padding + (i * (chartWidth / (pointCount - 1)));
            const value = this.chartData[i];
            const y = padding + chartHeight - ((value - minValue) / valueRange) * chartHeight;
            
            // Draw point
            ctx.beginPath();
            ctx.arc(x, y, 6, 0, Math.PI * 2);
            ctx.fillStyle = '#00d4ff';
            ctx.fill();
            
            ctx.beginPath();
            ctx.arc(x, y, 8, 0, Math.PI * 2);
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // Draw value on hover
            this.addPointHover(x, y, value, i);
        }
    }

    // Draw axis labels
    drawLabels(ctx, width, height, padding, chartWidth) {
        // Y-axis label
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 14px Segoe UI';
        ctx.textAlign = 'center';
        ctx.save();
        ctx.translate(padding - 30, height / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillText('Performance (%)', 0, 0);
        ctx.restore();
        
        // X-axis label
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 14px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText('Time Period', width / 2, height - 5);
    }

    // Add hover effect to data points
    addPointHover(x, y, value, index) {
        const canvas = this.canvas;
        
        canvas.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            
            // Check if mouse is near point
            const distance = Math.sqrt(Math.pow(mouseX - x, 2) + Math.pow(mouseY - y, 2));
            
            if (distance < 15) {
                this.drawTooltip(mouseX, mouseY, value, this.chartLabels[index]);
                canvas.style.cursor = 'pointer';
            } else {
                canvas.style.cursor = 'default';
            }
        });
    }

    // Draw tooltip
    drawTooltip(x, y, value, label) {
        const ctx = this.ctx;
        const width = 120;
        const height = 60;
        
        // Clear area
        this.drawChart();
        
        // Draw tooltip background
        ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
        ctx.strokeStyle = '#00d4ff';
        ctx.lineWidth = 1;
        
        // Position tooltip (avoid going off canvas)
        let tooltipX = x - width / 2;
        let tooltipY = y - height - 20;
        
        if (tooltipX < 10) tooltipX = 10;
        if (tooltipX + width > this.canvas.width) tooltipX = this.canvas.width - width - 10;
        if (tooltipY < 10) tooltipY = y + 20;
        
        // Rounded rectangle
        const radius = 8;
        ctx.beginPath();
        ctx.moveTo(tooltipX + radius, tooltipY);
        ctx.lineTo(tooltipX + width - radius, tooltipY);
        ctx.quadraticCurveTo(tooltipX + width, tooltipY, tooltipX + width, tooltipY + radius);
        ctx.lineTo(tooltipX + width, tooltipY + height - radius);
        ctx.quadraticCurveTo(tooltipX + width, tooltipY + height, tooltipX + width - radius, tooltipY + height);
        ctx.lineTo(tooltipX + radius, tooltipY + height);
        ctx.quadraticCurveTo(tooltipX, tooltipY + height, tooltipX, tooltipY + height - radius);
        ctx.lineTo(tooltipX, tooltipY + radius);
        ctx.quadraticCurveTo(tooltipX, tooltipY, tooltipX + radius, tooltipY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        // Draw tooltip content
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 14px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText(label, tooltipX + width / 2, tooltipY + 22);
        
        ctx.fillStyle = '#00d4ff';
        ctx.font = 'bold 16px Segoe UI';
        ctx.fillText(value.toFixed(1) + '%', tooltipX + width / 2, tooltipY + 48);
    }

    // Update chart period
    updateChartPeriod(period) {
        this.currentPeriod = period;
        this.chartData = this.generatePerformanceData(period);
        this.chartLabels = this.generateTimeLabels(period);
        this.drawChart();
        
        // Add visual feedback
        const chartContainer = document.querySelector('.performance-chart');
        chartContainer.style.transform = 'scale(0.98)';
        setTimeout(() => {
            chartContainer.style.transform = 'scale(1)';
            chartContainer.style.transition = 'transform 0.3s ease';
        }, 10);
    }

    // Setup chart controls
    setupChartControls() {
        const periodButtons = document.querySelectorAll('.widget-btn[data-period]');
        
        periodButtons.forEach(button => {
            button.addEventListener('click', () => {
                const period = button.getAttribute('data-period');
                
                // Update active button
                periodButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Update chart
                this.updateChartPeriod(period);
            });
        });
    }

    // Load signals data
    loadSignalsData() {
        this.signalsData = [
            { id: 1, pair: 'EUR/USD', type: 'BUY', entry: 1.0845, sl: 1.0820, tp: 1.0890, result: 'win', pips: 45, time: '5 min ago' },
            { id: 2, pair: 'GBP/USD', type: 'SELL', entry: 1.2650, sl: 1.2680, tp: 1.2600, result: 'win', pips: 50, time: '12 min ago' },
            { id: 3, pair: 'USD/JPY', type: 'BUY', entry: 150.20, sl: 149.90, tp: 150.80, result: 'win', pips: 60, time: '25 min ago' },
            { id: 4, pair: 'XAU/USD', type: 'SELL', entry: 2020.50, sl: 2025.00, tp: 2010.00, result: 'loss', pips: -10, time: '45 min ago' },
            { id: 5, pair: 'EUR/GBP', type: 'BUY', entry: 0.8570, sl: 0.8550, tp: 0.8600, result: 'win', pips: 30, time: '1 hour ago' }
        ];

        this.renderSignalsList();
    }

    // Render signals list
    renderSignalsList() {
        const signalsList = document.getElementById('signalsList');
        if (!signalsList) return;

        signalsList.innerHTML = '';

        this.signalsData.forEach(signal => {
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

    // Setup dashboard widgets
    setupDashboardWidgets() {
        // Update community stats
        this.updateCommunityStats();
    }

    // Update community statistics
    updateCommunityStats() {
        const stats = {
            totalVisitors: window.websiteAnalytics?.uniqueVisitors || 15432,
            activeNow: window.websiteAnalytics?.currentVisitors || 27,
            signalsToday: window.websiteAnalytics?.signalsSentToday || 24
        };

        // Update DOM elements
        const elements = {
            totalVisitors: document.getElementById('totalVisitors'),
            activeNow: document.getElementById('activeNow'),
            signalsToday: document.getElementById('signalsToday')
        };

        for (const [key, element] of Object.entries(elements)) {
            if (element) {
                const value = stats[key];
                this.animateNumberChange(element, value);
            }
        }
    }

    // Animate number change
    animateNumberChange(element, targetValue) {
        const currentValue = parseInt(element.textContent.replace(/,/g, '')) || 0;
        const diff = targetValue - currentValue;
        const duration = 1000;
        const steps = 60;
        const step = diff / steps;
        let currentStep = 0;

        const animate = () => {
            if (currentStep < steps) {
                const newValue = currentValue + (step * currentStep);
                element.textContent = Math.floor(newValue).toLocaleString();
                currentStep++;
                setTimeout(animate, duration / steps);
            } else {
                element.textContent = targetValue.toLocaleString();
            }
        };

        animate();
    }

    // Setup live updates
    setupLiveUpdates() {
        // Update signals every 30 seconds
        setInterval(() => {
            this.updateLiveSignals();
        }, 30000);

        // Update stats every minute
        setInterval(() => {
            this.updateCommunityStats();
        }, 60000);

        // Simulate chart data updates
        setInterval(() => {
            this.updateChartData();
        }, 15000);
    }

    // Update live signals
    updateLiveSignals() {
        // Add new signal
        const newSignal = {
            id: this.signalsData.length + 1,
            pair: this.getRandomPair(),
            type: Math.random() > 0.5 ? 'BUY' : 'SELL',
            entry: this.getRandomPrice(),
            sl: 0,
            tp: 0,
            result: Math.random() > 0.2 ? 'win' : 'loss',
            pips: Math.floor(Math.random() * 100) - 20,
            time: 'Just now'
        };

        // Add to beginning of array
        this.signalsData.unshift(newSignal);

        // Keep only last 5 signals
        if (this.signalsData.length > 5) {
            this.signalsData.pop();
        }

        // Re-render list
        this.renderSignalsList();

        // Add visual feedback
        this.showNewSignalNotification(newSignal);
    }

    // Update chart data
    updateChartData() {
        if (!this.chartData.length) return;

        // Randomly adjust last data point
        const lastIndex = this.chartData.length - 1;
        const change = (Math.random() - 0.5) * 0.5;
        this.chartData[lastIndex] = Math.max(85, Math.min(100, this.chartData[lastIndex] + change));
        
        this.drawChart();
    }

    // Get random currency pair
    getRandomPair() {
        const pairs = ['EUR/USD', 'GBP/USD', 'USD/JPY', 'XAU/USD', 'EUR/GBP', 'AUD/USD', 'USD/CAD', 'NZD/USD'];
        return pairs[Math.floor(Math.random() * pairs.length)];
    }

    // Get random price
    getRandomPrice() {
        return (Math.random() * 100 + 1).toFixed(4);
    }

    // Show new signal notification
    showNewSignalNotification(signal) {
        const notification = document.createElement('div');
        notification.className = 'signal-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-bell"></i>
                <div>
                    <strong>New Signal: ${signal.pair} ${signal.type}</strong>
                    <p>${signal.result === 'win' ? '✅ Win' : '❌ Loss'} | ${Math.abs(signal.pips)} pips</p>
                </div>
            </div>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 30px;
            background: ${signal.result === 'win' ? 'rgba(46, 204, 113, 0.9)' : 'rgba(255, 71, 87, 0.9)'};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideIn 0.3s ease-out;
            max-width: 300px;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255,255,255,0.2);
        `;

        document.body.appendChild(notification);

        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    // Export dashboard data
    exportDashboardData() {
        const data = {
            signals: this.signalsData,
            performance: {
                period: this.currentPeriod,
                data: this.chartData,
                labels: this.chartLabels
            },
            timestamp: new Date().toISOString(),
            analytics: window.websiteAnalytics?.getAnalyticsReport?.()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `dashboard_data_${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        this.showToast('Dashboard data exported!', 'success');
    }

    // Get dashboard statistics
    getDashboardStats() {
        const winRate = this.calculateWinRate();
        const totalPips = this.calculateTotalPips();
        const activeSignals = this.getActiveSignals();

        return {
            winRate,
            totalPips,
            activeSignals,
            totalSignals: this.signalsData.length,
            signalsToday: this.signalsData.filter(s => s.time.includes('min') || s.time === 'Just now').length
        };
    }

    // Calculate win rate
    calculateWinRate() {
        const closedSignals = this.signalsData.filter(s => s.result !== 'pending');
        if (closedSignals.length === 0) return 0;
        
        const wins = closedSignals.filter(s => s.result === 'win').length;
        return Math.round((wins / closedSignals.length) * 100);
    }

    // Calculate total pips
    calculateTotalPips() {
        return this.signalsData.reduce((total, signal) => {
            return total + (signal.pips || 0);
        }, 0);
    }

    // Get active signals
    getActiveSignals() {
        return this.signalsData.filter(signal => signal.result === 'pending').length;
    }

    // Show toast notification
    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = 'dashboard-toast';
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
}

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Wait a moment for everything to load
    setTimeout(() => {
        window.dashboardManager = new DashboardManager();
        
        console.log('Dashboard Manager Initialized (No Chart.js Required)');
        console.log('Available functions:');
        console.log('- dashboardManager.exportDashboardData()');
        console.log('- dashboardManager.getDashboardStats()');
        
        // Add keyboard shortcuts
        addDashboardShortcuts();
    }, 500);
});

// Add CSS animations for notifications
function addNotificationStyles() {
    const style = document.createElement('style');
    style.textContent = `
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

// Add dashboard keyboard shortcuts
function addDashboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl + Shift + E to export data
        if (e.ctrlKey && e.shiftKey && e.key === 'E') {
            e.preventDefault();
            if (window.dashboardManager) {
                window.dashboardManager.exportDashboardData();
            }
        }
        
        // Number keys for chart periods
        if (e.ctrlKey && e.key >= '1' && e.key <= '3') {
            const periods = ['day', 'week', 'month'];
            const index = parseInt(e.key) - 1;
            if (window.dashboardManager) {
                const button = document.querySelector(`.widget-btn[data-period="${periods[index]}"]`);
                if (button) button.click();
            }
        }
    });
}

// Add notification styles when page loads
document.addEventListener('DOMContentLoaded', addNotificationStyles);