// Hover Card Component JavaScript
// From Uiverse.io by 00Kubi - Modified for Noticeboard

document.addEventListener('DOMContentLoaded', function() {
    // Initialize hover card interactions
    initializeHoverCard();
});

function initializeHoverCard() {
    // Add mouse move tracking for enhanced 3D effect
    const hoverCardContainer = document.querySelector('.hover-card-container');
    const hoverCard = document.querySelector('.hover-card');
    
    if (hoverCardContainer && hoverCard) {
        hoverCardContainer.addEventListener('mousemove', function(e) {
            const rect = hoverCardContainer.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            hoverCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        hoverCardContainer.addEventListener('mouseleave', function() {
            hoverCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
        });
    }
    
    // Add click event listeners for interactive elements
    const hoverCardElement = document.querySelector('.hover-card');
    if (hoverCardElement) {
        hoverCardElement.addEventListener('click', function() {
            handleHoverCardClick();
        });
    }
    
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            const focusedElement = document.activeElement;
            if (focusedElement && focusedElement.closest('.hover-card-container')) {
                e.preventDefault();
                handleHoverCardClick();
            }
        }
    });
}

function handleHoverCardClick() {
    console.log('Hover card clicked');
    // Add your click functionality here
    // For example: window.location.href = '/events';
}

// Optional: Add animation on page load
function animateHoverCardOnLoad() {
    const hoverCard = document.querySelector('.hover-card');
    if (hoverCard) {
        hoverCard.style.opacity = '0';
        hoverCard.style.transform = 'translateY(20px) scale(0.9)';
        
        setTimeout(() => {
            hoverCard.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            hoverCard.style.opacity = '1';
            hoverCard.style.transform = 'translateY(0) scale(1)';
        }, 300);
    }
}

// Call animation on load
window.addEventListener('load', animateHoverCardOnLoad);

// Add smooth transitions for all hover effects
function addSmoothTransitions() {
    const style = document.createElement('style');
    style.textContent = `
        .hover-card {
            transition: transform 0.3s ease, filter 0.3s ease, box-shadow 0.3s ease;
        }
        
        .hover-tracker:hover ~ .hover-card {
            transition: transform 0.125s ease-in-out, filter 0.3s ease;
        }
    `;
    document.head.appendChild(style);
}

// Initialize smooth transitions
document.addEventListener('DOMContentLoaded', addSmoothTransitions); 