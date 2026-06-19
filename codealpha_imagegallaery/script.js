// Get all necessary lightbox elements
const galleryGrid = document.getElementById('gallery-grid');
const overlay = document.getElementById('galleryOverlay');
const lightboxBox = document.getElementById('lightboxBox');
const lightboxImg = document.getElementById('lightboxImg');
const closeBtn = document.getElementById('closeLightbox');

// 1. Listen for clicks inside the gallery grid
galleryGrid.addEventListener('click', (event) => {
    // Check if what the user clicked is an image tag
    if (event.target.tagName === 'IMG') {
        const clickedImageSrc = event.target.src; // Grab image source URL
        
        // Pass the image path into the empty lightbox img tag
        lightboxImg.src = clickedImageSrc;
        
        // Add the '.show' classes to animate it open
        overlay.classList.add('show');
        lightboxBox.classList.add('show');
    }
});

// 2. Close function to hide the lightbox
const closeLightbox = () => {
    overlay.classList.remove('show');
    lightboxBox.classList.remove('show');
    setTimeout(() => { lightboxImg.src = ""; }, 400); // Clear image after animation resets
};

// Close when clicking the 'X' button
closeBtn.addEventListener('click', closeLightbox);

// Bonus: Close when clicking anywhere on the dark background overlay!
overlay.addEventListener('click', closeLightbox);

// ==========================================
// GALLERY FILTERING FUNCTIONALITY
// ==========================================

// Get all filter buttons and gallery items
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

// Loop through each button to add a click event listener
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        
        // 1. Manage Active Class Button Highlight
        // Remove 'active' class from the previous button
        document.querySelector('.filter-btn.active').classList.remove('active');
        // Add 'active' class to the newly clicked button
        button.classList.add('active');

        // 2. Filter the Images
        const selectedFilter = button.getAttribute('data-filter');

        galleryItems.forEach(item => {
            // Get the category value of the current image item
            const itemCategory = item.getAttribute('data-category');

            // If "All" is clicked, or if the item's category matches the button's filter
            if (selectedFilter === 'all' || selectedFilter === itemCategory) {
                // Show the item smoothly
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                // Hide the item smoothly
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300); // Matches the fading transition time
            }
        });
    });
});