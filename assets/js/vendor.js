/**
 * Pawsitive Strides LLC - Vendor & Main JavaScript
 * Description: Handles UI interactions and dynamic content fetching.
 * Pure Vanilla JavaScript, zero dependencies.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Sticky Header Scroll Effect
       ========================================================================== */
    const header = document.getElementById('site-header');
    
    const handleScroll = () => {
        // Add shadow and solid background when scrolling down
        if (window.scrollY > 50) {
            header.classList.add('is-sticky');
        } else {
            header.classList.remove('is-sticky');
        }
    };
    
    // Initial check on load
    handleScroll();
    
    // Listen for scroll events with passive flag for better performance
    window.addEventListener('scroll', handleScroll, { passive: true });

    /* ==========================================================================
       2. Mobile Navigation Toggle
       ========================================================================== */
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.getElementById('main-nav');
    
    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', () => {
            const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
            mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
            
            // Optional: prevent body scrolling when menu is open
            if (!isExpanded) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close menu when clicking a link
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    /* ==========================================================================
       3. Fetch Testimonials Dynamically
       ========================================================================== */
    const fetchTestimonials = async () => {
        const gridContainer = document.getElementById('testimonial-grid');
        if (!gridContainer) return;
        
        try {
            // Show loading state
            gridContainer.innerHTML = '<p class="loading-message">Loading client stories...</p>';
            
            // Fetch dummy data
            const response = await fetch('https://jsonplaceholder.typicode.com/comments?_limit=3');
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            
            const data = await response.json();
            
            // Clear loading
            gridContainer.innerHTML = '';
            
            // Map JSON placeholder data to our premium design
            data.forEach((comment) => {
                // Formatting data for realism
                const nameParts = comment.name.split(' ');
                const formattedName = nameParts.length > 1 
                    ? `${nameParts[0]} ${nameParts[1].charAt(0).toUpperCase()}.` 
                    : comment.name;
                
                // Truncate long bodies
                const bodyText = comment.body.length > 120 
                    ? comment.body.substring(0, 120) + '...' 
                    : comment.body;

                const card = document.createElement('article');
                card.className = 'testimonial-card';
                card.innerHTML = `
                    <p class="testimonial-quote">${bodyText}</p>
                    <div class="testimonial-author">
                        <h4>${formattedName}</h4>
                        <span class="verified-badge">✓ Verified Client</span>
                        <div class="rating-stars" aria-label="5 out of 5 stars">★★★★★</div>
                    </div>
                `;
                gridContainer.appendChild(card);
            });
            
        } catch (error) {
            console.error('Error fetching testimonials:', error);
            gridContainer.innerHTML = '<p class="loading-message">Unable to load testimonials at this moment. Please check back later.</p>';
        }
    };
    
    // Execute fetch
    fetchTestimonials();

    /* ==========================================================================
       4. FAQ Accordion Functionality
       ========================================================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const isExpanded = question.getAttribute('aria-expanded') === 'true';
            const answerId = question.getAttribute('aria-controls');
            const answer = document.getElementById(answerId);
            
            // Close all other accordions (Optional, but clean)
            document.querySelectorAll('.faq-question').forEach(q => {
                q.setAttribute('aria-expanded', 'false');
            });
            document.querySelectorAll('.faq-answer').forEach(a => {
                a.hidden = true;
            });
            
            // Toggle current
            if (!isExpanded) {
                question.setAttribute('aria-expanded', 'true');
                answer.hidden = false;
            }
        });
    });

    /* ==========================================================================
       5. Dynamic Footer Year
       ========================================================================== */
    const copyrightText = document.getElementById('copyright-text');
    if (copyrightText) {
        const currentYear = new Date().getFullYear();
        copyrightText.innerHTML = `&copy; ${currentYear} Pawsitive Strides LLC. All rights reserved.`;
    }

});
