document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle
    const themeBtn = document.getElementById('theme-toggle');
    const html = document.documentElement;
    let isDark = true;

    themeBtn.addEventListener('click', () => {
        isDark = !isDark;
        if (isDark) {
            html.removeAttribute('data-theme');
            themeBtn.textContent = 'Light Mode';
        } else {
            html.setAttribute('data-theme', 'light');
            themeBtn.textContent = 'Dark Mode';
        }
    });

    // Smooth Scroll (Additional support for older browsers if needed, though CSS does most)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Stock Chart Animation Code Removed

});
