// Custom Cursor - FIXED
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

// Check if it's not a touch device
if (window.matchMedia("(hover: hover)").matches) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
      cursorFollower.style.left = e.clientX - 15 + 'px';
      cursorFollower.style.top = e.clientY - 15 + 'px';
    }, 50);
  });

  // Cursor hover effect
  document.querySelectorAll('a, button, .nav-logo, .stat-card, .project-card, .skills span').forEach(element => {
    element.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(2)';
      cursor.style.background = 'var(--accent)';
      cursorFollower.style.transform = 'scale(1.5)';
    });
    
// Cursor hover effect (continued)
    element.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      cursor.style.background = 'var(--primary)';
      cursorFollower.style.transform = 'scale(1)';
    });
  });
}

// Reveal animation on scroll
function reveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const elementVisible = 150;
    
    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add('active');
    }
  }
}

window.addEventListener('scroll', reveal);

// Initial reveal check
document.addEventListener('DOMContentLoaded', () => {
  reveal();
});

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-link').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const target = document.querySelector(targetId);
    
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    
    // Close mobile menu if open
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
  });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(15, 23, 42, 0.98)';
    navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.5)';
  } else {
    navbar.style.background = 'rgba(15, 23, 42, 0.95)';
    navbar.style.boxShadow = 'none';
  }
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
  });
}

// Add hamburger animation styles
const hamburgerStyle = document.createElement('style');
hamburgerStyle.textContent = `
  .hamburger.active span:nth-child(1) {
    transform: rotate(-45deg) translate(-5px, 6px);
  }
  .hamburger.active span:nth-child(2) {
    opacity: 0;
  }
  .hamburger.active span:nth-child(3) {
    transform: rotate(45deg) translate(-5px, -6px);
  }
`;
document.head.appendChild(hamburgerStyle);

// Typing effect
const typingText = document.querySelector('.typing-text');
if (typingText) {
  const textArray = [
    'Creating Immersive Digital Experiences',
    'Building AR/VR Solutions',
    'Developing Interactive Applications',
    'Crafting Virtual Worlds'
  ];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const currentText = textArray[textIndex];
    
    if (isDeleting) {
      typingText.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingText.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
      isDeleting = true;
      setTimeout(typeEffect, 2000);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % textArray.length;
      setTimeout(typeEffect, 500);
    } else {
      setTimeout(typeEffect, isDeleting ? 50 : 100);
    }
  }

  typeEffect();
}

// Particle animation
function createParticles() {
  const particlesContainer = document.querySelector('.particles');
  if (!particlesContainer) return;
  
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 4 + 1}px;
      height: ${Math.random() * 4 + 1}px;
      background: rgba(99, 102, 241, ${Math.random() * 0.3 + 0.1});
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: floatParticle ${Math.random() * 20 + 10}s infinite linear;
      pointer-events: none;
    `;
    particlesContainer.appendChild(particle);
  }
}

// Add particle float animation to CSS dynamically
const particleStyle = document.createElement('style');
particleStyle.textContent = `
  @keyframes floatParticle {
    0% {
      transform: translateY(100vh) rotate(0deg);
      opacity: 0;
    }
    10% {
      opacity: 1;
    }
    90% {
      opacity: 1;
    }
    100% {
      transform: translateY(-100vh) rotate(360deg);
      opacity: 0;
    }
  }
  
  .particles {
    position: absolute;
    width: 100%;
    height: 100%;
    overflow: hidden;
    pointer-events: none;
  }
