// Simple navigation system
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('section').forEach(section => {
        section.style.display = '';

    });

    // Show the requested section
    if (document.getElementById(sectionId)) {
        document.getElementById(sectionId).style.display = 'block';
    } else {
        // Default to home if not found
        document.getElementById('home').style.display = 'block';
    }

    // Scroll to top
    window.scrollTo(0, 0);
}


// Initialize with home section
window.onload = function() {
    showSection('home');
};

// Add some interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.card-hover');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});