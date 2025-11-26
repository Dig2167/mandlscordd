// Performance optimization and monitoring for Glasscord

class PerformanceMonitor {
    constructor() {
        this.metrics = {
            loadTime: 0,
            renderTime: 0,
            memoryUsage: 0,
            fps: 0,
            networkLatency: 0
        };
        this.fpsCounter = null;
        this.startTime = performance.now();
    }

    startMonitoring() {
        this.measureLoadTime();
        this.measureMemoryUsage();
        this.measureFPS();
        this.measureNetworkLatency();
    }

    measureLoadTime() {
        window.addEventListener('load', () => {
            this.metrics.loadTime = performance.now() - this.startTime;
            console.log(`Page load time: ${this.metrics.loadTime.toFixed(2)}ms`);
        });
    }

    measureMemoryUsage() {
        if (performance.memory) {
            setInterval(() => {
                this.metrics.memoryUsage = {
                    used: Math.round(performance.memory.usedJSHeapSize / 1048576), // MB
                    total: Math.round(performance.memory.totalJSHeapSize / 1048576), // MB
                    limit: Math.round(performance.memory.jsHeapSizeLimit / 1048576) // MB
                };
            }, 5000);
        }
    }

    measureFPS() {
        let lastTime = performance.now();
        let frames = 0;

        const countFrames = (time) => {
            frames++;
            if (time - lastTime >= 1000) {
                this.metrics.fps = Math.round((frames * 1000) / (time - lastTime));
                lastTime = time;
                frames = 0;
            }
            this.fpsCounter = requestAnimationFrame(countFrames);
        };

        this.fpsCounter = requestAnimationFrame(countFrames);
    }

    async measureNetworkLatency() {
        const start = performance.now();
        try {
            await fetch('/api/ping', { method: 'HEAD', cache: 'no-cache' });
            this.metrics.networkLatency = performance.now() - start;
            console.log(`Network latency: ${this.metrics.networkLatency.toFixed(2)}ms`);
        } catch (error) {
            console.warn('Could not measure network latency');
        }
    }

    getMetrics() {
        return this.metrics;
    }

    stopMonitoring() {
        if (this.fpsCounter) {
            cancelAnimationFrame(this.fpsCounter);
        }
    }
}

// Performance optimizations
class PerformanceOptimizer {
    constructor() {
        this.imageObserver = new IntersectionObserver(this.handleIntersection.bind(this));
        this.resizeObserver = new ResizeObserver(this.handleResize.bind(this));
        this.throttleTimers = new Map();
    }

