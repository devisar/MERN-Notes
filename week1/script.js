    // Toggle Mobile Navigation Menu
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navList = document.getElementById('nav-list');

    mobileMenuBtn.addEventListener('click', () => {
      navList.classList.toggle('active');
    });

    // Close mobile menu on click of navigation links
    document.querySelectorAll('#nav-list a').forEach(link => {
      link.addEventListener('click', () => {
        navList.classList.remove('active');
      });
    });

    // Dynamic Copyright Year
    document.getElementById('year').textContent = new Date().getFullYear();
