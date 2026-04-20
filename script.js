// ============ GSAP ANIMATIONS FOR ADVANCED NAVBAR ============

// Configuration
const config = {
    currentAnimation: 'wave',
    isPlaying: false,
    isAnimating: false,
    autoPlayDelay: 0,
    navigationIndices: [0, 1, 2, 3, 4]
};

// ============ INITIALIZATION ============

// Animation au chargement
gsap.set('.phone-frame', { opacity: 0, scale: 0.8, y: 30 });
gsap.to('.phone-frame', {
    opacity: 1,
    scale: 1,
    y: 0,
    duration: 0.8,
    ease: 'back.out'
});

// Navigation items data
const navItems = [
    { label: 'Home', index: 0 },
    { label: 'Blogs', index: 1 },
    { label: 'Services', index: 2 },
    { label: 'Contact', index: 3 },
    { label: 'About', index: 4 }
];

let currentActiveIndex = 4;
let animationTimeline = null;

// Get DOM elements
const navElements = document.querySelectorAll('.nav-item');
const highlightLines = document.querySelectorAll('.highlight-line');
const phoneFrame = document.querySelector('.phone-frame');
const phoneScreen = document.querySelector('.phone-screen');
const particlesContainer = document.querySelector('.particles-container');
const glitchLayer = document.querySelector('.glitch-layer');
const typewriterTitle = document.getElementById('typewriter-title');
const controlButtons = document.querySelectorAll('.control-btn');

// ============ THEME SYSTEM ============

const themes = {
    0: 'theme-home',      // Home
    1: 'theme-blogs',     // Blogs
    2: 'theme-services',  // Services
    3: 'theme-contact',   // Contact
    4: null               // About (default)
};

function switchTheme(index) {
    const themeClass = themes[index];
    
    // Remove all theme classes
    Object.values(themes).forEach(theme => {
        if (theme) phoneScreen.classList.remove(theme);
    });
    
    // Add new theme class
    if (themeClass) {
        phoneScreen.classList.add(themeClass);
    }
    
    // Create theme transition effect - flash
    gsap.to(phoneScreen, {
        duration: 0.15,
        opacity: 0.7,
        onComplete: () => {
            gsap.to(phoneScreen, {
                opacity: 1,
                duration: 0.15
            });
        }
    });
}

// ============ TYPEWRITER EFFECT ============

function initTypewriterEffect() {
    const text = typewriterTitle.textContent;
    typewriterTitle.textContent = '';
    typewriterTitle.classList.add('typewriter-active');

    const chars = text.split('');
    chars.forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.className = 'title-char';
        span.style.animationDelay = `${index * 0.05}s`;
        typewriterTitle.appendChild(span);
    });
}

// ============ PARTICLES SYSTEM ============

function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const duration = Math.random() * 2 + 1;
    const delay = Math.random() * 2;
    
    particle.style.left = x + '%';
    particle.style.top = y + '%';
    
    particlesContainer.appendChild(particle);
    
    gsap.to(particle, {
        y: Math.random() * 100 - 50,
        x: Math.random() * 100 - 50,
        opacity: 0,
        duration: duration,
        delay: delay,
        ease: 'power1.out',
        onComplete: () => {
            particle.remove();
        }
    });
}

function startParticleSystem() {
    setInterval(createParticle, 300);
}

// ============ HEADER BACKGROUND PARTICLES ============

function createHeaderBackgroundParticles() {
    const particlesContainer = document.querySelector('.navbar-bg-particles');
    if (!particlesContainer) return;
    
    // Create 15-20 floating particles
    const particleCount = 15 + Math.floor(Math.random() * 5);
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'navbar-particle';
        
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = 6 + Math.random() * 4;
        const delay = Math.random() * 2;
        
        particle.style.left = x + '%';
        particle.style.top = y + '%';
        
        particlesContainer.appendChild(particle);
        
        // Animate particle floating
        gsap.to(particle, {
            y: Math.random() * 30 - 15,
            x: Math.random() * 30 - 15,
            opacity: [0.2, 0.5, 0.2],
            duration: duration,
            delay: delay,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true
        });
    }
}

