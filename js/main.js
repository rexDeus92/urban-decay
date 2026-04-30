/**
 * ==========================================================================
 * URBAN DECAY - INTERACTIVE JAVASCRIPT
 * Acid Brutalism Festival Website
 * ==========================================================================
 */

// ==================== DOM ELEMENTS ====================
const body = document.body;
const safeModeBtn = document.getElementById('safeModeBtn');
const sprayCanvas = document.getElementById('sprayCanvas');
const sprayCursor = document.getElementById('sprayCursor');
const mapTooltip = document.getElementById('mapTooltip');
const volunteerForm = document.getElementById('volunteerForm');
const artistCards = document.querySelectorAll('.artist-card');

// ==================== STATE MANAGEMENT ====================
let isSafeMode = false;
let isDrawing = false;
let lastX = 0;
let lastY = 0;
let particles = [];
let animationFrameId = null;

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initSafeModeToggle();
    initSprayCursor();
    initArtistHoverEffects();
    initInteractiveMap();
    initVolunteerForm();
    initSmoothScroll();
    initScrollAnimations();
    
    // Only initialize spray canvas on non-touch devices
    if (!isTouchDevice()) {
        initSprayPaintEffect();
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
    }
});

// ==================== SAFE MODE TOGGLE ====================
/**
 * Toggles between "Acid Mode" and "Safe Mode"
 * Safe mode disables all chaotic animations for accessibility
 */
function initSafeModeToggle() {
    safeModeBtn.addEventListener('click', () => {
        isSafeMode = !isSafeMode;
        body.setAttribute('data-safe-mode', isSafeMode);
        
        // Update button text
        const toggleText = safeModeBtn.querySelector('.toggle-text');
        toggleText.textContent = isSafeMode ? 'ACID MODE' : 'BORED MODE';
        
        // Clear spray canvas when entering safe mode
        if (isSafeMode && sprayCanvas) {
            const ctx = sprayCanvas.getContext('2d');
            ctx.clearRect(0, 0, sprayCanvas.width, sprayCanvas.height);
        }
        
        // Log state change
        console.log(`Mode switched: ${isSafeMode ? 'SAFE' : 'ACID'}`);
    });
}

// ==================== SPRAY CAN CURSOR SYSTEM ====================
/**
 * Custom cursor that follows mouse movement
 * Only active on non-touch devices
 */
function initSprayCursor() {
    if (isTouchDevice()) return;
    
    document.addEventListener('mousemove', (e) => {
        if (sprayCursor && !isSafeMode) {
            sprayCursor.style.left = e.clientX + 'px';
            sprayCursor.style.top = e.clientY + 'px';
        }
    });
}

/**
 * Canvas-based spray paint trail effect
 * Creates particle spray when user clicks and drags
 */
function initSprayPaintEffect() {
    if (!sprayCanvas || isTouchDevice()) return;
    
    const ctx = sprayCanvas.getContext('2d');
    
    // Mouse down - start drawing
    document.addEventListener('mousedown', (e) => {
        if (isSafeMode) return;
        isDrawing = true;
        lastX = e.clientX;
        lastY = e.clientY;
    });
    
    // Mouse up - stop drawing
    document.addEventListener('mouseup', () => {
        isDrawing = false;
    });
    
    // Mouse move - create spray particles
    document.addEventListener('mousemove', (e) => {
        if (!isDrawing || isSafeMode) return;
        
        // Create multiple particles for spray effect
        const particleCount = 5;
        for (let i = 0; i < particleCount; i++) {
            createParticle(e.clientX, e.clientY);
        }
    });
    
    // Animation loop
    function animate() {
        if (!isSafeMode) {
            ctx.clearRect(0, 0, sprayCanvas.width, sprayCanvas.height);
            updateAndDrawParticles(ctx);
        }
        animationFrameId = requestAnimationFrame(animate);
    }
    
    animate();
}

/**
 * Creates a single spray paint particle
 * @param {number} x - X coordinate
 * @param {number} y - Y coordinate
 */
function createParticle(x, y) {
    const colors = ['#FF00FF', '#39FF14'];
    const randomAngle = Math.random() * Math.PI * 2;
    const randomVelocity = Math.random() * 3 + 1;
    const randomSize = Math.random() * 4 + 2;
    
    particles.push({
        x: x,
        y: y,
        vx: Math.cos(randomAngle) * randomVelocity,
        vy: Math.sin(randomAngle) * randomVelocity,
        size: randomSize,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        decay: Math.random() * 0.02 + 0.01
    });
}

/**
 * Updates and draws all active particles
 * @param {CanvasRenderingContext2d} ctx - Canvas context
 */