    // Lazy load images
    lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        images.forEach(img => this.imageObserver.observe(img));
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                this.imageObserver.unobserve(img);
            }
        });
    }

    // Optimize resize handlers
    optimizeResizes() {
        const elements = document.querySelectorAll('.participant, .call-interface');
        elements.forEach(el => this.resizeObserver.observe(el));
    }

    handleResize(entries) {
        entries.forEach(entry => {
            // Debounce resize calculations
            this.debounceResize(entry.target);
        });
    }

    debounceResize(element) {
        const key = element.id || element.className;
        if (this.throttleTimers.has(key)) {
            clearTimeout(this.throttleTimers.get(key));
        }
        
        this.throttleTimers.set(key, setTimeout(() => {
            // Perform expensive resize operations
            this.optimizeVideoLayout(element);
            this.throttleTimers.delete(key);
        }, 16)); // ~60fps
    }

    optimizeVideoLayout(element) {
        if (element.classList.contains('participant')) {
            // Optimize video rendering
            const video = element.querySelector('video');
            if (video) {
                // Reduce video quality on small sizes
                if (element.offsetWidth < 200) {
                    video.style.transform = 'scale(0.8)';
                } else {
                    video.style.transform = 'scale(1)';
                }
            }
        }
    }

    // Memory management
    optimizeMemory() {
        // Clean up event listeners
        this.setupMemoryCleanup();

        // Optimize DOM nodes
        this.optimizeDOMNodes();
    }

    setupMemoryCleanup() {
        window.addEventListener('beforeunload', () => {
            this.cleanupEventListeners();
            this.cleanupWebRTC();
        });
    }

    cleanupEventListeners() {
        // Remove unused event listeners
        document.querySelectorAll('*').forEach(element => {
            if (element.hasAttribute('data-listeners')) {
                element.removeAttribute('data-listeners');
            }
        });
    }

    cleanupWebRTC() {
        if (window.localStream) {
            window.localStream.getTracks().forEach(track => track.stop());
            window.localStream = null;
        }
        
        if (window.screenStream) {
            window.screenStream.getTracks().forEach(track => track.stop());
            window.screenStream = null;
        }

        if (window.peerConnections) {
            Object.values(window.peerConnections).forEach(pc => pc.close());
            window.peerConnections = {};
        }
    }

    optimizeDOMNodes() {
        // Remove hidden elements from DOM
        setInterval(() => {
            const hiddenElements = document.querySelectorAll('.hidden');
            hiddenElements.forEach(el => {
                if (el.parentElement && el.parentElement.classList.contains('messages')) {
                    // Keep recent messages, remove old ones
                    const messageTime = el.getAttribute('data-timestamp');
                    if (messageTime) {
                        const age = Date.now() - parseInt(messageTime);
                        if (age > 300000) { // 5 minutes
                            el.remove();
                        }
                    }
                }
            });
        }, 60000); // Every minute
    }

    // CSS optimizations
    optimizeCSS() {
        // Use CSS containment
        this.applyCSSContainment();

        // Optimize animations
        this.optimizeAnimations();
    }

    applyCSSContainment() {
        const containers = document.querySelectorAll('.message-group, .friend-item, .channel');
        containers.forEach(container => {
            container.style.contain = 'layout style paint';
        });
    }

    optimizeAnimations() {
        const animatedElements = document.querySelectorAll('.message-group, .friend-item');
        animatedElements.forEach(el => {
            el.style.willChange = 'transform, opacity';
        });
    }

    // Network optimizations
    optimizeNetwork() {
        // Enable HTTP/2 push if available
        this.enableHTTP2Push();

        // Optimize WebSocket usage
        this.optimizeWebSocket();
    }

    enableHTTP2Push() {
        // Preload critical resources
        const preloadLinks = [
            '/socket.io/socket.io.js',
            '/assets/icon.png'
        ];

        preloadLinks.forEach(href => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'script';
            link.href = href;
            document.head.appendChild(link);
        });
    }

    optimizeWebSocket() {
        if (window.socket) {
            // Implement WebSocket message batching
            this.implementMessageBatching();
        }
    }

    implementMessageBatching() {
        let messageQueue = [];
        let batchingTimer = null;

        const originalEmit = window.socket.emit;
        window.socket.emit = function(event, data) {
            messageQueue.push({ event, data });
            
            if (batchingTimer) {
                clearTimeout(batchingTimer);
            }
            
            batchingTimer = setTimeout(() => {
                if (messageQueue.length === 1) {
                    originalEmit.call(window.socket, messageQueue[0].event, messageQueue[0].data);
                } else {
                    originalEmit.call(window.socket, 'batch', messageQueue);
                }
                messageQueue = [];
            }, 16); // Batch every 16ms (~60fps)
        };
    }

    // Start all optimizations
    startOptimizations() {
        console.log('Starting performance optimizations...');
        
        this.lazyLoadImages();
        this.optimizeResizes();
        this.optimizeMemory();
        this.optimizeCSS();
        this.optimizeNetwork();
        
        console.log('Performance optimizations started');
    }
}

// Export for use in main app
window.PerformanceMonitor = PerformanceMonitor;
window.PerformanceOptimizer = PerformanceOptimizer;

// Initialize performance monitoring and optimization
document.addEventListener('DOMContentLoaded', () => {
    if (typeof PerformanceMonitor !== 'undefined') {
        window.performanceMonitor = new PerformanceMonitor();
        window.performanceMonitor.startMonitoring();
    }

    if (typeof PerformanceOptimizer !== 'undefined') {
        window.performanceOptimizer = new PerformanceOptimizer();
        window.performanceOptimizer.startOptimizations();
    }

    // Log performance metrics on page unload
    window.addEventListener('beforeunload', () => {
        if (window.performanceMonitor) {
            const metrics = window.performanceMonitor.getMetrics();
            console.group('🔍 Performance Metrics');
            console.log(`Load Time: ${metrics.loadTime.toFixed(2)}ms`);
            console.log(`FPS: ${metrics.fps}`);
            console.log(`Memory Usage: ${metrics.memoryUsage.used}MB / ${metrics.memoryUsage.total}MB`);
            console.log(`Network Latency: ${metrics.networkLatency.toFixed(2)}ms`);
            console.groupEnd();
            
            window.performanceMonitor.stopMonitoring();
        }
    });
});

// Performance tips and best practices
console.log(`
🚀 Performance Tips for Glasscord:
1. Use lazy loading for images and videos
2. Implement virtual scrolling for large message lists
3. Optimize WebRTC connections with proper cleanup
4. Use CSS containment for better rendering performance
5. Batch WebSocket messages to reduce network overhead
6. Monitor memory usage and clean up unused resources
7. Use CSS will-change for smooth animations
8. Implement proper event listener cleanup
`);
