function changeTheme(category, btn) {
    document.body.classList.remove('theme-all', 'theme-blue', 'theme-red', 'theme-devsecops');
    document.body.classList.add('theme-' + category);

    const buttons = document.querySelectorAll('.btn-filter');
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

async function loadLiveNews() {
    const newsContainer = document.getElementById('news-container');
    if (!newsContainer) return; 

    try {
        // This fetches the JSON file created by your GitHub Action every day
        const response = await fetch('./news.json');
        if (!response.ok) throw new Error("No news data found yet.");
        const data = await response.json();

        newsContainer.innerHTML = ''; 

        data.forEach(item => {
            const card = document.createElement('a');
            card.href = item.link;
            card.target = "_blank";
            card.className = "project-card writeup-item show"; 
            card.style.display = "block";

            card.innerHTML = `
                <span class="status badge-progress">Threat Intel</span>
                <h4>${item.title}</h4>
                <p>${item.description}</p>
                <div class="repo-link"><i class="fas fa-external-link-alt"></i> View Intelligence</div>
            `;
            newsContainer.appendChild(card);
        });
    } catch (error) {
        newsContainer.innerHTML = '<p>No live news available. Check back later.</p>';
    }
}

document.addEventListener('DOMContentLoaded', loadLiveNews);
