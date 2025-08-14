// Initialize AOS (Animate On Scroll)
document.addEventListener("DOMContentLoaded", function () {
  AOS.init({
    duration: 1000,
    easing: "ease-in-out",
    once: true,
    mirror: false,
  });

  // Initialize all the interactive features
  initializeWebsite();

  // Initialize Hero Slider
  initializeHeroSlider();
});

// Hero Slider Functionality
function initializeHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".nav-dot");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  let currentSlide = 0;
  let slideInterval;

  // Auto-play functionality
  function startAutoPlay() {
    slideInterval = setInterval(() => {
      nextSlide();
    }, 5000); // Change slide every 5 seconds
  }

  function stopAutoPlay() {
    clearInterval(slideInterval);
  }

  // Slide transition functions
  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove("active", "prev");
      if (i === index) {
        slide.classList.add("active");
      } else if (i < index) {
        slide.classList.add("prev");
      }
    });

    // Update dots
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });

    currentSlide = index;
  }

  function nextSlide() {
    const nextIndex = (currentSlide + 1) % slides.length;
    showSlide(nextIndex);
  }

  function prevSlide() {
    const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prevIndex);
  }

  // Event listeners
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      stopAutoPlay();
      prevSlide();
      startAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      stopAutoPlay();
      nextSlide();
      startAutoPlay();
    });
  }

  // Dot navigation
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      stopAutoPlay();
      showSlide(index);
      startAutoPlay();
    });
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      stopAutoPlay();
      prevSlide();
      startAutoPlay();
    } else if (e.key === "ArrowRight") {
      stopAutoPlay();
      nextSlide();
      startAutoPlay();
    }
  });

  // Touch/swipe support for mobile
  let touchStartX = 0;
  let touchEndX = 0;

  document.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });

  document.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });

  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        // Swipe left - next slide
        stopAutoPlay();
        nextSlide();
        startAutoPlay();
      } else {
        // Swipe right - previous slide
        stopAutoPlay();
        prevSlide();
        startAutoPlay();
      }
    }
  }

  // Pause auto-play on hover
  const heroSection = document.querySelector(".hero-section");
  if (heroSection) {
    heroSection.addEventListener("mouseenter", stopAutoPlay);
    heroSection.addEventListener("mouseleave", startAutoPlay);
  }

  // Start auto-play
  startAutoPlay();

  // Parallax effect for floating elements
  const floatingElements = document.querySelectorAll("[data-speed]");
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;
    floatingElements.forEach((element) => {
      const speed = parseFloat(element.getAttribute("data-speed"));
      const yPos = -(scrolled * speed);
      element.style.transform = `translateY(${yPos}px)`;
    });
  });
}

function initializeWebsite() {
  // Smooth scrolling for navigation links
  initializeSmoothScrolling();

  // Active navigation highlighting
  initializeActiveNavigation();

  // Parallax effects
  initializeParallaxEffects();

  // Interactive product cards
  initializeProductCards();

  // Floating animations
  initializeFloatingAnimations();

  // Scroll-triggered animations
  initializeScrollAnimations();

  // Interactive buttons
  initializeInteractiveButtons();

  // Mobile menu enhancements
  initializeMobileMenu();

  // Performance optimizations
  initializePerformanceOptimizations();
}

// Smooth Scrolling for Navigation Links
function initializeSmoothScrolling() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar

        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });

        // Update active navigation
        updateActiveNavigation(targetId);
      }
    });
  });
}

// Active Navigation Highlighting
function initializeActiveNavigation() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  function updateActiveNav() {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.clientHeight;

      if (
        window.pageYOffset >= sectionTop &&
        window.pageYOffset < sectionTop + sectionHeight
      ) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav);
  updateActiveNav(); // Initial call
}

function updateActiveNavigation(targetId) {
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === targetId) {
      link.classList.add("active");
    }
  });
}

