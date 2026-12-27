/**
 * @function changeTheme
 * @description Changes the website color scheme and filters writeups based on category selection
 */
function changeTheme(category, btn) {
    // 1. Update Theme Class on Body (The Engine)
    document.body.classList.remove('theme-all', 'theme-blue', 'theme-red', 'theme-devsecops');
    document.body.classList.add('theme-' + category);

    // 2. Update Button Styling (Visual Feedback)
    const buttons = document.querySelectorAll('.btn-filter');
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // 3. Filter Writeups Logic
    const items = document.querySelectorAll('.writeup-item');
    items.forEach(item => {
        item.classList.remove('show');
        if (category === 'all') {
            item.classList.add('show');
        } else if (item.classList.contains(category)) {
            item.classList.add('show');
        }
    });
}

// Initialize default view on load
document.addEventListener("DOMContentLoaded", () => {
    const firstBtn = document.querySelector('.btn-filter');
    if(firstBtn) firstBtn.click();
});