function updateAndDrawParticles(ctx) {
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        
        // Update position
        p.x += p.vx;
        p.y += p.vy;
        
        // Apply gravity
        p.vy += 0.1;
        
        // Reduce life
        p.life -= p.decay;
        
        // Remove dead particles
        if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
        }
        
        // Draw particle
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    }
    
    ctx.globalAlpha = 1;
}

/**
 * Resizes canvas to fill viewport
 */
function resizeCanvas() {
    if (!sprayCanvas) return;
    sprayCanvas.width = window.innerWidth;
    sprayCanvas.height = window.innerHeight;
}

// ==================== CHAOTIC ARTIST HOVER EFFECT ====================
/**
 * Makes artist images follow cursor on hover
 * Creates a chaotic, unpredictable feel
 */
function initArtistHoverEffects() {
    artistCards.forEach(card => {
        const artistName = card.querySelector('.artist-name');
        const artistImage = card.querySelector('.artist-image');
        const originalParent = card.querySelector('.artist-image-wrapper');
        
        if (!artistName || !artistImage) return;
        
        // Mouse enter - show floating image
        artistName.addEventListener('mouseenter', () => {
            if (isSafeMode || isTouchDevice()) return;
            
            card.classList.add('hover-active');
            
            // Store original position
            const rect = artistImage.getBoundingClientRect();
            artistImage.dataset.originalWidth = rect.width;
            artistImage.dataset.originalHeight = rect.height;
        });
        
        // Mouse move - image follows cursor with offset
        artistName.addEventListener('mousemove', (e) => {
            if (isSafeMode || isTouchDevice()) return;
            
            const offsetX = (Math.random() - 0.5) * 40;
            const offsetY = (Math.random() - 0.5) * 40;
            
            artistImage.style.left = (e.clientX + offsetX) + 'px';
            artistImage.style.top = (e.clientY + offsetY) + 'px';
        });
        
        // Mouse leave - return to original position
        artistName.addEventListener('mouseleave', () => {
            card.classList.remove('hover-active');
            
            // Reset styles
            artistImage.style.left = '';
            artistImage.style.top = '';
        });
    });
}

// ==================== INTERACTIVE MAP SYSTEM ====================
/**
 * Handles SVG map zone interactions
 * Shows jagged tooltips on hover
 */
function initInteractiveMap() {
    const mapZones = document.querySelectorAll('.map-zone');
    
    mapZones.forEach(zone => {
        zone.addEventListener('mouseenter', (e) => {
            const info = zone.getAttribute('data-info');
            const zonePath = zone.querySelector('.zone-path');
            
            if (!info || !zonePath) return;
            
            // Get zone position
            const rect = zonePath.getBoundingClientRect();
            const mapContainer = document.querySelector('.map-container');
            const mapRect = mapContainer.getBoundingClientRect();
            
            // Position tooltip near the zone
            mapTooltip.textContent = info;
            mapTooltip.style.left = (rect.left - mapRect.left + rect.width / 2) + 'px';
            mapTooltip.style.top = (rect.top - mapRect.top - 20) + 'px';
            mapTooltip.style.transform = 'translate(-50%, -100%)';
            mapTooltip.classList.add('visible');
        });
        
        zone.addEventListener('mouseleave', () => {
            mapTooltip.classList.remove('visible');
        });
        
        zone.addEventListener('mousemove', (e) => {
            const mapContainer = document.querySelector('.map-container');
            const mapRect = mapContainer.getBoundingClientRect();
            
            // Update tooltip position on move
            mapTooltip.style.left = (e.clientX - mapRect.left) + 'px';
            mapTooltip.style.top = (e.clientY - mapRect.top - 30) + 'px';
        });
    });
}

// ==================== VOLUNTEER FORM HANDLING ====================
/**
 * Handles the anti-corporate volunteer form submission
 * Includes validation and visual feedback
 */
function initVolunteerForm() {
    if (!volunteerForm) return;
    
    volunteerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(volunteerForm);
        const data = Object.fromEntries(formData.entries());
        
        // Validate required fields
        if (!data.name || !data.email || !data.skills || !data.availability) {
            showFormMessage('FILL IN ALL REQUIRED FIELDS', 'error');
            return;
        }
        
        if (!data.terms) {
            showFormMessage('YOU MUST ACCEPT THE CHAOS', 'error');
            return;
        }
        
        // Simulate form submission (replace with actual API call)
        const submitBtn = volunteerForm.querySelector('.submit-btn');
        const originalText = submitBtn.querySelector('.btn-text').textContent;
        submitBtn.querySelector('.btn-text').textContent = 'SENDING...';
        submitBtn.disabled = true;
        
        try {
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Log submission (replace with actual fetch)
            console.log('Volunteer Application:', data);
            
            showFormMessage('APPLICATION SENT TO THE VOID. CHECK YOUR EMAIL.', 'success');
            volunteerForm.reset();
            
        } catch (error) {
            showFormMessage('THE VOID REJECTED YOU. TRY AGAIN.', 'error');
        } finally {
            submitBtn.querySelector('.btn-text').textContent = originalText;
            submitBtn.disabled = false;
        }
    });
    
    // Add focus effects to inputs
    const inputs = volunteerForm.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.classList.remove('focused');
        });
    });
}