// Parallax Effects
function initializeParallaxEffects() {
  const parallaxElements = document.querySelectorAll(
    ".wheat-scatter, .wheat-scatter-large"
  );

  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset;

    parallaxElements.forEach((element) => {
      const speed = 0.5;
      const yPos = -(scrolled * speed);
      element.style.transform = `translateY(${yPos}px)`;
    });
  });
}

// Interactive Product Cards
function initializeProductCards() {
  const productCards = document.querySelectorAll(
    ".product-card, .new-product-card"
  );

  productCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-15px) scale(1.02)";
      this.style.boxShadow = "0 30px 60px rgba(139, 69, 19, 0.2)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
      this.style.boxShadow = "0 10px 30px rgba(139, 69, 19, 0.1)";
    });

    // Add click effect
    card.addEventListener("click", function () {
      this.style.transform = "scale(0.98)";
      setTimeout(() => {
        this.style.transform = "scale(1)";
      }, 150);
    });
  });
}

// Floating Animations
function initializeFloatingAnimations() {
  const floatingElements = document.querySelectorAll(".rice-bag, .food-item");

  floatingElements.forEach((element, index) => {
    element.style.animationDelay = `${index * 0.2}s`;
    element.style.animation = `float 3s ease-in-out infinite`;
  });

  // Add custom floating animation
  const style = document.createElement("style");
  style.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
    `;
  document.head.appendChild(style);
}

// Scroll-triggered Animations
function initializeScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");
      }
    });
  }, observerOptions);

  // Observe elements for scroll animations
  const animateElements = document.querySelectorAll(
    ".product-item, .benefits-card, .social-icon"
  );
  animateElements.forEach((el) => observer.observe(el));
}

// Interactive Buttons
function initializeInteractiveButtons() {
  const buttons = document.querySelectorAll(".btn");

  buttons.forEach((button) => {
    button.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-3px) scale(1.05)";
    });

    button.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });

    button.addEventListener("click", function () {
      // Add ripple effect
      createRippleEffect(this, event);
    });
  });
}

// Ripple Effect for Buttons
function createRippleEffect(button, event) {
  const ripple = document.createElement("span");
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = event.clientX - rect.left - size / 2;
  const y = event.clientY - rect.top - size / 2;

  ripple.style.width = ripple.style.height = size + "px";
  ripple.style.left = x + "px";
  ripple.style.top = y + "px";
  ripple.classList.add("ripple");

  button.appendChild(ripple);

  setTimeout(() => {
    ripple.remove();
  }, 600);
}

// Mobile Menu Enhancements
function initializeMobileMenu() {
  const navbarToggler = document.querySelector(".navbar-toggler");
  const navbarCollapse = document.querySelector(".navbar-collapse");

  if (navbarToggler && navbarCollapse) {
    navbarToggler.addEventListener("click", function () {
      this.classList.toggle("active");
      navbarCollapse.classList.toggle("show");
    });

    // Close mobile menu when clicking on a link
    const mobileNavLinks = document.querySelectorAll(".navbar-nav .nav-link");
    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navbarCollapse.classList.remove("show");
        navbarToggler.classList.remove("active");
      });
    });
  }
}

// Performance Optimizations
function initializePerformanceOptimizations() {
  // Lazy loading for images
  const images = document.querySelectorAll("img[src]");

  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.src; // Trigger load
          img.classList.add("loaded");
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach((img) => imageObserver.observe(img));
  }

  // Debounced scroll events
  let scrollTimeout;
  window.addEventListener("scroll", () => {
    if (scrollTimeout) {
      clearTimeout(scrollTimeout);
    }
    scrollTimeout = setTimeout(() => {
      // Perform scroll-based operations here
    }, 16); // ~60fps
  });
}

// Enhanced AOS animations with custom effects
function enhanceAOSAnimations() {
  // Custom animation for rice bags
  const riceBags = document.querySelectorAll(".rice-bag");
  riceBags.forEach((bag, index) => {
    bag.setAttribute("data-aos", "bounce-in");
    bag.setAttribute("data-aos-delay", (index * 200).toString());
    bag.setAttribute("data-aos-duration", "800");
  });

  // Custom animation for product cards
  const productCards = document.querySelectorAll(".product-card");
  productCards.forEach((card, index) => {
    if (index % 2 === 0) {
      card.setAttribute("data-aos", "fade-right");
    } else {
      card.setAttribute("data-aos", "fade-left");
    }
    card.setAttribute("data-aos-delay", (index * 200).toString());
  });
}

// Initialize enhanced animations
document.addEventListener("DOMContentLoaded", function () {
  enhanceAOSAnimations();
});

// Add CSS for ripple effect
const rippleStyles = document.createElement("style");
rippleStyles.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .animate-in {
        animation: slideInUp 0.6s ease-out forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .navbar-toggler.active .navbar-toggler-icon {
        transform: rotate(45deg);
    }
    
    .navbar-toggler-icon {
        transition: transform 0.3s ease;
    }
    
    .loaded {
        opacity: 1;
    }
`;

document.head.appendChild(rippleStyles);

// Add loading animation for the entire page
window.addEventListener("load", function () {
  document.body.classList.add("loaded");

  // Add entrance animation for the hero section
  const heroSection = document.querySelector(".hero-section");
  if (heroSection) {
    heroSection.style.opacity = "0";
    heroSection.style.transform = "translateY(30px)";

    setTimeout(() => {
      heroSection.style.transition = "all 1s ease-out";
      heroSection.style.opacity = "1";
      heroSection.style.transform = "translateY(0)";
    }, 100);
  }
});

// Add scroll progress indicator
function createScrollProgressIndicator() {
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, var(--accent-color), var(--secondary-color));
        z-index: 1001;
        transition: width 0.1s ease;
    `;

  document.body.appendChild(progressBar);

  window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / scrollHeight) * 100;
    progressBar.style.width = scrollPercent + "%";
  });
}

// Initialize scroll progress indicator
document.addEventListener("DOMContentLoaded", createScrollProgressIndicator);

// Add keyboard navigation support
document.addEventListener("keydown", function (e) {
  // Escape key to close mobile menu
  if (e.key === "Escape") {
    const navbarCollapse = document.querySelector(".navbar-collapse");
    const navbarToggler = document.querySelector(".navbar-toggler");

    if (navbarCollapse && navbarCollapse.classList.contains("show")) {
      navbarCollapse.classList.remove("show");
      navbarToggler.classList.remove("active");
    }
  }

  // Arrow keys for navigation
  if (e.key === "ArrowDown" || e.key === "PageDown") {
    e.preventDefault();
    window.scrollBy(0, 100);
  }

  if (e.key === "ArrowUp" || e.key === "PageUp") {
    e.preventDefault();
    window.scrollBy(0, -100);
  }

  // Home key to go to top
  if (e.key === "Home") {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // End key to go to bottom
  if (e.key === "End") {
    e.preventDefault();
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  }
});

// Add touch gesture support for mobile
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener("touchstart", function (e) {
  touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener("touchend", function (e) {
  touchEndY = e.changedTouches[0].screenY;
  handleSwipe();
});

function handleSwipe() {
  const swipeThreshold = 50;
  const diff = touchStartY - touchEndY;

  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      // Swipe up - could trigger next section
      console.log("Swiped up");
    } else {
      // Swipe down - could trigger previous section
      console.log("Swiped down");
    }
  }
}

// Add console welcome message
console.log(
  `
%c🍚 Welcome to Sri Lalitha Food Grains! 🍚
%c
%cThank you for visiting our website!
%cWe hope you enjoy exploring our premium rice and flour products.
%c
%cFor any inquiries, please contact us at info@srilalitha.com
%c
%cWebsite developed with ❤️ and ☕
`,
  "color: #8B4513; font-size: 20px; font-weight: bold;",
  "",
  "color: #D2691E; font-size: 16px;",
  "color: #6B4423; font-size: 14px;",
  "color: #6B4423; font-size: 14px;",
  "",
  "color: #FFD700; font-size: 14px; font-weight: bold;",
  "color: #8B4513; font-size: 12px;"
);