function animateHighlightLineMovement(fromIndex, toIndex) {
    const fromItem = navElements[fromIndex];
    const toItem = navElements[toIndex];
    
    const fromLine = highlightLines[fromIndex];
    const toLine = highlightLines[toIndex];
    const navList = document.querySelector('.nav-list');
    
    // Get positions relative to nav-list
    const navListRect = navList.getBoundingClientRect();
    const fromRect = fromItem.getBoundingClientRect();
    const toRect = toItem.getBoundingClientRect();
    
    // Calculate offsets
    const fromOffset = fromRect.left - navListRect.left;
    const toOffset = toRect.left - navListRect.left;
    const distance = toOffset - fromOffset;
    
    // Fade out the old line quickly
    gsap.to(fromLine, {
        opacity: 0,
        scaleX: 0,
        duration: 0.3,
        ease: 'power2.out'
    });
    
    // Animate new line from old position to new position
    gsap.fromTo(toLine, 
        {
            opacity: 0,
            x: -distance  // Start from where the old line was
        },
        {
            opacity: 1,
            x: 0,  // Slide to natural position
            duration: 0.8,
            ease: 'power2.inOut',
            scaleX: 1
        }
    );
}

// ============ FLAME/SPARK TRANSITION EFFECT ============

function createFlameTrail(fromElement, toElement) {
    const fromRect = fromElement.getBoundingClientRect();
    const toRect = toElement.getBoundingClientRect();
    const phoneRect = phoneFrame.getBoundingClientRect();
    
    // Create flame element
    const flame = document.createElement('div');
    flame.className = 'flame-trail';
    
    // Calculate starting position (relative to phone-frame)
    const startX = fromRect.left - phoneRect.left + fromRect.width / 2;
    const startY = fromRect.top - phoneRect.top + fromRect.height / 2;
    
    // Calculate ending position
    const endX = toRect.left - phoneRect.left + toRect.width / 2;
    const endY = toRect.top - phoneRect.top + toRect.height / 2;
    
    flame.style.left = startX + 'px';
    flame.style.top = startY + 'px';
    
    phoneFrame.appendChild(flame);
    
    // Animate flame trail
    gsap.to(flame, {
        left: endX,
        top: endY,
        opacity: 0,
        scale: 0.5,
        duration: 0.8,
        ease: 'power2.inOut',
        onComplete: () => {
            flame.remove();
        }
    });
    
    // Create multiple spark particles along the path
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const spark = document.createElement('div');
            spark.className = 'spark-particle';
            
            spark.style.left = startX + 'px';
            spark.style.top = startY + 'px';
            
            phoneFrame.appendChild(spark);
            
            const randomAngle = Math.random() * Math.PI * 2;
            const randomDistance = 30 + Math.random() * 20;
            
            gsap.to(spark, {
                x: Math.cos(randomAngle) * randomDistance,
                y: Math.sin(randomAngle) * randomDistance,
                opacity: 0,
                scale: 0,
                duration: 0.6,
                ease: 'power2.out',
                onComplete: () => {
                    spark.remove();
                }
            });
        }, i * 50);
    }
}

// ============ RIPPLE EFFECT ============

