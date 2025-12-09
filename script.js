// Wait for DOM to be ready
$(document).ready(function() {
  // Set current year in footer
  $('#currentYear').text(new Date().getFullYear());

  // Navigation scroll detection
  let isScrolled = false;
  const $nav = $('#navigation');
  const $navInner = $('#navInner');

  function handleScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    
    if (scrollY > 50 && !isScrolled) {
      $nav.addClass('scrolled');
      isScrolled = true;
    } else if (scrollY <= 50 && isScrolled) {
      $nav.removeClass('scrolled');
      isScrolled = false;
    }

    // Update active section based on scroll position
    const sections = ['home', 'about', 'skills', 'projects', 'contact'];
    let activeSection = 'home';

    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i];
      const $section = $(`#${section}`);
      
      if ($section.length) {
        const rect = $section[0].getBoundingClientRect();
        if (rect.top <= 150) {
          activeSection = section;
          break;
        }
      }
    }

    // Update active nav links
    $('.nav-link, .nav-link-mobile').removeClass('active');
    $(`.nav-link[data-section="${activeSection}"], .nav-link-mobile[data-section="${activeSection}"]`).addClass('active');
  }

  // Initial check
  handleScroll();

  // Listen to scroll events
  $(window).on('scroll', handleScroll);

  // Mobile menu toggle
  const $mobileMenuBtn = $('#mobileMenuBtn');
  const $mobileMenu = $('#mobileMenu');
  const $menuIcon = $('#menuIcon');
  const $closeIcon = $('#closeIcon');

  $mobileMenuBtn.on('click', function() {
    $mobileMenu.toggleClass('open');
    
    if ($mobileMenu.hasClass('open')) {
      $menuIcon.hide();
      $closeIcon.show();
    } else {
      $menuIcon.show();
      $closeIcon.hide();
    }
  });

  // Smooth scroll to section
  function scrollToSection(sectionId) {
    const $section = $(sectionId);
    if ($section.length) {
      const offset = 80; // Account for fixed navigation
      const sectionTop = $section.offset().top - offset;
      
      $('html, body').animate({
        scrollTop: sectionTop
      }, 600, 'swing');
    }
    
    // Close mobile menu if open
    if ($mobileMenu.hasClass('open')) {
      $mobileMenu.removeClass('open');
      $menuIcon.show();
      $closeIcon.hide();
    }
  }

  // Navigation link clicks
  $('.nav-link, .nav-link-mobile, .nav-logo').on('click', function(e) {
    e.preventDefault();
    const href = $(this).attr('href');
    if (href && href.startsWith('#')) {
      scrollToSection(href);
    }
  });

  // Hero section buttons
  $('#scrollToContact').on('click', function() {
    scrollToSection('#contact');
  });

  $('#scrollToProjects').on('click', function() {
    scrollToSection('#projects');
  });

  // Scroll to top button
  $('#scrollToTop').on('click', function() {
    $('html, body').animate({
      scrollTop: 0
    }, 600, 'swing');
  });

  // Show/hide scroll to top button
  $(window).on('scroll', function() {
    const scrollY = window.scrollY || window.pageYOffset;
    const $scrollToTop = $('#scrollToTop');
    
    if (scrollY > 300) {
      $scrollToTop.fadeIn();
    } else {
      $scrollToTop.fadeOut();
    }
  });

  // Initially hide scroll to top button
  $('#scrollToTop').hide();

  // Contact form submission
  $('#contactForm').on('submit', function(e) {
    e.preventDefault();
    
    const $form = $(this);
    const $submitBtn = $('#submitBtn');
    const $submitText = $('#submitText');
    const originalText = $submitText.text();
    
    // Disable form and show loading state
    $submitBtn.prop('disabled', true);
    $submitText.text('Sending...');
    
    // Simulate form submission (replace with actual API call)
    setTimeout(function() {
      // Show success toast
      showToast('Message sent!', "Thanks for reaching out. I'll get back to you soon.");
      
      // Reset form
      $form[0].reset();
      
      // Re-enable form
      $submitBtn.prop('disabled', false);
      $submitText.text(originalText);
    }, 1000);
  });

  // Toast notification function
  function showToast(title, description) {
    const $toast = $('#toast');
    const $toastTitle = $('.toast-title');
    const $toastDescription = $('.toast-description');
    
    $toastTitle.text(title);
    $toastDescription.text(description);
    $toast.addClass('show');
    
    // Hide toast after 3 seconds
    setTimeout(function() {
      $toast.removeClass('show');
    }, 3000);
  }

  // Close mobile menu when clicking outside
  $(document).on('click', function(e) {
    if (!$(e.target).closest('.nav').length && $mobileMenu.hasClass('open')) {
      $mobileMenu.removeClass('open');
      $menuIcon.show();
      $closeIcon.hide();
    }
  });

  // Prevent mobile menu from closing when clicking inside it
  $mobileMenu.on('click', function(e) {
    e.stopPropagation();
  });

  // Handle window resize
  $(window).on('resize', function() {
    // Close mobile menu on desktop
    if ($(window).width() >= 768 && $mobileMenu.hasClass('open')) {
      $mobileMenu.removeClass('open');
      $menuIcon.show();
      $closeIcon.hide();
    }
  });

  // Add smooth scroll behavior for anchor links
  $('a[href^="#"]').on('click', function(e) {
    const href = $(this).attr('href');
    if (href !== '#' && href.length > 1) {
      e.preventDefault();
      scrollToSection(href);
    }
  });

  // Add fade-in animation on scroll for sections
  function checkScrollAnimations() {
    $('.section').each(function() {
      const $section = $(this);
      const sectionTop = $section.offset().top;
      const sectionHeight = $section.outerHeight();
      const windowTop = $(window).scrollTop();
      const windowHeight = $(window).height();
      
      if (windowTop + windowHeight > sectionTop + 100 && !$section.hasClass('animated')) {
        $section.addClass('animated');
        $section.find('.animate-fade-up-delayed, .animate-fade-up-delayed-2').each(function(index) {
          const $el = $(this);
          setTimeout(function() {
            $el.css('opacity', '1');
          }, index * 200);
        });
      }
    });
  }

  // Check on scroll
  $(window).on('scroll', checkScrollAnimations);
  
  // Initial check
  checkScrollAnimations();
});

