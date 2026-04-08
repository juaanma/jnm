document.addEventListener('DOMContentLoaded', () => {
    // ---- Theme Switcher Logic ----
    const themeButtons = document.querySelectorAll('.theme-btn');
    const body = document.body;

    // Load saved theme from localStorage if exists
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme) {
        body.className = `theme-${savedTheme}`;
        themeButtons.forEach(btn => {
            if(btn.dataset.color === savedTheme) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    themeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const color = button.dataset.color;
            
            // Remove active class from all buttons
            themeButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked
            button.classList.add('active');
            
            // Reassign classes on body carefully to just change theme
            body.className = `theme-${color}`;
            
            // Save preference
            localStorage.setItem('portfolio-theme', color);
        });
    });

    // ---- Scroll Status Logic ----
    const scrollProgress = document.getElementById('scroll-progress');
    const scrollPercentage = document.getElementById('scroll-percentage');

    window.addEventListener('scroll', () => {
        // Calculate scroll percentage
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        
        let scrolled = (scrollTop / scrollHeight) * 100;
        if (isNaN(scrolled)) scrolled = 0;
        
        // Update DOM
        scrollProgress.style.height = `${scrolled}%`;
        scrollPercentage.innerText = Math.round(scrolled);
    });

    // ---- Dark/Light Mode Logic ----
    const modeToggle = document.getElementById('mode-toggle');
    
    // Load saved mode
    const savedMode = localStorage.getItem('portfolio-mode');
    if (savedMode === 'light') {
        body.classList.add('light-mode');
    }

    modeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        if (body.classList.contains('light-mode')) {
            localStorage.setItem('portfolio-mode', 'light');
        } else {
            localStorage.setItem('portfolio-mode', 'dark');
        }
    });

    // Initialize feather icons again just in case (already globally initialized in HTML, but good measure)
    if(typeof feather !== 'undefined') {
        feather.replace();
    }
});
