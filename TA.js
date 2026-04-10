
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = '#ffffff';
        navbar.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
    } else {
        navbar.style.backgroundColor = '#f0f3ff';
        navbar.style.boxShadow = 'none';
    }
});

// يمكنك إضافة كود هنا لفتح قائمة الجوال (Hamburger Menu)