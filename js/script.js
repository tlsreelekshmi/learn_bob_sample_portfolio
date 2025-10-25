/**
 * Main JavaScript file for Portfolio Website
 * This file contains all the interactive functionality for the website
 * JavaScript is used to create dynamic and interactive web pages
 */

// Wait for the DOM to be fully loaded before executing any JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // ===== MOBILE NAVIGATION TOGGLE =====
    // This function handles the mobile navigation menu toggle
    setupMobileNavigation();
    
    // ===== FORM VALIDATION =====
    // This function sets up form validation for the contact form
    setupFormValidation();
    
    // ===== SCROLL ANIMATIONS =====
    // This function adds animations when scrolling
    setupScrollAnimations();
});

/**
 * Sets up the mobile navigation menu toggle functionality
 * This allows the navigation menu to be toggled on mobile devices
 */
function setupMobileNavigation() {
    // Get the menu toggle button and the navigation element
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    
    // Add click event listener to the menu toggle button
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            // Toggle the 'active' class on the navigation element
            nav.classList.toggle('active');
            
            // Toggle the 'open' class on the menu toggle button
            menuToggle.classList.toggle('open');
            
            // Change the appearance of the hamburger icon when clicked
            const spans = menuToggle.querySelectorAll('span');
            if (menuToggle.classList.contains('open')) {
                // Transform the hamburger icon into an X
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                // Revert back to hamburger icon
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
}

/**
 * Sets up form validation for the contact form
 * This ensures that the user enters valid information before submitting the form
 */
function setupFormValidation() {
    // Get the contact form element
    const contactForm = document.getElementById('contactForm');
    
    // If the contact form exists on the current page
    if (contactForm) {
        // Add submit event listener to the form
        contactForm.addEventListener('submit', function(event) {
            // Prevent the form from submitting by default
            event.preventDefault();
            
            // Get form input values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Initialize a variable to track if the form is valid
            let isValid = true;
            
            // Validate name (must not be empty)
            if (name === '') {
                showError('nameError', 'Please enter your name');
                isValid = false;
            } else {
                hideError('nameError');
            }
            
            // Validate email (must be a valid email format)
            if (email === '') {
                showError('emailError', 'Please enter your email');
                isValid = false;
            } else if (!isValidEmail(email)) {
                showError('emailError', 'Please enter a valid email address');
                isValid = false;
            } else {
                hideError('emailError');
            }
            
            // Validate subject (must not be empty)
            if (subject === '') {
                showError('subjectError', 'Please enter a subject');
                isValid = false;
            } else {
                hideError('subjectError');
            }
            
            // Validate message (must not be empty and have minimum length)
            if (message === '') {
                showError('messageError', 'Please enter your message');
                isValid = false;
            } else if (message.length < 10) {
                showError('messageError', 'Your message must be at least 10 characters long');
                isValid = false;
            } else {
                hideError('messageError');
            }
            
            // If the form is valid, show a success message
            if (isValid) {
                // In a real application, you would send the form data to a server here
                alert('Thank you for your message! I will get back to you soon.');
                contactForm.reset(); // Reset the form after successful submission
            }
        });
    }
}

/**
 * Shows an error message for a form field
 * @param {string} id - The ID of the error message element
 * @param {string} message - The error message to display
 */
function showError(id, message) {
    const errorElement = document.getElementById(id);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

/**
 * Hides an error message for a form field
 * @param {string} id - The ID of the error message element
 */
function hideError(id) {
    const errorElement = document.getElementById(id);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

/**
 * Validates an email address format
 * @param {string} email - The email address to validate
 * @returns {boolean} - True if the email is valid, false otherwise
 */
function isValidEmail(email) {
    // Regular expression for basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Sets up animations for elements when scrolling
 * This adds visual interest to the page as the user scrolls
 */
function setupScrollAnimations() {
    // Get all sections that should be animated
    const sections = document.querySelectorAll('section');
    
    // Function to check if an element is in the viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 &&
            rect.bottom >= 0
        );
    }
    
    // Function to handle scroll events
    function handleScroll() {
        sections.forEach(section => {
            if (isInViewport(section) && !section.classList.contains('animated')) {
                section.classList.add('animated');
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Initialize sections with pre-animation styles
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);
    
    // Trigger once on page load to animate elements already in view
    handleScroll();
}

// Made with Bob
