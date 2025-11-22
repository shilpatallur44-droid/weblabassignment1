// Smooth scroll effect for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Highlight active page in navigation
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
        link.style.backgroundColor = '#667eea';
    }
});

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        const formMessage = document.getElementById('formMessage');
        
        // Simple validation
        if (name && email && message) {
            formMessage.textContent = 'Thank you! Your message has been sent successfully.';
            formMessage.className = 'success';
            
            // Reset form
            contactForm.reset();
            
            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.textContent = '';
                formMessage.className = '';
            }, 5000);
        } else {
            formMessage.textContent = 'Please fill in all fields.';
            formMessage.style.backgroundColor = '#f8d7da';
            formMessage.style.color = '#721c24';
        }
    });
}

// Add animation on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.5s ease-in';
        }
    });
});

document.querySelectorAll('.resume-section, .biodata-card, .contact-item').forEach(el => {
    observer.observe(el);
});

// jQuery effects (if you want to use jQuery)
// Add this to your HTML before script.js: 
// <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>

// Uncomment below if using jQuery:
/*
$(document).ready(function() {
    // Fade in effect for sections
    $('.resume-section').hide().fadeIn(1000);
    
    // Hover effect for skills
    $('.skill').hover(
        function() {
            $(this).css('transform', 'scale(1.1)');
        },
        function() {
            $(this).css('transform', 'scale(1)');
        }
    );
    
    // Button click animation
    $('.btn').click(function() {
        $(this).addClass('pulse');
        setTimeout(() => {
            $(this).removeClass('pulse');
        }, 300);
    });
});
*/