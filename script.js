/**
 * @function changeTheme
 * @description Changes the website color scheme based on category selection
 * @param {string} category - 'all', 'blue', 'red', or 'devsecops'
 * @param {HTMLElement} btn - The button clicked
 */
function changeTheme(category, btn) {
    // 1. Update Theme Class on Body
    // We remove all possible theme classes first to avoid conflicts
    document.body.classList.remove('theme-all', 'theme-blue', 'theme-red', 'theme-devsecops');
    document.body.classList.add('theme-' + category);

    // 2. Update Button Styling (Active State)
    const buttons = document.querySelectorAll('.btn-filter');
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // 3. Filter Writeups Logic
    const items = document.querySelectorAll('.writeup-item');
    
    items.forEach(item => {
        // Reset visibility
        item.classList.remove('show');
        
        if (category === 'all') {
            item.classList.add('show');
        } else if (item.classList.contains(category)) {
            item.classList.add('show');
        }
    });

    // 4. Visual feedback: Change section titles slightly if needed (optional)
    console.log(`Theme switched to: ${category}`);
}

// Initialize on load
document.addEventListener("DOMContentLoaded", () => {
    // Ensure "All" is active and theme is set correctly on startup
    const allBtn = document.querySelector('.btn-filter');
    if(allBtn) allBtn.click();
});