function createRipple(x, y) {
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    phoneFrame.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// ============ ANIMATION MODES ============

// Animation Mode: Wave (Cycle sequential)
function animateWaveMode(targetIndex, flameDelay = 0) {
    if (config.isAnimating) return;
    config.isAnimating = true;

    const timeline = gsap.timeline({
        onComplete: () => {
            config.isAnimating = false;
        }
    });
    
    // Animate only from Home to the target index
    for (let index = 0; index < navElements.length; index++) {
        const delay = flameDelay + index * 0.1;
        
        // Show line and animate text
        timeline.to(highlightLines[index], {
            opacity: 1,
            scaleX: 1,
            duration: 0.4,
            ease: 'power2.out'
        }, delay);

        timeline.to(navElements[index].querySelector('.nav-link'), {
            color: '#ffffff',
            textShadow: '0 0 10px rgba(59, 130, 246, 0.6)',
            duration: 0.3
        }, delay);

        // Hide line except on target
        timeline.to(highlightLines[index], {
            opacity: index === targetIndex ? 1 : 0,
            scaleX: index === targetIndex ? 1 : 0,
            duration: 0.3,
            ease: 'power2.out',
            delay: index === targetIndex ? 0 : 0.2
        }, index === targetIndex ? delay + 0.4 : delay + 0.4);

        timeline.to(navElements[index].querySelector('.nav-link'), {
            color: index === targetIndex ? '#ffffff' : '#b4bcc4',
            textShadow: index === targetIndex ? '0 0 10px rgba(59, 130, 246, 0.6)' : '0 0 0px rgba(59, 130, 246, 0)',
            duration: 0.2
        }, index === targetIndex ? delay + 0.4 : delay + 0.4);
    }
}

// Animation Mode: Orbital (Rotation style)
function animateOrbitalMode(targetIndex, flameDelay = 0) {
    if (config.isAnimating) return;
    config.isAnimating = true;

    const timeline = gsap.timeline({
        onComplete: () => {
            config.isAnimating = false;
        }
    });
    
    navElements.forEach((item, index) => {
        const delay = flameDelay + index * 0.1;
        
        timeline.to(highlightLines[index], {
            opacity: 1,
            scaleX: 1,
            duration: 0.3,
            ease: 'power2.out'
        }, delay);

        timeline.to(item.querySelector('.nav-link'), {
            color: '#60a5fa',
            scale: 1.1,
            duration: 0.2
        }, delay);

        timeline.to(highlightLines[index], {
            opacity: index === targetIndex ? 1 : 0,
            scaleX: index === targetIndex ? 1 : 0,
            duration: 0.3
        }, delay + 0.4);

        timeline.to(item.querySelector('.nav-link'), {
            color: index === targetIndex ? '#60a5fa' : '#b4bcc4',
            scale: 1,
            duration: 0.2
        }, delay + 0.4);
    });
}

// Animation Mode: Shuffle (Random order)
function animateShuffleMode(targetIndex, flameDelay = 0) {
    if (config.isAnimating) return;
    config.isAnimating = true;

    const timeline = gsap.timeline({
        onComplete: () => {
            config.isAnimating = false;
        }
    });
    
    const shuffled = [...navElements].sort(() => Math.random() - 0.5);
    
    shuffled.forEach((item, position) => {
        const index = Array.from(navElements).indexOf(item);
        const delay = flameDelay + position * 0.15;
        
        timeline.to(highlightLines[index], {
            opacity: 1,
            scaleX: 1,
            duration: 0.35,
            ease: 'back.out'
        }, delay);

        timeline.to(item.querySelector('.nav-link'), {
            color: '#fbbf24',
            duration: 0.2
        }, delay);

        timeline.to(item, {
            scale: 1.08,
            duration: 0.2
        }, delay);

        timeline.to(highlightLines[index], {
            opacity: index === targetIndex ? 1 : 0,
            scaleX: index === targetIndex ? 1 : 0,
            duration: 0.25
        }, delay + 0.35);

        timeline.to(item.querySelector('.nav-link'), {
            color: index === targetIndex ? '#fbbf24' : '#b4bcc4',
            duration: 0.2
        }, delay + 0.35);

        timeline.to(item, {
            scale: 1,
            duration: 0.2
        }, delay + 0.35);
    });
}

// Animation Mode: Cycle (Default)
function animateCycleMode(targetIndex, flameDelay = 0) {
    if (config.isAnimating) return;
    config.isAnimating = true;

    const timeline = gsap.timeline({
        onComplete: () => {
            config.isAnimating = false;
        }
    });
    
    navElements.forEach((item, index) => {
        const delay = flameDelay + index * 0.3;
        
        timeline.to(highlightLines[index], {
            opacity: 1,
            scaleX: 1,
            duration: 0.5,
            ease: 'power2.out'
        }, delay);

        timeline.to(item.querySelector('.nav-link'), {
            color: '#ffffff',
            duration: 0.3
        }, delay);

        timeline.to(highlightLines[index], {
            opacity: index === targetIndex ? 1 : 0,
            scaleX: index === targetIndex ? 1 : 0,
            duration: 0.3,
            ease: 'power2.out'
        }, index === targetIndex ? delay + 0.5 : delay + 0.5);

        timeline.to(item.querySelector('.nav-link'), {
            color: index === targetIndex ? '#ffffff' : '#b4bcc4',
            duration: 0.2
        }, index === targetIndex ? delay + 0.5 : delay + 0.5);
    });
}

// ============ SWITCH ANIMATION MODE ============

function switchAnimationMode(mode) {
    config.currentAnimation = mode;
    
    // Remove active class from all buttons
    controlButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    document.querySelector(`[data-animation="${mode}"]`).classList.add('active');
    
    // Trigger glitch effect during transition
    triggerGlitch();
}

function playAnimationForIndex(index) {
    // Switch theme based on clicked element
    switchTheme(index);
    
    triggerGlitch();
    createParticles(3);
    
    // Synchronize animation with flame arrival (0.8s)
    const flameDelay = 0.8;
    
    switch(config.currentAnimation) {
        case 'cycle':
            animateCycleMode(index, flameDelay);
            break;
        case 'wave':
            animateWaveMode(index, flameDelay);
            break;
        case 'orbital':
            animateOrbitalMode(index, flameDelay);
            break;
        case 'shuffle':
            animateShuffleMode(index, flameDelay);
            break;
    }
}

// ============ INTERACTION HANDLERS ============

// Click events on nav items
navElements.forEach((item, index) => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Create flame trail from previous active to current clicked
        if (currentActiveIndex !== index) {
            createFlameTrail(navElements[currentActiveIndex], item);
            
            // Animate the highlight line movement
            animateHighlightLineMovement(currentActiveIndex, index);
        }
        
        currentActiveIndex = index;
        updateActiveState(index);
        
        // Create ripple
        const rect = item.getBoundingClientRect();
        createRipple(rect.left - phoneFrame.getBoundingClientRect().left, 
                     rect.top - phoneFrame.getBoundingClientRect().top);
        
        // Trigger animation based on selected mode
        playAnimationForIndex(index);
        
        // Add glow effect
        phoneFrame.classList.add('glow-effect');
        setTimeout(() => phoneFrame.classList.remove('glow-effect'), 500);
    });

    // Hover effect
    item.addEventListener('mouseenter', () => {
        gsap.to(item, {
            scale: 1.1,
            duration: 0.2,
            ease: 'power2.out'
        });
    });

    item.addEventListener('mouseleave', () => {
        gsap.to(item, {
            scale: 1,
            duration: 0.2,
            ease: 'power2.out'
        });
    });
});

