// Add this to your JavaScript file or in a script tag at the end of your body

document.addEventListener('DOMContentLoaded', function() {
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
      const navbar = document.getElementById('mainNavbar');
      const navbarToggler = navbar.querySelector('.navbar-toggler');
      const navbarCollapse = navbar.querySelector('.navbar-collapse');
      
      if (window.innerWidth < 992) {
        if (!navbar.contains(event.target) && navbarCollapse.classList.contains('show')) {
          // Click was outside navbar and menu is open
          new bootstrap.Collapse(navbarCollapse).hide();
        }
      }
    });
    
    // Close mobile menu when a nav link is clicked
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        if (window.innerWidth < 992) {
          const navbarCollapse = document.querySelector('.navbar-collapse');
          if (navbarCollapse.classList.contains('show')) {
            new bootstrap.Collapse(navbarCollapse).hide();
          }
        }
      });
    });
    
    // Shrink navbar on scroll
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        document.getElementById('mainNavbar').classList.add('navbar-shrink');
      } else {
        document.getElementById('mainNavbar').classList.remove('navbar-shrink');
      }
    });
  });