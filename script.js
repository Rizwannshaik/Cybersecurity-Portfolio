// Function to filter writeups
function filterSelection(category) {
    const items = document.getElementsByClassName("writeup-item");
    const buttons = document.getElementsByClassName("btn-filter");

    // Update active button styling
    for (let btn of buttons) {
        btn.classList.remove("active");
        if (btn.innerText.toLowerCase().includes(category.replace('blue', 'blue team').replace('red', 'offensive'))) {
            btn.classList.add("active");
        }
        // Special case for "All"
        if (category === 'all' && btn.innerText === 'All') btn.classList.add("active");
    }

    // Show/Hide items based on category
    for (let i = 0; i < items.length; i++) {
        items[i].classList.remove("show");
        if (category === "all") {
            items[i].classList.add("show");
        } else if (items[i].classList.contains(category)) {
            items[i].classList.add("show");
        }
    }
}

// Initialize the view with all items showing
document.addEventListener("DOMContentLoaded", function() {
    filterSelection('all');
});
