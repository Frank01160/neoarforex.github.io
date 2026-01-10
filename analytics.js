// Website Analytics Tracker

class WebsiteAnalytics {
    constructor() {
        this.analyticsKey = 'neoar_analytics';
        this.sessionId = this.generateSessionId();
        this.startTime = Date.now();
        this.pageViews = 0;
        this.uniqueVisitors = 0;
        this.currentVisitors = 0;
        this.signalsSentToday = 0;
        this.initialize();
    }

    // Generate unique session ID
    generateSessionId() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // Initialize analytics
    initialize() {
        this.loadFromStorage();
        this.trackPageView();
        this.trackSession();
        this.updateLiveDisplays();
        this.startLiveUpdates();
    }

    // Load data from localStorage
    loadFromStorage() {
        const savedData = localStorage.getItem(this.analyticsKey);
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                this.pageViews = data.pageViews || 0;
                this.uniqueVisitors = data.uniqueVisitors || 0;
                this.signalsSentToday = data.signalsSentToday || 0;
            } catch (e) {
                console.error('Error loading analytics data:', e);
            }
        }
    }

    // Save data to localStorage
    saveToStorage() {
        const data = {
            pageViews: this.pageViews,
            uniqueVisitors: this.uniqueVisitors,
            signalsSentToday: this.signalsSentToday,
            lastUpdate: Date.now()
        };
        localStorage.setItem(this.analyticsKey, JSON.stringify(data));
    }

    // Track page view
    trackPageView() {
        this.pageViews++;
        
        // Check if this is a unique visitor
        const visitorId = this.getVisitorId();
        if (!this.isReturningVisitor(visitorId)) {
            this.uniqueVisitors++;
            this.storeVisitor(visitorId);
        }
        
        this.saveToStorage();
        this.updatePageViewsDisplay();
    }

    // Get or create visitor ID
    getVisitorId() {
        let visitorId = localStorage.getItem('visitor_id');
        if (!visitorId) {
            visitorId = 'visitor_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('visitor_id', visitorId);
        }
        return visitorId;
    }

    // Check if visitor is returning
    isReturningVisitor(visitorId) {
        const returningVisitors = JSON.parse(localStorage.getItem('returning_visitors') || '[]');
        return returningVisitors.includes(visitorId);
    }

    // Store visitor ID
    storeVisitor(visitorId) {
        const returningVisitors = JSON.parse(localStorage.getItem('returning_visitors') || '[]');
        returningVisitors.push(visitorId);
        localStorage.setItem('returning_visitors', JSON.stringify(returningVisitors));
    }

    // Track session duration
    trackSession() {
        // Send session data on page unload
        window.addEventListener('beforeunload', () => {
            const sessionDuration = Math.floor((Date.now() - this.startTime) / 1000);
            this.trackSessionDuration(sessionDuration);
        });
    }

    trackSessionDuration(duration) {
        const sessions = JSON.parse(localStorage.getItem('session_durations') || '[]');
        sessions.push({
            sessionId: this.sessionId,
            duration: duration,
            timestamp: Date.now()
        });
        
        // Keep only last 100 sessions
        if (sessions.length > 100) {
            sessions.shift();
        }
        
        localStorage.setItem('session_durations', JSON.stringify(sessions));
    }

    // Get average session duration
    getAverageSessionDuration() {
        const sessions = JSON.parse(localStorage.getItem('session_durations') || '[]');
        if (sessions.length === 0) return 0;
        
        const totalDuration = sessions.reduce((sum, session) => sum + session.duration, 0);
        return Math.floor(totalDuration / sessions.length / 60); // Convert to minutes
    }

    // Simulate live visitors (for demo purposes)
    simulateLiveVisitors() {
        // Base number + random fluctuation
        const baseVisitors = 15;
        const fluctuation = Math.floor(Math.random() * 10) - 3;
        this.currentVisitors = Math.max(5, baseVisitors + fluctuation);
        
        // Simulate signals being sent
        this.signalsSentToday = Math.floor(24 + Math.random() * 12);
    }

    // Update all live displays
    updateLiveDisplays() {
        this.simulateLiveVisitors();
        
        // Update visitor counters
        const liveVisitorsElement = document.getElementById('liveVisitors');
        const activeNowElement = document.getElementById('activeNow');
        const totalVisitorsElement = document.getElementById('totalVisitors');
        const totalPageViewsElement = document.getElementById('totalPageViews');
        const signalsSentElement = document.getElementById('signalsSent');
        const signalsTodayElement = document.getElementById('signalsToday');
        const sessionTimeElement = document.getElementById('sessionTime');
        
        if (liveVisitorsElement) liveVisitorsElement.textContent = this.currentVisitors;
        if (activeNowElement) activeNowElement.textContent = this.currentVisitors;
        if (totalVisitorsElement) totalVisitorsElement.textContent = this.uniqueVisitors.toLocaleString();
        if (totalPageViewsElement) totalPageViewsElement.textContent = this.pageViews.toLocaleString();
        if (signalsSentElement) signalsSentElement.textContent = '12,789';
        if (signalsTodayElement) signalsTodayElement.textContent = this.signalsSentToday;
        if (sessionTimeElement) sessionTimeElement.textContent = this.getAverageSessionDuration();
    }

    // Update page views display
    updatePageViewsDisplay() {
        const element = document.getElementById('totalPageViews');
        if (element) {
            element.textContent = this.pageViews.toLocaleString();
        }
    }

    // Start live updates
    startLiveUpdates() {
        // Update live data every 10 seconds
        setInterval(() => {
            this.updateLiveDisplays();
        }, 10000);
        
        // Simulate visitor count changes every 30 seconds
        setInterval(() => {
            this.simulateVisitorChange();
        }, 30000);
    }

    // Simulate visitor count changes
    simulateVisitorChange() {
        const change = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
        this.currentVisitors = Math.max(5, this.currentVisitors + change);
        
        // Update display
        const liveVisitorsElement = document.getElementById('liveVisitors');
        const activeNowElement = document.getElementById('activeNow');
        
        if (liveVisitorsElement) {
            liveVisitorsElement.textContent = this.currentVisitors;
            liveVisitorsElement.style.color = change > 0 ? '#2ecc71' : change < 0 ? '#ff4757' : '#00d4ff';
            
            setTimeout(() => {
                liveVisitorsElement.style.color = '';
            }, 1000);
        }
        
        if (activeNowElement) {
            activeNowElement.textContent = this.currentVisitors;
        }
    }

    // Get analytics report
    getAnalyticsReport() {
        return {
            pageViews: this.pageViews,
            uniqueVisitors: this.uniqueVisitors,
            currentVisitors: this.currentVisitors,
            signalsSentToday: this.signalsSentToday,
            averageSessionDuration: this.getAverageSessionDuration(),
            sessionId: this.sessionId,
            timestamp: Date.now()
        };
    }

    // Export analytics data
    exportAnalyticsData() {
        const data = this.getAnalyticsReport();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `analytics_${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }
}

// Initialize analytics when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.websiteAnalytics = new WebsiteAnalytics();
    
    // Make analytics available globally for admin panel
    console.log('Website Analytics Initialized');
    console.log('Use window.websiteAnalytics.getAnalyticsReport() for data');
    
    // Auto-update signals count periodically
    setInterval(() => {
        const signalsElement = document.getElementById('signalsSent');
        if (signalsElement) {
            const current = parseInt(signalsElement.textContent.replace(/,/g, ''));
            signalsElement.textContent = (current + 1).toLocaleString();
        }
    }, 60000); // Every minute
});