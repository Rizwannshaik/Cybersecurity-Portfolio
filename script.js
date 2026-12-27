/**
 * @function changeTheme
 * @description Changes the website color scheme and syncs it across all pages via localStorage
 */
function changeTheme(category, btn) {
    localStorage.setItem('selectedTheme', category);
    applyThemeToPage(category);

    // Update button active state on current page
    const buttons = document.querySelectorAll('.btn-filter');
    buttons.forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
}

function applyThemeToPage(category) {
    document.body.classList.remove('theme-all', 'theme-blue', 'theme-red', 'theme-devsecops');
    document.body.classList.add('theme-' + category);
}

/**
 * @function filterWriteups
 * @description Shows only items matching the selected theme
 */
function filterWriteups(category) {
    const items = document.querySelectorAll('.writeup-item');
    items.forEach(item => {
        if (category === 'all') {
            item.classList.add('show');
        } else if (item.classList.contains(category)) {
            item.classList.add('show');
        } else {
            item.classList.remove('show');
        }
    });
}

// --- MATRIX RAIN ENGINE ---
const canvas = document.getElementById('matrixCanvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height, columns;
    const fontSize = 16;
    let drops = [];

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        columns = Math.floor(width / fontSize);
        drops = Array(columns).fill(0);
    }

    function draw() {
        // Use the current theme color for the rain effect!
        const color = getComputedStyle(document.body).getPropertyValue('--primary');
        ctx.fillStyle = 'rgba(10, 15, 26, 0.1)'; // Dark fade to create trails
        ctx.fillRect(0, 0, width, height);
        
        ctx.fillStyle = color;
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            // Random binary character (0 or 1) for that hacker look
            const text = Math.floor(Math.random() * 2);
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    window.addEventListener('resize', resize);
    resize();
    setInterval(draw, 33);
}

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem('selectedTheme') || 'all';
    applyThemeToPage(savedTheme);
});