function updateActiveState(index) {
    navElements.forEach((item, i) => {
        if (i === index) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Control buttons
controlButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-animation');
        switchAnimationMode(mode);
    });
});

// Set Wave as default active mode
document.querySelector('[data-animation="wave"]').classList.add('active');

// Create multiple particles at once
function createParticles(count) {
    for (let i = 0; i < count; i++) {
        setTimeout(() => createParticle(), i * 100);
    }
}

// ============ BACKGROUND ANIMATION ============

function animateBackground() {
    phoneScreen.classList.add('bg-animated');
}

// ============ CODE ANIMATION ============

const codeBlocks = document.querySelectorAll('.code-window');
gsap.from(codeBlocks, {
    duration: 0.6,
    opacity: 0,
    y: 20,
    stagger: 0.1,
    ease: 'power2.out'
});

// Code content fade in
gsap.to('.code-content', {
    duration: 1.2,
    opacity: 1,
    delay: 0.5
});

// Pulsing shadow effect
gsap.to('.phone-frame', {
    boxShadow: [
        '0 20px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(59, 130, 246, 0.2)',
        '0 20px 60px rgba(0, 0, 0, 0.8), 0 0 80px rgba(59, 130, 246, 0.4)',
        '0 20px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(59, 130, 246, 0.2)'
    ],
    duration: 3,
    repeat: -1,
    ease: 'sine.inOut'
});

// Loading dots animation
const dots = document.querySelectorAll('.dot');
gsap.to(dots, {
    opacity: [0.3, 1, 0.3],
    scale: [1, 1.3, 1],
    duration: 1.5,
    repeat: -1,
    stagger: 0.15,
    ease: 'power1.inOut'
});

// Code tags sparkle
document.querySelectorAll('.code-tag').forEach((tag, index) => {
    gsap.to(tag, {
        opacity: [1, 0.6, 1],
        duration: 3,
        repeat: -1,
        delay: Math.random() * 2,
        ease: 'sine.inOut'
    });
});

// ============ STARTUP ============

window.addEventListener('DOMContentLoaded', () => {
    // Init typewriter
    initTypewriterEffect();
    
    // Create header background particles
    createHeaderBackgroundParticles();
    
    // Start particle system
    startParticleSystem();
    
    // Animate background
    animateBackground();
    
    // Set initial state to "About" without animation
    currentActiveIndex = 4;
    updateActiveState(4);
    gsap.set(highlightLines[4], {
        opacity: 1,
        scaleX: 1
    });
    gsap.set(navElements[4].querySelector('.nav-link'), {
        color: '#ffffff',
        textShadow: '0 0 10px rgba(59, 130, 246, 0.6)'
    });
});

// Animation hover/leave no longer needed - animations are click-triggered only

