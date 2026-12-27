/**
 * @function changeTheme
 * @description Changes color scheme on current page AND saves it so other pages match
 */
function changeTheme(category, btn) {
    // 1. Save choice to localStorage so other pages can see it
    localStorage.setItem('selectedTheme', category);

    // 2. Apply theme to the current page immediately
    applyThemeToPage(category);

    // 3. Update button styling (Visual Feedback)
    const buttons = document.querySelectorAll('.btn-filter');
    buttons.forEach(b => b.classList.remove('active'));
    if(btn) btn.classList.add('active');
}

/**
 * @function applyThemeToPage
 * @description Reads the saved theme and applies it to the body
 */
function applyThemeToPage(category) {
    document.body.classList.remove('theme-all', 'theme-blue', 'theme-red', 'theme-devsecops');
    document.body.classList.add('theme-' + category);

    // Update active button state if it exists on this page
    const activeButton = document.querySelector(`.btn-filter[onclick*="'${category}'"]`);
    if (activeButton) {
        document.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('active'));
        activeButton.classList.add('active');
    }
}

/**
 * @function loadNewsFeed
 * @description Fetches live news for the News page
 */
async function loadLiveNews() {
    const newsContainer = document.getElementById('news-container');
    if (!newsContainer) return; 

    try {
        // Fetching from a free RSS to JSON converter
        const response = await fetch('https://api.rss2json.com/v1/api.json?rss_url=https://thehackernews.com/feed/');
        const data = await response.json();

        newsContainer.innerHTML = ''; 

        data.items.forEach(item => {
            const article = document.createElement('a');
            article.href = item.link;
            article.target = "_blank";
            article.className = "project-card writeup-item show"; // Use card style
            article.style.display = "block";

            article.innerHTML = `
                <span class="status badge-progress">Live Alert</span>
                <h4>${item.title}</h4>
                <p>${item.description.substring(0, 120)}...</p>
                <div class="repo-link"><i class="fas fa-external-link-alt"></i> Read Report</div>
            `;
            newsContainer.appendChild(article);
        });
    } catch (error) {
        newsContainer.innerHTML = "<p>Error loading intel feed.</p>";
    }
}

/**
 * @function filterWriteups
 * @description Filters the investigations on the writeups page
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

// INITIALIZATION: Runs when any page loads
document.addEventListener("DOMContentLoaded", () => {
    // 1. Load the saved theme immediately to prevent "color flickering"
    const savedTheme = localStorage.getItem('selectedTheme') || 'all';
    applyThemeToPage(savedTheme);

    // 2. If we are on the news page, load the news
    if (document.getElementById('news-container')) {
        loadLiveNews();
    }
});
