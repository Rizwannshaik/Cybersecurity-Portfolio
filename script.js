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
/**
 * @function changeTheme
 * @description Changes the website theme and syncs it across pages using localStorage
 */
function changeTheme(category, btn) {
    // 1. Save choice to localStorage so other pages match!
    localStorage.setItem('selectedTheme', category);

    // 2. Apply theme immediately
    applyThemeToPage(category);

    // 3. Update button styling (Visual Feedback)
    const buttons = document.querySelectorAll('.btn-filter');
    buttons.forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
}

/**
 * @function applyThemeToPage
 * @description Reads the saved theme and applies it to the body
 */
function applyThemeToPage(category) {
    document.body.classList.remove('theme-all', 'theme-blue', 'theme-red', 'theme-devsecops');
    document.body.classList.add('theme-' + category);
}

/**
 * @function filterWriteups
 * @description Filters investigations on the writeups section
 */
function filterWriteups(category) {
    const items = document.querySelectorAll('.writeup-item');
    items.forEach(item => {
        item.classList.remove('show');
        if (category === 'all' || item.classList.contains(category)) {
            item.classList.add('show');
        }
    });
}

// Initialize when page loads
document.addEventListener("DOMContentLoaded", () => {
    // Load the saved theme from localStorage so it syncs between pages
    const savedTheme = localStorage.getItem('selectedTheme') || 'all';
    applyThemeToPage(savedTheme);
});

    function draw() {
        // Use the current theme's primary color for the rain!
        const color = getComputedStyle(document.body).getPropertyValue('--primary');
        ctx.fillStyle = 'rgba(11, 15, 26, 0.1)'; // Fade effect
        ctx.fillRect(0, 0, width, height);
        
        ctx.fillStyle = color; // Rain color follows theme!
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < drops.length; i++) {
            const text = Math.floor(Math.random() * 2); // Binary rain (0 and 1)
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

// --- THEME ENGINE (Syncs across all pages) ---
function changeTheme(category, btn) {
    localStorage.setItem('selectedTheme', category);
    applyThemeToPage(category);

    const buttons = document.querySelectorAll('.btn-filter');
    buttons.forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
}

function applyThemeToPage(category) {
    document.body.classList.remove('theme-all', 'theme-blue', 'theme-red', 'theme-devsecops');
    document.body.classList.add('theme-' + category);
}

// --- PAGINATION LOGIC (For Labs and Writeups) ---
function paginate(containerId, items, currentPage, itemsPerPage, callback) {
    const container = document.getElementById(containerId);
    if (!container || !items) return;

    container.innerHTML = '';
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedItems = items.slice(start, end);

    paginatedItems.forEach(item => {
        // This assumes item is an object with title, desc, link
        const card = document.createElement('div');
        card.className = 'project-card writeup-item show'; 
        card.style.display = 'block';
        card.innerHTML = `
            <span class="status">Active</span>
            <h4>${item.title}</h4>
            <p>${item.desc}</p>
            <div class="repo-link"><i class="fas fa-external-link-alt"></i> View Details</div>
        `;
        container.appendChild(card);
    });

    // Create Pagination UI
    const pageCount = Math.ceil(items.length / itemsPerPage);
    const paginationDiv = document.getElementById('pagination');
    if (paginationDiv) {
        paginationDiv.innerHTML = '';
        for (let i = 1; i <= pageCount; i++) {
            const btn = document.createElement('button');
            btn.innerText = i;
            btn.className = `page-num ${i === currentPage ? 'active' : ''}`;
            btn.onclick = () => callback(i);
            paginationDiv.appendChild(btn);
        }
    }
}

// --- NEWS FETCHING ---
async function loadLiveNews() {
    const newsContainer = document.getElementById('news-container');
    if (!newsContainer) return;
    try {
        const response = await fetch('https://api.rss2json.com/v1/api.json?rss_url=https://www.bleepingcomputer.com/feed/');
        const data = await response.json();
        newsContainer.innerHTML = '';
        data.items.slice(0, 6).forEach(item => {
            const card = document.createElement('a');
            card.href = item.link;
            card.target = "_blank";
            card.className = "project-card writeup-item show";
            card.style.display = "block";
            card.innerHTML = `<h4>${item.title}</h4><p>${item.description.substring(0, 100)}...</p>`;
            newsContainer.appendChild(card);
        });
    } catch (e) { newsContainer.innerHTML = "Failed to load intel."; }
}

document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem('selectedTheme') || 'all';
    applyThemeToPage(savedTheme);
    loadLiveNews();
});
