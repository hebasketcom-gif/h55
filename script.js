/**
 * Dr. Nimisha Singh - Personal Dental Portfolio
 * Vanilla JavaScript Functionality & Interactive Animations
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // 1. DOM Elements
  const header = document.getElementById('main-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const sections = document.querySelectorAll('section[id]');
  const placeholderContactBtn = document.getElementById('contact-placeholder-btn');

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 2. Scroll Progress Bar & Sticky Header
  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    // Progress calculation
    if (scrollHeight > 0 && scrollProgress) {
      const progressPercent = (scrollTop / scrollHeight) * 100;
      scrollProgress.style.width = `${Math.min(100, Math.max(0, progressPercent))}%`;
    }

    // Sticky header shadow state
    if (header) {
      if (scrollTop > 30) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial run

  // 3. Mobile Hamburger Navigation Drawer
  function toggleMobileMenu() {
    const isOpen = mobileNav.classList.contains('open');
    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  function openMobileMenu() {
    menuToggle.classList.add('active');
    menuToggle.setAttribute('aria-expanded', 'true');
    mobileNav.classList.add('open');
    mobileNav.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }

  function closeMobileMenu() {
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileNav.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', toggleMobileMenu);
  }

  // Close mobile nav on escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
      closeMobileMenu();
    }
  });

  // Close mobile nav when clicking outside
  document.addEventListener('click', (e) => {
    if (mobileNav.classList.contains('open') && 
        !mobileNav.contains(e.target) && 
        !menuToggle.contains(e.target)) {
      closeMobileMenu();
    }
  });

  // 4. Smooth Scrolling & Active Section Highlighting
  function closeDrawerAndScroll(e) {
    const targetId = this.getAttribute('href');
    if (targetId && targetId.startsWith('#')) {
      closeMobileMenu();
    }
  }

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeDrawerAndScroll);
  });

  // Active Navigation Observer
  const sectionObserverOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeId = entry.target.getAttribute('id');
        updateActiveNavLink(activeId);
      }
    });
  }, sectionObserverOptions);

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

  function updateActiveNavLink(activeId) {
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${activeId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  // 5. Scroll Reveal IntersectionObserver
  if (!prefersReducedMotion) {
    const revealElements = document.querySelectorAll('.reveal-element');

    const revealObserverOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.12
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Reveal once
        }
      });
    }, revealObserverOptions);

    revealElements.forEach((el, index) => {
      // Add slight staggered transition delays for grid items
      if (el.classList.contains('info-card') || 
          el.classList.contains('expertise-card') || 
          el.classList.contains('approach-card')) {
        const staggerIndex = index % 3;
        el.style.transitionDelay = `${staggerIndex * 0.12}s`;
      }
      revealObserver.observe(el);
    });
  } else {
    // If reduced motion is preferred, immediately activate all elements
    document.querySelectorAll('.reveal-element').forEach(el => {
      el.classList.add('active');
    });
  }

  // 6. Contact Placeholder Interactive Notification
  if (placeholderContactBtn) {
    placeholderContactBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Elegant toast feedback
      showToast('Contact Channel Placeholder: Connect via your preferred email or professional platform.');
    });
  }

  function showToast(message) {
    // Remove existing toast if present
    const existingToast = document.querySelector('.custom-toast');
    if (existingToast) {
      existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = 'custom-toast';
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
      <div class="toast-content">
        <svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="16" x2="12" y2="12"/>
          <line x1="12" y1="8" x2="12.01" y2="8"/>
        </svg>
        <span>${message}</span>
      </div>
    `;

    // Toast styles
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '2rem',
      left: '50%',
      transform: 'translateX(-50%) translateY(20px)',
      backgroundColor: '#0b132b',
      color: '#ffffff',
      padding: '0.9rem 1.6rem',
      borderRadius: '9999px',
      border: '1px solid rgba(197, 160, 89, 0.4)',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)',
      fontSize: '0.875rem',
      fontWeight: '500',
      zIndex: '2000',
      opacity: '0',
      transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
      maxWidth: '90%',
      textAlign: 'center'
    });

    const contentDiv = toast.querySelector('.toast-content');
    Object.assign(contentDiv.style, {
      display: 'flex',
      alignItems: 'center',
      gap: '0.6rem'
    });

    const iconSvg = toast.querySelector('.toast-icon');
    Object.assign(iconSvg.style, {
      width: '18px',
      height: '18px',
      color: '#c5a059',
      flexShrink: '0'
    });

    document.body.appendChild(toast);

    // Trigger entrance animation
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    // Automatically remove after 4 seconds
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(10px)';
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

});
