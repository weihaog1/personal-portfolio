console.log('Script loaded'); // Debug log

// Move this function outside of DOMContentLoaded
function copyDiscordUsername(event) {
    event.preventDefault();
    const username = "m0on1016";
    
    navigator.clipboard.writeText(username)
        .then(() => {
            // Create and show a temporary notification
            const notification = document.createElement('div');
            notification.textContent = 'Discord username copied!';
            notification.style.cssText = `
                position: fixed;
                bottom: 20px;
                left: 50%;
                transform: translateX(-50%);
                background-color: #000;
                color: #fff;
                padding: 10px 20px;
                border-radius: 5px;
                z-index: 1000;
                animation: fadeInOut 2s forwards;
            `;
            document.body.appendChild(notification);
            
            // Remove notification after animation
            setTimeout(() => {
                notification.remove();
            }, 2000);
        })
        .catch(err => {
            console.error('Failed to copy text: ', err);
        });
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded'); // Debug log

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Enhanced particles configuration
    particlesJS('particles-js', {
        particles: {
            number: { value: 80, density: { enable: true, value_area: 800 } },
            color: { value: ["#111111", "#323232", "#505050"] },
            shape: { 
                type: ["circle", "triangle"],
                stroke: { width: 0, color: "#000000" },
                polygon: { nb_sides: 5 }
            },
            opacity: { value: 0.5 },
            size: { value: 4 },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#111111",
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 3,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false,
                attract: { enable: true, rotateX: 600, rotateY: 1200 }
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: { enable: true, mode: "bubble" },
                onclick: { enable: true, mode: "push" },
                resize: true
            },
            modes: {
                bubble: {
                    distance: 200,
                    size: 8,
                    duration: 0.2,
                    opacity: 0.8,
                    speed: 3
                },
                push: { particles_nb: 4 }
            }
        },
        retina_detect: true
    });

    // Enhanced scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Apply fade-up class to all major sections
    document.querySelectorAll('section > div, .project-card, .skill-category, .timeline-item, .photo-card').forEach(element => {
        element.classList.add('fade-up');
        fadeObserver.observe(element);
    });

    // Add 3D tilt effect to project cards
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const xRotation = ((y - rect.height / 2) / rect.height) * 40;
            const yRotation = ((x - rect.width / 2) / rect.width) * 40;
            
            card.style.transform = `perspective(1000px) rotateX(${-xRotation}deg) rotateY(${yRotation}deg) scale(1.05)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });

    // Add scroll progress indicator
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(to right, #111111, #505050);
        z-index: 1001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.pageYOffset / totalScroll) * 100;
        progressBar.style.width = `${progress}%`;
    });

    // Get elements
    const contactBtn = document.querySelector('.contact-button');
    const modal = document.getElementById('contactModal');
    const closeBtn = document.querySelector('.close-button');

    console.log('Contact button:', contactBtn); // Debug log
    console.log('Modal:', modal); // Debug log
    console.log('Close button:', closeBtn); // Debug log

    // Open modal
    if (contactBtn) {
        contactBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Contact button clicked'); // Debug log
            if (modal) {
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            }
        });
    }

    // Close modal
    if (closeBtn) {
        closeBtn.onclick = function() {
            console.log('Close button clicked'); // Debug log
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        };
    }

    // Click outside to close
    window.onclick = function(event) {
        if (event.target == modal) {
            console.log('Clicked outside modal'); // Debug log
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };

    // Escape key to close
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            console.log('Escape pressed'); // Debug log
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0% { opacity: 0; transform: translate(-50%, 20px); }
            15% { opacity: 1; transform: translate(-50%, 0); }
            85% { opacity: 1; transform: translate(-50%, 0); }
            100% { opacity: 0; transform: translate(-50%, -20px); }
        }
    `;
    document.head.appendChild(style);
});

