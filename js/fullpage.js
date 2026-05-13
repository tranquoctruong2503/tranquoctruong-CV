// Full Page Scrolling with Smooth Animations

document.addEventListener("DOMContentLoaded", function () {
  // Initialize Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Reset animation by removing and re-adding it
        entry.target.style.animation = "none";

        // Force reflow to restart animation
        void entry.target.offsetWidth;

        // Trigger the animation
        if (entry.target.classList.contains("fade-in")) {
          entry.target.style.animation = "fadeIn 0.8s ease-out forwards";
        } else if (entry.target.classList.contains("slide-in-left")) {
          entry.target.style.animation = "slideInLeft 0.8s ease-out forwards";
        } else if (entry.target.classList.contains("slide-in-right")) {
          entry.target.style.animation = "slideInRight 0.8s ease-out forwards";
        } else if (entry.target.classList.contains("slide-in-bottom")) {
          entry.target.style.animation = "slideInBottom 0.8s ease-out forwards";
        } else {
          entry.target.style.animation = "fadeIn 0.8s ease-out forwards";
        }

        entry.target.classList.add("in-view");
      } else {
        // Remove animation when scrolling out of view so it can trigger again
        entry.target.style.animation = "none";
        entry.target.classList.remove("in-view");
      }
    });
  }, observerOptions);

  // Observe all scrollable elements
  document
    .querySelectorAll(
      ".scroll-animate, .fade-in, .slide-in-left, .slide-in-right, .slide-in-bottom",
    )
    .forEach((el) => {
      observer.observe(el);
    });

  // Navigation dots
  const dots = document.querySelectorAll(".nav-dots .dot");
  const sections = document.querySelectorAll(".fullpage-section");

  // Smooth scroll to section
  dots.forEach((dot) => {
    dot.addEventListener("click", function (e) {
      e.preventDefault();
      const sectionId = this.getAttribute("href");
      const section = document.querySelector(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Update active dot on scroll
  window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (window.pageYOffset >= sectionTop - window.innerHeight / 2) {
        currentSection = section.getAttribute("id");
      }
    });

    dots.forEach((dot) => {
      dot.classList.remove("active");
      if (dot.getAttribute("href") === "#" + currentSection) {
        dot.classList.add("active");
      }
    });
  });

  // Smooth scroll behavior for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href !== "#" && document.querySelector(href)) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  });

  // Add parallax effect on scroll
  const parallaxElements = document.querySelectorAll(".fullpage-section");

  window.addEventListener("scroll", () => {
    parallaxElements.forEach((element) => {
      const scrollPosition = window.pageYOffset;
      const elementOffset = element.offsetTop;
      const elementHeight = element.offsetHeight;
      const windowHeight = window.innerHeight;

      // Calculate how far the element is from view
      const distance =
        elementOffset + elementHeight / 2 - (scrollPosition + windowHeight / 2);

      // Apply subtle parallax
      if (Math.abs(distance) < windowHeight) {
        const parallax = distance * 0.1;
        element.style.transform = `translateY(${parallax}px)`;
      }
    });
  });

  // Animations will trigger on scroll via Intersection Observer
  // No initial load animations to ensure animations only play when scrolling into view

  // Add scroll snap for better full-page experience
  if (CSS.supports("scroll-snap-type", "y mandatory")) {
    document.documentElement.style.scrollSnapType = "y proximity";
    document.querySelectorAll(".fullpage-section").forEach((section) => {
      section.style.scrollSnapAlign = "start";
    });
  }

  // Mobile: Disable parallax for better performance
  if (window.innerWidth < 768) {
    document.documentElement.style.scrollSnapType = "none";
  }
});

// Smooth scroll behavior for older browsers
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href !== "#" && document.querySelector(href)) {
      e.preventDefault();
      const target = document.querySelector(href);
      const offset = target.offsetTop;

      // Smooth scroll animation for browsers that don't support smooth scroll
      let currentScroll = window.pageYOffset;
      const targetScroll = offset;
      const distance = targetScroll - currentScroll;
      const duration = 1000;
      let start = null;

      window.requestAnimationFrame(function step(timestamp) {
        if (!start) start = timestamp;
        const progress = (timestamp - start) / duration;

        if (progress < 1) {
          window.scrollTo(
            0,
            currentScroll + distance * easeInOutCubic(progress),
          );
          window.requestAnimationFrame(step);
        } else {
          window.scrollTo(0, targetScroll);
        }
      });
    }
  });
});

// Easing function for smooth scroll
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
}

// Keyboard navigation for sections
document.addEventListener("keydown", function (e) {
  const sections = Array.from(document.querySelectorAll(".fullpage-section"));
  const currentSection = sections.find((section) => {
    const rect = section.getBoundingClientRect();
    return (
      rect.top >= -window.innerHeight / 2 && rect.top < window.innerHeight / 2
    );
  });

  if (!currentSection) return;

  const currentIndex = sections.indexOf(currentSection);

  // Arrow Down or Page Down: Next section
  if (
    (e.key === "ArrowDown" || e.key === "PageDown") &&
    currentIndex < sections.length - 1
  ) {
    sections[currentIndex + 1].scrollIntoView({ behavior: "smooth" });
  }

  // Arrow Up or Page Up: Previous section
  if ((e.key === "ArrowUp" || e.key === "PageUp") && currentIndex > 0) {
    sections[currentIndex - 1].scrollIntoView({ behavior: "smooth" });
  }
});