/**
 * Displays a message after form submission
 * @param {string} message - Message to display
 * @param {string} type - 'success' or 'error'
 */
function showFormMessage(message, type) {
    // Remove existing message
    const existingMsg = document.querySelector('.form-message');
    if (existingMsg) existingMsg.remove();
    
    const messageEl = document.createElement('div');
    messageEl.className = `form-message ${type}`;
    messageEl.textContent = message;
    messageEl.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: ${type === 'success' ? '#39FF14' : '#FF00FF'};
        color: #000;
        padding: 20px 40px;
        font-family: 'Anton', sans-serif;
        font-size: 18px;
        text-transform: uppercase;
        letter-spacing: 2px;
        border: 4px solid #000;
        z-index: 10000;
        animation: slideDown 0.3s ease-out;
    `;
    
    document.body.appendChild(messageEl);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        messageEl.style.opacity = '0';
        messageEl.style.transition = 'opacity 0.3s';
        setTimeout(() => messageEl.remove(), 300);
    }, 5000);
}

// ==================== SMOOTH SCROLL ====================
/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==================== SCROLL ANIMATIONS ====================
/**
 * Intersection Observer for scroll-triggered animations
 */
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe sections
    document.querySelectorAll('.artist-card, .ticket-column, .form-group').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// ==================== UTILITY FUNCTIONS ====================
/**
 * Detects if device supports touch
 * @returns {boolean}
 */
function isTouchDevice() {
    return (('ontouchstart' in window) ||
            (navigator.maxTouchPoints > 0) ||
            (navigator.msMaxTouchPoints > 0));
}

// ==================== TICKET BUTTON HANDLERS ====================
/**
 * Handles ticket purchase button clicks
 */
document.querySelectorAll('.ticket-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const ticketType = this.getAttribute('data-text');
        console.log(`Ticket selected: ${ticketType}`);
        
        // Create visual feedback
        createClickEffect(this);
        
        // In production, redirect to checkout
        // window.location.href = `/checkout?type=${ticketType}`;
    });
});

/**
 * Creates a click ripple effect on buttons
 * @param {HTMLElement} element - Button element
 */
function createClickEffect(element) {
    const rect = element.getBoundingClientRect();
    const ripple = document.createElement('div');
    
    ripple.style.cssText = `
        position: absolute;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    `;
    
    const size = Math.max(rect.width, rect.height) * 2;
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = '50%';
    ripple.style.top = '50%';
    ripple.style.transform = 'translate(-50%, -50%)';
    
    element.style.position = 'relative';
    element.style.overflow = 'visible';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// ==================== GLITCH EFFECT TRIGGER ====================
/**
 * Randomly triggers glitch effect on CTA buttons
 */
function triggerRandomGlitch() {
    if (isSafeMode) return;
    
    const glitchBtns = document.querySelectorAll('.glitch-btn');
    const randomBtn = glitchBtns[Math.floor(Math.random() * glitchBtns.length)];
    
    if (randomBtn) {
        randomBtn.style.animation = 'none';
        randomBtn.offsetHeight; // Trigger reflow
        randomBtn.style.animation = null;
    }
    
    // Schedule next random glitch
    const nextGlitch = Math.random() * 10000 + 5000;
    setTimeout(triggerRandomGlitch, nextGlitch);
}

// Start random glitch effects
setTimeout(triggerRandomGlitch, 5000);

// ==================== PERFORMANCE OPTIMIZATION ====================
/**
 * Debounce function for resize events
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==================== CONSOLE EASTER EGG ====================
console.log(`
%c
 █████   █████  ████   █████   █████
░░███   ░░███  ░░███  ░░███   ░░███ 
 ░███    ░███   ░███   ░███    ░███ 
 ░███    ░███   ░███   ░███    ░███ 
 ░███    ░███   ░███   ░███    ░███ 
 ░███    ░███   ░███   ░███    ░███ 
 ░░█████████  █████  ░░███████████ 
  ░░░░░░░░░  ░░░░░    ░░░░░░░░░░░  
                                  
%cURBAN DECAY FESTIVAL 2024
AUG 24-26 | LOS ANGELES UNDERGROUND

Interested in volunteering? Fill out the form!
`, 
'font-family: monospace; font-size: 12px; color: #FF00FF;',
'font-family: monospace; font-size: 14px; color: #39FF14; font-weight: bold;'
);
