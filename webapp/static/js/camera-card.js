// Camera Card Component JavaScript
// From Uiverse.io by Smit-Prajapati

document.addEventListener('DOMContentLoaded', function() {
    // Initialize camera card interactions
    initializeCameraCard();
});

function initializeCameraCard() {
    // Add click event listeners for social buttons
    const socialButtons = document.querySelectorAll('.camera-social-button');
    
    socialButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the social platform from the button
            const platform = this.getAttribute('data-platform') || 'social';
            
            // Handle different social platforms
            switch(platform) {
                case 'instagram':
                    handleInstagramClick();
                    break;
                case 'twitter':
                    handleTwitterClick();
                    break;
                case 'discord':
                    handleDiscordClick();
                    break;
                default:
                    handleSocialClick();
            }
        });
    });
    
    // Add click event listener for view more button
    const viewMoreButton = document.querySelector('.camera-view-more-button');
    if (viewMoreButton) {
        viewMoreButton.addEventListener('click', function(e) {
            e.preventDefault();
            handleViewMoreClick();
        });
    }
    
    // Add hover effects for enhanced interactivity
    const cameraParent = document.querySelector('.camera-parent');
    if (cameraParent) {
        cameraParent.addEventListener('mouseenter', function() {
            this.classList.add('camera-hover-active');
        });
        
        cameraParent.addEventListener('mouseleave', function() {
            this.classList.remove('camera-hover-active');
        });
    }
}

function handleInstagramClick() {
    console.log('Instagram clicked');
    // Add your Instagram functionality here
    // For example: window.open('https://instagram.com/yourprofile', '_blank');
}

function handleTwitterClick() {
    console.log('Twitter clicked');
    // Add your Twitter functionality here
    // For example: window.open('https://twitter.com/yourprofile', '_blank');
}

function handleDiscordClick() {
    console.log('Discord clicked');
    // Add your Discord functionality here
    // For example: window.open('https://discord.gg/yourserver', '_blank');
}

function handleSocialClick() {
    console.log('Social button clicked');
    // Default social button functionality
}

function handleViewMoreClick() {
    console.log('View more clicked');
    // Add your view more functionality here
    // For example: window.location.href = '/more-details';
}

// Optional: Add animation on page load
function animateCameraCardOnLoad() {
    const cameraCard = document.querySelector('.camera-card');
    if (cameraCard) {
        cameraCard.style.opacity = '0';
        cameraCard.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            cameraCard.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            cameraCard.style.opacity = '1';
            cameraCard.style.transform = 'translateY(0)';
        }, 300);
    }
}

// Call animation on load
window.addEventListener('load', animateCameraCardOnLoad); 