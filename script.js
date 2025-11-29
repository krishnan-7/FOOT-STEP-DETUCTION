// Particle.js Configuration
particlesJS('particles-js', {
    particles: {
        number: {
            value: 80,
            density: {
                enable: true,
                value_area: 800
            }
        },
        color: {
            value: '#6366f1'
        },
        shape: {
            type: 'circle'
        },
        opacity: {
            value: 0.5,
            random: false,
            anim: {
                enable: false
            }
        },
        size: {
            value: 3,
            random: true,
            anim: {
                enable: false
            }
        },
        line_linked: {
            enable: true,
            distance: 150,
            color: '#6366f1',
            opacity: 0.4,
            width: 1
        },
        move: {
            enable: true,
            speed: 2,
            direction: 'none',
            random: false,
            straight: false,
            out_mode: 'out',
            bounce: false
        }
    },
    interactivity: {
        detect_on: 'canvas',
        events: {
            onhover: {
                enable: true,
                mode: 'repulse'
            },
            onclick: {
                enable: true,
                mode: 'push'
            },
            resize: true
        },
        modes: {
            repulse: {
                distance: 100,
                duration: 0.4
            },
            push: {
                particles_nb: 4
            }
        }
    },
    retina_detect: true
});

// Hero Canvas Animation
const canvas = document.getElementById('hero-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width || this.x < 0) {
                this.speedX = -this.speedX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.speedY = -this.speedY;
            }
        }

        draw() {
            ctx.fillStyle = 'rgba(99, 102, 241, 0.5)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function init() {
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        requestAnimationFrame(animate);
    }

    init();
    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Counter Animation
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.ceil(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
}