`;
document.head.appendChild(particleStyle);

createParticles();

// Form submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const button = this.querySelector('.submit-btn');
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    button.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
      button.innerHTML = '<i class="fas fa-check"></i> Sent Successfully!';
      button.style.background = 'linear-gradient(135deg, #10b981, #059669)';
      
      // Reset form
      setTimeout(() => {
        this.reset();
        button.innerHTML = originalText;
        button.style.background = '';
        button.disabled = false;
      }, 3000);
    }, 2000);
  });
}

// Stats counter animation
const observerOptions = {
  threshold: 0.5,
  rootMargin: '0px'
};

const statsObserver = new IntersectionObserver(function(entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statCards = entry.target.querySelectorAll('.stat-card h3');
      statCards.forEach((stat, index) => {
        const text = stat.textContent;
        const finalValue = parseInt(text);
        if (isNaN(finalValue)) return;
        
        let currentValue = 0;
        const increment = finalValue / 50;
        
        setTimeout(() => {
          const counter = setInterval(() => {
            currentValue += increment;
            if (currentValue >= finalValue) {
              stat.textContent = finalValue + '+';
              clearInterval(counter);
            } else {
              stat.textContent = Math.floor(currentValue) + '+';
            }
          }, 30);
        }, index * 200);
      });
      
      statsObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

const statsSection = document.querySelector('.stats');
if (statsSection) {
  statsObserver.observe(statsSection);
}

// Project card tilt effect
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = '';
  });
});

// Skill hover effect with percentage
document.querySelectorAll('.skills span').forEach(skill => {
  const percentage = skill.getAttribute('data-skill');
  
  skill.addEventListener('mouseenter', function() {
    if (percentage) {
      const progressBar = document.createElement('div');
      progressBar.style.cssText = `
        position: absolute;
        bottom: 0;
        left: 0;
        height: 100%;
        width: ${percentage}%;
        background: var(--gradient);
        opacity: 0.3;
        border-radius: 50px;
        transition: width 1s ease;
        pointer-events: none;
        z-index: -1;
      `;
      this.style.position = 'relative';
      this.appendChild(progressBar);
      
      // Trigger animation
      setTimeout(() => {
        progressBar.style.width = percentage + '%';
      }, 10);
    }
  });
  
  skill.addEventListener('mouseleave', function() {
    const progressBar = this.querySelector('div');
    if (progressBar) {
      progressBar.remove();
    }
  });
});

// Smooth parallax scrolling
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll('.hero-text, .hero-img');
  
  parallaxElements.forEach((element, index) => {
    const speed = index === 0 ? 0.5 : 0.3;
    element.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// Add glitch effect styles
const glitchStyle = document.createElement('style');
glitchStyle.textContent = `
  .glitch {
    position: relative;
    text-shadow: 
      2px 2px 0px rgba(139, 92, 246, 0.5),
      -2px -2px 0px rgba(236, 72, 153, 0.5);
  }
  
  .glitch:hover {
    animation: glitch 0.5s infinite;
  }
  
  @keyframes glitch {
    0%, 100% {
      text-shadow: 
        2px 2px 0px rgba(139, 92, 246, 0.5),
        -2px -2px 0px rgba(236, 72, 153, 0.5);
    }
    25% {
      text-shadow: 
        -2px 2px 0px rgba(139, 92, 246, 0.5),
        2px -2px 0px rgba(236, 72, 153, 0.5);
    }
    50% {
      text-shadow: 
        2px -2px 0px rgba(139, 92, 246, 0.5),
        -2px 2px 0px rgba(236, 72, 153, 0.5);
    }
    75% {
      text-shadow: 
        -2px -2px 0px rgba(139, 92, 246, 0.5),
        2px 2px 0px rgba(236, 72, 153, 0.5);
    }
  }
`;
document.head.appendChild(glitchStyle);

// Loading animation
window.addEventListener('load', () => {
  // Create loading overlay
  const loadingOverlay = document.createElement('div');
  loadingOverlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
    z-index: 99999;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: opacity 0.5s;
  `;
  
  loadingOverlay.innerHTML = `
    <div style="text-align: center;">
      <div style="font-size: 3rem; background: var(--gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-weight: bold;">SK</div>
      <div style="margin-top: 1rem; color: white;">Loading Portfolio...</div>
    </div>
  `;
  
  document.body.appendChild(loadingOverlay);
  
  // Remove loading overlay after a short delay
  setTimeout(() => {
    loadingOverlay.style.opacity = '0';
    setTimeout(() => {
      loadingOverlay.remove();
    }, 500);
  }, 1000);
});

// Active navigation link highlight
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// Add active link styles
const activeLinkStyle = document.createElement('style');
activeLinkStyle.textContent = `
  .nav-link.active {
    color: var(--primary) !important;
  }
  
  .nav-link.active::after {
    width: 100% !important;
  }
`;
document.head.appendChild(activeLinkStyle);

// Console welcome message
console.log('%c Welcome to S Karthikeyan\'s Portfolio! ', 
  'background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; font-size: 20px; padding: 10px 20px; border-radius: 5px; font-weight: bold;');
console.log('%c Built with passion for AR/VR development ', 
  'color: #6366f1; font-size: 14px; padding: 5px;');

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
  console.log('✨ Portfolio initialized successfully!');
});
