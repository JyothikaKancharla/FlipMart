// Ensure the DOM is fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {
    // Select all navigation links in the header
    const navLinks = document.querySelectorAll('nav ul li a');
    // Select all main content sections
    const sections = document.querySelectorAll('main section');

    /**
     * Shows a specific section and updates the active navigation link.
     * @param {string} targetId - The ID of the section to show (e.g., '#home', '#women').
     */
    const showSection = (targetId) => {
        // Hide all sections by removing the 'active' class
        sections.forEach(section => {
            section.classList.remove('active');
        });

        // Remove the 'active' class from all navigation links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Find the target section using its ID
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            // If the target section exists, show it by adding the 'active' class
            targetSection.classList.add('active');
            // Find the corresponding navigation link and add the 'active' class to it
            const correspondingNavLink = document.querySelector(`nav ul li a[href="${targetId}"]`);
            if (correspondingNavLink) {
                correspondingNavLink.classList.add('active');
            }
        } else {
            // Log a warning if the target section is not found
            console.warn(`Section with ID ${targetId} not found. Falling back to #home.`);
            // Fallback: Show the home section if the target is invalid
            document.getElementById('home').classList.add('active');
            // Set the 'Home' navigation link as active
            document.querySelector('nav ul li a[href="#home"]').classList.add('active');
        }
    };

    // --- Initial Load and Navigation Handling ---

    // Check if the URL has a hash (e.g., #women) on page load
    const initialHash = window.location.hash;
    if (initialHash && document.querySelector(initialHash)) {
        // If a valid hash exists, show that section
        showSection(initialHash);
    } else {
        // Otherwise, default to showing the 'Home' section
        showSection('#home');
    }

    // Add click event listeners to all navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent the default anchor link behavior (page jump)
            const targetId = link.getAttribute('href'); // Get the href attribute (e.g., '#women')
            showSection(targetId); // Show the corresponding section
            // Update the URL hash without causing a full page reload, for history purposes
            history.pushState(null, '', targetId);
        });
    });

    // Listen for changes in the URL hash (e.g., when using browser back/forward buttons)
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash;
        if (hash) {
            // If there's a hash, show the corresponding section
            showSection(hash);
        } else {
            // If the hash is cleared (e.g., going back from a hashed URL), default to home
            showSection('#home');
        }
    });

    // --- Product Image Gallery Logic ---

    // Select all elements with the class 'product-gallery'
    const productGalleries = document.querySelectorAll('.product-gallery');

    productGalleries.forEach(gallery => {
        // Find the main product image associated with this gallery
        // It's the 'main-photo' class element within the same parent '.product' div
        const mainPhoto = gallery.closest('.product').querySelector('.main-photo');
        // Select all thumbnail images within the current gallery
        const thumbnails = gallery.querySelectorAll('img');

        // Set the first thumbnail as 'selected' by default for each product
        if (thumbnails.length > 0) {
            thumbnails[0].classList.add('selected');
        }

        // Add click event listeners to each thumbnail
        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', () => {
                // Update the main product photo's source (src) to the clicked thumbnail's src.
                // We replace '36x36' in the URL with '200x200' to get a higher resolution image
                // for the main display, assuming Unsplash provides these sizes.
                mainPhoto.src = thumbnail.src.replace('36x36', '200x200');

                // Remove the 'selected' class from all thumbnails in the current gallery
                thumbnails.forEach(thumb => thumb.classList.remove('selected'));
                // Add the 'selected' class to the currently clicked thumbnail
                thumbnail.classList.add('selected');
            });
        });
    });

    // --- Color Swatch Logic ---

    // Select all elements with the class 'color-swatch'
    const colorSwatches = document.querySelectorAll('.color-swatch');

    colorSwatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            // In a real e-commerce application, clicking a color swatch would typically:
            // 1. Change the main product image to reflect the selected color variant.
            //    This would require a more sophisticated data structure (e.g., an array of
            //    images per product, linked to color attributes).
            // 2. Potentially update other product details like SKU, price, or available sizes.
            // 3. Update the state of the product selection for adding to cart.

            // For this example, we'll provide visual feedback and log the selection to the console.

            // Find the parent '.product' div of the clicked swatch
            const productDiv = swatch.closest('.product');
            if (productDiv) {
                // Remove the 'selected' class from all color swatches within this product
                const siblingSwatches = productDiv.querySelectorAll('.color-swatch');
                siblingSwatches.forEach(s => s.classList.remove('selected'));
            }

            // Add the 'selected' class to the currently clicked swatch
            swatch.classList.add('selected');

            // Log the selected product name and color to the console
            const productName = swatch.closest('.product').querySelector('p').textContent;
            console.log(`Product: ${productName}, Color selected: ${swatch.title}`);
        });
    });
});
// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {  
    const links = document.querySelectorAll('nav ul li a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});