// Intersection Observer for counters
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(counter => {
    counterObserver.observe(counter);
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(2, 6, 23, 0.95)';
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.background = 'rgba(2, 6, 23, 0.8)';
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe all cards and sections
const animatedElements = document.querySelectorAll('.about-card, .system-card, .weakness-item, .benefit-card, .component-card, .info-card');
animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.6s ease-out ${index * 0.1}s, transform 0.6s ease-out ${index * 0.1}s`;
    observer.observe(el);
});

// Contact Form Handler
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('.btn');
        const originalText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            submitBtn.innerHTML = '<span>Sent!</span><i class="fas fa-check"></i>';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
            
            setTimeout(() => {
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
            }, 2000);
        }, 1500);
    });
}

// Scroll indicator visibility
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            scrollIndicator.style.opacity = '0';
        } else {
            scrollIndicator.style.opacity = '1';
        }
    });
}

// Add active state to navigation links based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
});

// Counter animation for statistics (if you want to add stats)
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Parallax effect for hero section
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const heroContent = document.querySelector('.hero-content');
            if (heroContent && scrolled < window.innerHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                heroContent.style.opacity = 1 - scrolled / 800;
            }
            ticking = false;
        });
        ticking = true;
    }
});

// Smooth reveal for sections
const revealSections = document.querySelectorAll('section');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, { threshold: 0.1 });

revealSections.forEach(section => {
    revealObserver.observe(section);
});

// Add cursor glow effect
document.addEventListener('mousemove', (e) => {
    const glow = document.createElement('div');
    glow.style.position = 'fixed';
    glow.style.width = '300px';
    glow.style.height = '300px';
    glow.style.borderRadius = '50%';
    glow.style.background = 'radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%)';
    glow.style.pointerEvents = 'none';
    glow.style.left = e.clientX - 150 + 'px';
    glow.style.top = e.clientY - 150 + 'px';
    glow.style.zIndex = '-1';
    glow.style.transition = 'opacity 0.3s';
    
    document.body.appendChild(glow);
    
    setTimeout(() => {
        glow.style.opacity = '0';
        setTimeout(() => glow.remove(), 300);
    }, 100);
});

// Add hover effect to cards
const cards = document.querySelectorAll('.about-card, .component-card, .benefit-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger hero animations
    const heroElements = document.querySelectorAll('.hero-badge, .hero-title, .hero-subtitle, .hero-description, .hero-stats, .hero-buttons');
    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.animation = `fadeInUp 0.8s ease-out forwards`;
        }, index * 100);
    });
});

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Typing effect for gradient text (optional enhancement)
const gradientText = document.querySelector('.gradient-text');
if (gradientText) {
    const text = gradientText.textContent;
    gradientText.textContent = '';
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            gradientText.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    
    setTimeout(typeWriter, 500);
}

// Component Modal Functionality
const componentData = {
    piezo: {
        title: 'Piezoelectric Sensors',
        image: 'images/piezo-sensor.jpg',
        description: 'Piezoelectric sensors are transducers that convert mechanical stress or pressure into electrical charge. Made from piezoelectric materials like quartz crystals or ceramic discs, they generate voltage when subjected to physical deformation. These sensors are highly sensitive, durable, and require no external power source.',
        working: 'When pressure is applied (such as a footstep), the piezoelectric material undergoes mechanical deformation. This deformation causes a displacement of charge within the crystal structure, generating a voltage proportional to the applied force. The sensor outputs an analog signal that varies with the intensity and frequency of the pressure.',
        role: 'Acts as the primary detection mechanism in the security system. Placed strategically at entry points or perimeter areas, these sensors detect the unique pressure patterns of human footsteps, distinguishing them from environmental vibrations or animal movement.',
        workflow: [
            'Sensor is installed beneath flooring or walkway surface',
            'Footstep creates mechanical pressure on sensor surface',
            'Piezoelectric material generates electrical voltage (typically millivolts)',
            'Signal is transmitted to Arduino analog input pin',
            'Multiple sensors can be arranged in array for wider coverage'
        ]
    },
    arduino: {
        title: 'Arduino Uno/Nano',
        image: 'images/arduino.jpg',
        description: 'Arduino is an open-source microcontroller platform based on ATmega328P chip. It features digital I/O pins, analog inputs, PWM outputs, and built-in communication protocols. Arduino provides an easy-to-use programming environment and extensive library support for rapid prototyping.',
        working: 'The Arduino continuously reads analog signals from the piezoelectric sensors through its ADC (Analog-to-Digital Converter). It processes these signals using programmed algorithms to filter noise, detect patterns, and make decisions. Based on threshold values and timing analysis, it determines valid footstep detection and triggers appropriate responses.',
        role: 'Serves as the central processing unit of the entire security system. It coordinates all components, processes sensor data, implements detection algorithms, controls the buzzer, and communicates with the GSM module to send alerts.',
        workflow: [
            'Continuously monitors piezoelectric sensor inputs via analog pins',
            'Applies digital filtering to remove electrical noise',
            'Compares signal amplitude against preset threshold',
            'Validates footstep pattern using timing algorithms',
            'Triggers buzzer activation via digital output pin',
            'Sends commands to GSM module via serial communication',
            'Manages system timing and prevents false triggers'
        ]
    },
    gsm: {
        title: 'GSM Module (SIM800L)',
        image: 'images/gsm-module.jpg',
        description: 'The SIM800L is a compact GSM/GPRS module that enables wireless communication over cellular networks. It supports quad-band frequencies, SMS messaging, voice calls, and GPRS data transmission. The module requires a SIM card and operates on standard cellular networks without internet dependency.',
        working: 'The GSM module communicates with Arduino through UART serial communication using AT commands. When triggered by Arduino, it connects to the cellular network, composes an SMS message with relevant information, and transmits it to predefined phone numbers. It operates independently of internet connectivity, using only cellular network coverage.',
        role: 'Provides remote notification capability to the security system. When an intrusion is detected, it sends instant SMS alerts to security personnel or property owners, enabling rapid response even when they are off-site. Critical for remote or off-grid installations.',
        workflow: [
            'Module stays connected to cellular network in standby mode',
            'Receives trigger signal from Arduino via serial (TX/RX)',
            'Arduino sends AT commands to initiate SMS',
            'Module formats message with timestamp and location',
            'Transmits SMS to stored contact numbers',
            'Sends confirmation back to Arduino',
            'Returns to standby mode for next alert'
        ]
    },
    buzzer: {
        title: 'Buzzer Alarm',
        image: 'images/buzzer.jpg',
        description: 'An active buzzer is an electronic audio signaling device that produces sound when powered. It contains an internal oscillator circuit that generates sound frequency without external driving circuitry. Buzzers provide immediate local audible alerts and are available in various decibel ratings.',
        working: 'When the Arduino detects a valid footstep, it sends a HIGH signal (typically 5V) to the buzzer through a digital output pin. The buzzer\'s internal oscillator activates, producing a continuous or pulsed sound pattern. The Arduino can control the duration, pattern, and intensity of the alarm through PWM or timed digital outputs.',
        role: 'Provides immediate on-site deterrence and warning. The loud audible alarm serves dual purposes: alerting anyone nearby of an intrusion and potentially scaring off intruders before they can proceed further. Acts as the first line of active response.',
        workflow: [
            'Remains in OFF state during normal operation',
            'Arduino detects valid footstep trigger',
            'Digital pin set to HIGH activating buzzer',
            'Buzzer sounds at programmed pattern (continuous/pulsed)',
            'Continues for preset duration (e.g., 10-30 seconds)',
            'Arduino sets pin to LOW to stop alarm',
            'System resets to monitoring mode'
        ]
    },
    protection: {
        title: 'Protection Circuitry',
        image: 'images/protection-circuit.jpg',
        description: 'Protection circuitry includes resistors and zener diodes that safeguard sensitive electronic components from voltage spikes, reverse polarity, and overcurrent conditions. Resistors limit current flow, while zener diodes clamp voltage to safe levels. These passive components are essential for system reliability and longevity.',
        working: 'Resistors (1kΩ, 10kΩ, 100kΩ) are placed in series with inputs to limit current and create voltage dividers. Zener diodes are connected in parallel across sensitive components, conducting reverse current when voltage exceeds their breakdown voltage, thus clamping the voltage to safe levels. This protects Arduino inputs from sensor voltage spikes.',
        role: 'Ensures system safety and reliability by protecting Arduino and other components from electrical damage. Prevents sensor voltage spikes from damaging Arduino inputs, protects against reverse polarity, and ensures stable operation in varying electrical conditions.',
        workflow: [
            'Resistor network conditions sensor signals to Arduino-safe levels',
            'Zener diode monitors voltage across protected components',
            'If voltage spike occurs, zener conducts to ground',
            'Excess voltage is safely dissipated as heat',
            'Arduino receives clean, regulated signal',
            'Components remain protected during power fluctuations',
            'System maintains operational integrity'
        ]
    },
    power: {
        title: 'Dual Power Supply',
        image: 'images/power-supply.jpg',
        description: 'A dual power supply system combines primary AC power with backup battery power. It includes voltage regulators (7805 for 5V), rechargeable batteries (Li-ion or sealed lead-acid), charging circuits, and automatic switchover mechanisms. This ensures uninterrupted operation even during power outages.',
        working: 'The primary power source (AC adapter or solar panel) powers the system and charges the backup battery simultaneously through a charging circuit. A power management circuit monitors primary power status. If primary power fails, the system automatically switches to battery backup without interruption. Voltage regulators ensure stable output regardless of source.',
        role: 'Provides continuous, reliable power to all system components. Critical for remote or off-grid installations where power availability is uncertain. Ensures the security system remains operational 24/7, even during power outages, maintaining protection at all times.',
        workflow: [
            'Primary power source (AC/Solar) supplies system',
            'Charging circuit maintains backup battery',
            'Voltage regulators provide stable 5V to components',
            'Power management monitors primary source',
            'If primary fails, automatic switchover to battery',
            'Battery powers system until primary restores',
            'Low battery warning can trigger alert',
            'System resumes charging when primary returns'
        ]
    }
};

const modal = document.getElementById('componentModal');
const modalClose = document.querySelector('.modal-close');
const componentCards = document.querySelectorAll('.component-card');

componentCards.forEach(card => {
    card.addEventListener('click', function() {
        const componentType = this.getAttribute('data-component');
        const data = componentData[componentType];
        
        if (data) {
            document.getElementById('modalTitle').textContent = data.title;
            document.getElementById('modalImage').src = data.image;
            document.getElementById('modalImage').alt = data.title;
            document.getElementById('modalDescription').textContent = data.description;
            document.getElementById('modalWorking').textContent = data.working;
            document.getElementById('modalRole').textContent = data.role;
            
            const workflowList = document.getElementById('modalWorkflow');
            workflowList.innerHTML = '';
            data.workflow.forEach(step => {
                const li = document.createElement('li');
                li.textContent = step;
                workflowList.appendChild(li);
            });
            
            modal.style.display = 'block';
        }
    });
});

modalClose.addEventListener('click', function() {
    modal.style.display = 'none';
});

window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
    }
});

// Circuit Diagram Simulation
let isSimulating = false;
let autoSimulationInterval;

document.addEventListener('DOMContentLoaded', () => {
    const triggerBtn = document.getElementById('triggerSensor');
    const statusText = document.getElementById('systemStatus');
    const statusDot = document.querySelector('.status-dot');
    
    // Start automatic simulation on page load
    setTimeout(() => {
        startAutoSimulation();
    }, 2000);
    
    if (triggerBtn) {
        triggerBtn.addEventListener('click', () => {
            if (isSimulating) return;
            
            // Stop auto simulation when manually triggered
            if (autoSimulationInterval) {
                clearInterval(autoSimulationInterval);
            }
            
            isSimulating = true;
            triggerBtn.disabled = true;
            triggerBtn.style.opacity = '0.6';
            triggerBtn.style.cursor = 'not-allowed';
            
            // Start simulation
            simulateFootstepDetection();
            
            // Re-enable button and restart auto simulation
            setTimeout(() => {
                isSimulating = false;
                triggerBtn.disabled = false;
                triggerBtn.style.opacity = '1';
                triggerBtn.style.cursor = 'pointer';
                statusText.textContent = 'System Ready - Waiting for footstep...';
                statusDot.classList.remove('alert');
                
                // Restart auto simulation
                setTimeout(() => {
                    startAutoSimulation();
                }, 3000);
            }, 8000);
        });
    }
});

function startAutoSimulation() {
    // Run simulation immediately
    if (!isSimulating) {
        simulateFootstepDetection();
    }
    
    // Then repeat every 12 seconds
    autoSimulationInterval = setInterval(() => {
        if (!isSimulating) {
            simulateFootstepDetection();
        }
    }, 12000);
}

function simulateFootstepDetection() {
    isSimulating = true;
    const statusText = document.getElementById('systemStatus');
    const statusDot = document.querySelector('.status-dot');
    const triggerBtn = document.getElementById('triggerSensor');
    
    if (triggerBtn) {
        triggerBtn.disabled = true;
        triggerBtn.style.opacity = '0.6';
    }
    
    // Step 1: Footstep detected
    statusText.textContent = '⚠ Footstep Detected on Sensor!';
    statusDot.classList.add('alert');
    
    // Activate piezo sensors
    const piezo1 = document.getElementById('piezo1');
    const piezo2 = document.getElementById('piezo2');
    if (piezo1) piezo1.style.filter = 'brightness(1.5) drop-shadow(0 0 10px #ff6600)';
    if (piezo2) piezo2.style.filter = 'brightness(1.5) drop-shadow(0 0 10px #ff6600)';
    
    // Show signal pulses
    const pulse1 = document.getElementById('pulse1');
    const pulse2 = document.getElementById('pulse2');
    if (pulse1) pulse1.setAttribute('opacity', '1');
    if (pulse2) pulse2.setAttribute('opacity', '1');
    
    // Step 2: Signal processing
    setTimeout(() => {
        statusText.textContent = '🧠 Arduino Processing Signal...';
        const arduino = document.getElementById('arduino');
        if (arduino) arduino.style.filter = 'brightness(1.4) drop-shadow(0 0 15px #0066cc)';
        
        if (pulse1) pulse1.beginElement();
        if (pulse2) pulse2.beginElement();
    }, 500);
    
    // Step 3: Sending alerts
    setTimeout(() => {
        statusText.textContent = '📡 Sending Alerts to GSM & Buzzer...';
        
        const pulse3 = document.getElementById('pulse3');
        const pulse4 = document.getElementById('pulse4');
        if (pulse3) {
            pulse3.setAttribute('opacity', '1');
            pulse3.beginElement();
        }
        if (pulse4) {
            pulse4.setAttribute('opacity', '1');
            pulse4.beginElement();
        }
        
        // Reset piezo sensors
        if (piezo1) piezo1.style.filter = '';
        if (piezo2) piezo2.style.filter = '';
    }, 2500);
    
    // Step 4: GSM sending SMS
    setTimeout(() => {
        statusText.textContent = '📱 GSM Module Sending SMS...';
        const gsm = document.getElementById('gsm');
        if (gsm) gsm.style.filter = 'brightness(1.5) drop-shadow(0 0 15px #00cc66)';
        
        // Show wireless connection
        const wirelessConnection = document.getElementById('wirelessConnection');
        const wirelessLabel = document.getElementById('wirelessLabel');
        if (wirelessConnection) wirelessConnection.setAttribute('opacity', '1');
        if (wirelessLabel) wirelessLabel.setAttribute('opacity', '1');
    }, 3000);
    
    // Step 5: Buzzer activated
    setTimeout(() => {
        const buzzer = document.getElementById('buzzer');
        if (buzzer) {
            buzzer.style.filter = 'brightness(1.6) drop-shadow(0 0 15px #ffcc00)';
            
            // Buzzer vibration effect
            let vibCount = 0;
            const vibInterval = setInterval(() => {
                buzzer.style.transform = vibCount % 2 === 0 ? 'scale(1.1)' : 'scale(1)';
                vibCount++;
                if (vibCount > 8) {
                    clearInterval(vibInterval);
                    buzzer.style.transform = 'scale(1)';
                    buzzer.style.filter = '';
                }
            }, 150);
        }
    }, 3200);
    
    // Step 6: Mobile receives SMS
    setTimeout(() => {
        statusText.textContent = '✅ SMS Received on Mobile!';
        
        const mobile = document.getElementById('mobile');
        if (mobile) mobile.style.filter = 'brightness(1.3) drop-shadow(0 0 20px #10b981)';
        
        const smsMessage = document.getElementById('smsMessage');
        const signalWaves = document.getElementById('signalWaves');
        
        if (smsMessage) {
            smsMessage.setAttribute('opacity', '0');
            let fadeIn = 0;
            const fadeInterval = setInterval(() => {
                fadeIn += 0.1;
                smsMessage.setAttribute('opacity', Math.min(fadeIn, 1));
                if (fadeIn >= 1) clearInterval(fadeInterval);
            }, 50);
        }
        
        if (signalWaves) {
            signalWaves.setAttribute('opacity', '1');
        }
    }, 4000);
    
    // Step 7: Complete
    setTimeout(() => {
        statusText.textContent = '🎯 Alert System Activated Successfully!';
        const arduino = document.getElementById('arduino');
        const gsm = document.getElementById('gsm');
        
        if (arduino) arduino.style.filter = '';
        if (gsm) gsm.style.filter = '';
    }, 5500);
    
    // Step 8: Reset
    setTimeout(() => {
        const mobile = document.getElementById('mobile');
        const wirelessConnection = document.getElementById('wirelessConnection');
        const wirelessLabel = document.getElementById('wirelessLabel');
        const smsMessage = document.getElementById('smsMessage');
        const signalWaves = document.getElementById('signalWaves');
        const pulse1 = document.getElementById('pulse1');
        const pulse2 = document.getElementById('pulse2');
        const pulse3 = document.getElementById('pulse3');
        const pulse4 = document.getElementById('pulse4');
        const triggerBtn = document.getElementById('triggerSensor');
        
        if (mobile) mobile.style.filter = '';
        if (wirelessConnection) wirelessConnection.setAttribute('opacity', '0');
        if (wirelessLabel) wirelessLabel.setAttribute('opacity', '0');
        if (smsMessage) smsMessage.setAttribute('opacity', '0');
        if (signalWaves) signalWaves.setAttribute('opacity', '0');
        if (pulse1) pulse1.setAttribute('opacity', '0');
        if (pulse2) pulse2.setAttribute('opacity', '0');
        if (pulse3) pulse3.setAttribute('opacity', '0');
        if (pulse4) pulse4.setAttribute('opacity', '0');
        
        statusText.textContent = 'System Ready - Waiting for footstep...';
        statusDot.classList.remove('alert');
        
        if (triggerBtn) {
            triggerBtn.disabled = false;
            triggerBtn.style.opacity = '1';
        }
        
        isSimulating = false;
    }, 7500);
}

// 3D Model with Three.js - Interactive Simulation
let scene, camera, renderer, controls;
let components = [];
let autoRotate = false;
let showLabels = true;
let simulationRunning = false;
let person, arduino, piezoSensors = [], gsm, buzzer, alertLight, smsIcon;
let detectionZone, powerStation;

function init3DModel() {
    const container = document.getElementById('scene-container');
    if (!container) return;

    // Scene setup
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020617);
    scene.fog = new THREE.Fog(0x020617, 20, 50);

    // Camera setup
    camera = new THREE.PerspectiveCamera(
        60,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    camera.position.set(15, 12, 20);
    camera.lookAt(0, 0, 0);

    // Renderer setup
    renderer = new THREE.WebGLRenderer({ 
        canvas: document.getElementById('three-canvas'),
        antialias: true 
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(20, 30, 20);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    // Create Power Station Environment
    createPowerStation();
    
    // Create ground with detection zone
    const groundGeometry = new THREE.PlaneGeometry(60, 60);
    const groundMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x1a1a2e,
        roughness: 0.9
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.5;
    ground.receiveShadow = true;
    scene.add(ground);

    // Detection zone (pathway)
    const pathGeometry = new THREE.PlaneGeometry(3, 20);
    const pathMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x2a2a3e,
        roughness: 0.8
    });
    detectionZone = new THREE.Mesh(pathGeometry, pathMaterial);
    detectionZone.rotation.x = -Math.PI / 2;
    detectionZone.position.set(-8, -0.48, 0);
    detectionZone.receiveShadow = true;
    scene.add(detectionZone);

    // Arduino control box (center-right)
    const arduinoBoxGeometry = new THREE.BoxGeometry(2.5, 1.5, 2);
    const arduinoBoxMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x0066cc,
        metalness: 0.5,
        roughness: 0.4
    });
    arduino = new THREE.Mesh(arduinoBoxGeometry, arduinoBoxMaterial);
    arduino.position.set(2, 0.75, 0);
    arduino.castShadow = true;
    scene.add(arduino);

    // LED indicator on Arduino
    const ledGeometry = new THREE.SphereGeometry(0.15, 16, 16);
    const ledMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xff0000,
        emissive: 0xff0000,
        emissiveIntensity: 0
    });
    alertLight = new THREE.Mesh(ledGeometry, ledMaterial);
    alertLight.position.set(2, 1.6, 0.8);
    scene.add(alertLight);

    // Piezo sensors on ground (in detection zone)
    const piezoGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.15, 32);
    const piezoMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x888888,
        metalness: 0.8,
        roughness: 0.2
    });
    
    const sensor1 = new THREE.Mesh(piezoGeometry, piezoMaterial);
    sensor1.position.set(-8, -0.4, -3);
    sensor1.castShadow = true;
    scene.add(sensor1);
    piezoSensors.push(sensor1);

    const sensor2 = new THREE.Mesh(piezoGeometry, piezoMaterial);
    sensor2.position.set(-8, -0.4, 3);
    sensor2.castShadow = true;
    scene.add(sensor2);
    piezoSensors.push(sensor2);

    // GSM Module
    const gsmGeometry = new THREE.BoxGeometry(1.5, 1, 1.2);
    const gsmMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x00aa44,
        metalness: 0.4,
        roughness: 0.6
    });
    gsm = new THREE.Mesh(gsmGeometry, gsmMaterial);
    gsm.position.set(5, 0.5, -2);
    gsm.castShadow = true;
    scene.add(gsm);

    // Antenna on GSM
    const antennaGeometry = new THREE.CylinderGeometry(0.05, 0.05, 1.5, 8);
    const antennaMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
    const antenna = new THREE.Mesh(antennaGeometry, antennaMaterial);
    antenna.position.set(5, 1.75, -2);
    scene.add(antenna);

    // Buzzer
    const buzzerGeometry = new THREE.CylinderGeometry(0.5, 0.5, 0.4, 32);
    const buzzerMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xffcc00,
        metalness: 0.6,
        roughness: 0.4
    });
    buzzer = new THREE.Mesh(buzzerGeometry, buzzerMaterial);
    buzzer.position.set(5, 0.7, 2);
    buzzer.castShadow = true;
    scene.add(buzzer);

    // Connection wires
    createWires();

    // Create animated person
    createPerson();

    // SMS notification icon (initially hidden)
    createSMSIcon();

    // Mouse controls
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    container.addEventListener('mousedown', (e) => {
        isDragging = true;
    });

    container.addEventListener('mousemove', (e) => {
        if (isDragging && !simulationRunning) {
            const deltaX = e.offsetX - previousMousePosition.x;
            const deltaY = e.offsetY - previousMousePosition.y;
            
            scene.rotation.y += deltaX * 0.005;
            camera.position.y += deltaY * -0.05;
            camera.position.y = Math.max(5, Math.min(20, camera.position.y));
        }
        previousMousePosition = { x: e.offsetX, y: e.offsetY };
    });

    container.addEventListener('mouseup', () => {
        isDragging = false;
    });

    // Zoom with scroll
    container.addEventListener('wheel', (e) => {
        e.preventDefault();
        const factor = e.deltaY > 0 ? 1.1 : 0.9;
        camera.position.multiplyScalar(factor);
    });

    // Start animation loop
    animate();

    // Auto-start simulation
    setTimeout(() => startSimulation(), 1000);

    // Handle window resize
    window.addEventListener('resize', () => {
        if (container) {
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        }
    });
}

function createPowerStation() {
    // Main power station building
    const buildingGeometry = new THREE.BoxGeometry(8, 6, 10);
    const buildingMaterial = new THREE.MeshStandardMaterial({ 
        color: 0x2d3748,
        roughness: 0.7
    });
    const building = new THREE.Mesh(buildingGeometry, buildingMaterial);
    building.position.set(8, 3, -8);
    building.castShadow = true;
    scene.add(building);

    // Roof
    const roofGeometry = new THREE.ConeGeometry(6, 2, 4);
    const roofMaterial = new THREE.MeshStandardMaterial({ color: 0x1a202c });
    const roof = new THREE.Mesh(roofGeometry, roofMaterial);
    roof.position.set(8, 7, -8);
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    scene.add(roof);

    // Warning sign
    const signGeometry = new THREE.BoxGeometry(2, 1.5, 0.1);
    const signMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xffaa00,
        emissive: 0xff6600,
        emissiveIntensity: 0.3
    });
    const sign = new THREE.Mesh(signGeometry, signMaterial);
    sign.position.set(-3, 2, -8);
    scene.add(sign);

    // Fence
    for (let i = -15; i < 15; i += 2) {
        const fenceGeometry = new THREE.BoxGeometry(0.1, 3, 0.1);
        const fenceMaterial = new THREE.MeshStandardMaterial({ color: 0x555555 });
        const fence = new THREE.Mesh(fenceGeometry, fenceMaterial);
        fence.position.set(i, 1.5, -15);
        fence.castShadow = true;
        scene.add(fence);
    }
}

function createPerson() {
    const personGroup = new THREE.Group();
    
    // Body
    const bodyGeometry = new THREE.CylinderGeometry(0.4, 0.5, 1.5, 8);
    const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0x3b82f6 });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 1.5;
    body.castShadow = true;
    personGroup.add(body);
    
    // Head
    const headGeometry = new THREE.SphereGeometry(0.35, 16, 16);
    const headMaterial = new THREE.MeshStandardMaterial({ color: 0xffdbac });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.y = 2.6;
    head.castShadow = true;
    personGroup.add(head);
    
    // Legs
    const legGeometry = new THREE.CylinderGeometry(0.15, 0.15, 1, 8);
    const legMaterial = new THREE.MeshStandardMaterial({ color: 0x1e293b });
    
    const leftLeg = new THREE.Mesh(legGeometry, legMaterial);
    leftLeg.position.set(-0.25, 0.5, 0);
    leftLeg.castShadow = true;
    personGroup.add(leftLeg);
    
    const rightLeg = new THREE.Mesh(legGeometry, legMaterial);
    rightLeg.position.set(0.25, 0.5, 0);
    rightLeg.castShadow = true;
    personGroup.add(rightLeg);
    
    personGroup.position.set(-8, 0, -12);
    person = personGroup;
    scene.add(personGroup);
}

function createWires() {
    const wireMaterial = new THREE.LineBasicMaterial({ color: 0x6366f1, linewidth: 2 });
    
    // Wire from sensor1 to arduino
    const wire1Points = [
        new THREE.Vector3(-8, -0.3, -3),
        new THREE.Vector3(-3, 0, -1.5),
        new THREE.Vector3(2, 0.5, 0)
    ];
    const wire1Geometry = new THREE.BufferGeometry().setFromPoints(wire1Points);
    const wire1 = new THREE.Line(wire1Geometry, wireMaterial);
    scene.add(wire1);

    // Wire from arduino to GSM
    const wire2Points = [
        new THREE.Vector3(2, 0.5, 0),
        new THREE.Vector3(3.5, 0.5, -1),
        new THREE.Vector3(5, 0.5, -2)
    ];
    const wire2Geometry = new THREE.BufferGeometry().setFromPoints(wire2Points);
    const wire2 = new THREE.Line(wire2Geometry, wireMaterial);
    scene.add(wire2);
}

function createSMSIcon() {
    const smsGeometry = new THREE.PlaneGeometry(1.5, 1);
    const smsCanvas = document.createElement('canvas');
    smsCanvas.width = 256;
    smsCanvas.height = 128;
    const ctx = smsCanvas.getContext('2d');
    
    ctx.fillStyle = '#10b981';
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 40px Arial';
    ctx.fillText('SMS SENT!', 20, 70);
    
    const smsTexture = new THREE.CanvasTexture(smsCanvas);
    const smsMaterial = new THREE.MeshBasicMaterial({ 
        map: smsTexture, 
        transparent: true,
        opacity: 0
    });
    
    smsIcon = new THREE.Mesh(smsGeometry, smsMaterial);
    smsIcon.position.set(5, 3, -2);
    scene.add(smsIcon);
}

let walkProgress = 0;
let detectionTriggered = false;

function startSimulation() {
    simulationRunning = true;
    walkProgress = 0;
    detectionTriggered = false;
    person.position.set(-8, 0, -12);
    alertLight.material.emissiveIntensity = 0;
    smsIcon.material.opacity = 0;
    
    piezoSensors.forEach(sensor => {
        sensor.material.color.setHex(0x888888);
        sensor.material.emissive.setHex(0x000000);
    });
}

function animate() {
    requestAnimationFrame(animate);

    if (autoRotate && !simulationRunning) {
        scene.rotation.y += 0.003;
    }

    // Simulation logic
    if (simulationRunning) {
        walkProgress += 0.008;
        
        // Move person forward
        person.position.z = -12 + (walkProgress * 25);
        
        // Walking animation
        const walkCycle = Math.sin(walkProgress * 20);
        person.children[2].rotation.x = walkCycle * 0.5; // left leg
        person.children[3].rotation.x = -walkCycle * 0.5; // right leg
        
        // Check if person stepped on sensor
        if (walkProgress > 0.35 && walkProgress < 0.4 && !detectionTriggered) {
            detectionTriggered = true;
            triggerAlert();
        }
        
        // Reset simulation
        if (walkProgress > 1.2) {
            setTimeout(() => startSimulation(), 3000);
        }
    }

    renderer.render(scene, camera);
}

function triggerAlert() {
    // Activate piezo sensors
    piezoSensors.forEach((sensor, index) => {
        setTimeout(() => {
            sensor.material.color.setHex(0xff6600);
            sensor.material.emissive = new THREE.Color(0xff6600);
            sensor.material.emissiveIntensity = 0.8;
            
            // Pulse effect
            let pulseCount = 0;
            const pulseInterval = setInterval(() => {
                sensor.scale.y = 1 + Math.sin(pulseCount * 0.5) * 0.3;
                pulseCount++;
                if (pulseCount > 20) {
                    clearInterval(pulseInterval);
                    sensor.scale.y = 1;
                }
            }, 50);
        }, index * 100);
    });
    
    // Activate Arduino LED
    setTimeout(() => {
        alertLight.material.emissiveIntensity = 1;
        alertLight.material.color.setHex(0xff0000);
        
        // Blink effect
        let blinkCount = 0;
        const blinkInterval = setInterval(() => {
            alertLight.material.emissiveIntensity = blinkCount % 2 === 0 ? 1 : 0.2;
            blinkCount++;
            if (blinkCount > 15) {
                clearInterval(blinkInterval);
            }
        }, 100);
    }, 200);
    
    // Buzzer activation
    setTimeout(() => {
        buzzer.material.emissive = new THREE.Color(0xffcc00);
        buzzer.material.emissiveIntensity = 0.8;
        
        // Vibrate effect
        let vibrateCount = 0;
        const vibrateInterval = setInterval(() => {
            buzzer.scale.set(
                1 + Math.sin(vibrateCount) * 0.1,
                1 + Math.sin(vibrateCount) * 0.1,
                1 + Math.sin(vibrateCount) * 0.1
            );
            vibrateCount += 0.8;
            if (vibrateCount > 20) {
                clearInterval(vibrateInterval);
                buzzer.scale.set(1, 1, 1);
                buzzer.material.emissiveIntensity = 0;
            }
        }, 50);
    }, 400);
    
    // GSM sends SMS
    setTimeout(() => {
        gsm.material.emissive = new THREE.Color(0x00aa44);
        gsm.material.emissiveIntensity = 0.6;
        
        // SMS icon appears
        let fadeIn = 0;
        const fadeInterval = setInterval(() => {
            fadeIn += 0.05;
            smsIcon.material.opacity = Math.min(fadeIn, 1);
            smsIcon.position.y = 3 + fadeIn * 0.5;
            
            if (fadeIn >= 1) {
                clearInterval(fadeInterval);
                setTimeout(() => {
                    let fadeOut = 1;
                    const fadeOutInterval = setInterval(() => {
                        fadeOut -= 0.05;
                        smsIcon.material.opacity = Math.max(fadeOut, 0);
                        if (fadeOut <= 0) {
                            clearInterval(fadeOutInterval);
                        }
                    }, 50);
                }, 1500);
            }
        }, 50);
        
        setTimeout(() => {
            gsm.material.emissiveIntensity = 0;
        }, 2000);
    }, 800);
}

// Control buttons
document.addEventListener('DOMContentLoaded', () => {
    init3DModel();

    const resetBtn = document.getElementById('resetView');
    const rotateBtn = document.getElementById('toggleRotation');
    const labelsBtn = document.getElementById('toggleLabels');

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            scene.rotation.set(0, 0, 0);
            camera.position.set(15, 12, 20);
            camera.lookAt(0, 0, 0);
        });
    }

    if (rotateBtn) {
        rotateBtn.addEventListener('click', () => {
            autoRotate = !autoRotate;
            rotateBtn.innerHTML = autoRotate 
                ? '<i class="fas fa-pause"></i> Stop Rotation' 
                : '<i class="fas fa-sync-alt"></i> Auto Rotate';
        });
    }

    if (labelsBtn) {
        labelsBtn.addEventListener('click', () => {
            if (!simulationRunning) {
                startSimulation();
                labelsBtn.innerHTML = '<i class="fas fa-play-circle"></i> Replay Demo';
            } else {
                startSimulation();
            }
        });
    }
});

// Prevent default form submission and handle it with JavaScript
document.addEventListener('DOMContentLoaded', () => {
    // Add smooth reveal animation to sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.animationDelay = `${index * 0.1}s`;
    });
});
