// Voice Agent Fix Script
// This script ensures the ElevenLabs voice widget works properly

console.log('Voice Agent Fix Script Loading...');

// Wait for page to load
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing voice fix...');
    initializeVoiceFix();
});

// Also run after a delay to ensure ElevenLabs script has loaded
setTimeout(initializeVoiceFix, 3000);
setTimeout(initializeVoiceFix, 5000);

function initializeVoiceFix() {
    console.log('Running voice fix...');
    
    const convaiWidget = document.querySelector('elevenlabs-convai');
    
    if (convaiWidget) {
        console.log('ElevenLabs widget found!');
        
        // Force the widget to be visible and properly positioned
        convaiWidget.style.setProperty('position', 'fixed', 'important');
        convaiWidget.style.setProperty('bottom', '20px', 'important');
        convaiWidget.style.setProperty('right', '20px', 'important');
        convaiWidget.style.setProperty('z-index', '10000', 'important');
        convaiWidget.style.setProperty('display', 'block', 'important');
        convaiWidget.style.setProperty('opacity', '1', 'important');
        convaiWidget.style.setProperty('visibility', 'visible', 'important');
        convaiWidget.style.setProperty('pointer-events', 'auto', 'important');
        
        // Add a mutation observer to prevent the widget from being hidden
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
                    // Re-apply our styles if they get overridden
                    convaiWidget.style.setProperty('display', 'block', 'important');
                    convaiWidget.style.setProperty('opacity', '1', 'important');
                    convaiWidget.style.setProperty('visibility', 'visible', 'important');
                    convaiWidget.style.setProperty('pointer-events', 'auto', 'important');
                }
            });
        });
        
        observer.observe(convaiWidget, {
            attributes: true,
            attributeFilter: ['style']
        });
        
        // Add click event to ensure it's interactive
        convaiWidget.addEventListener('click', function(e) {
            console.log('Voice widget clicked!', e);
            // Let the ElevenLabs widget handle the rest
        });
        
        console.log('Voice widget is now properly configured and should be clickable!');
        
        // Show success notification
        showVoiceNotification('🎤 Voice AI is ready! Click the green widget to start talking.', '#10b981');
        
    } else {
        console.log('ElevenLabs widget not found, will retry...');
        // Retry after a delay
        setTimeout(initializeVoiceFix, 2000);
    }
}

// Enhanced toggle function
function toggleVoiceAgent() {
    console.log('Toggle voice agent called');
    
    const convaiWidget = document.querySelector('elevenlabs-convai');
    const voiceBtn = document.querySelector('.btn-voice');
    
    if (convaiWidget) {
        // Make sure it's visible and clickable
        convaiWidget.style.setProperty('position', 'fixed', 'important');
        convaiWidget.style.setProperty('bottom', '20px', 'important');
        convaiWidget.style.setProperty('right', '20px', 'important');
        convaiWidget.style.setProperty('z-index', '10000', 'important');
        convaiWidget.style.setProperty('display', 'block', 'important');
        convaiWidget.style.setProperty('opacity', '1', 'important');
        convaiWidget.style.setProperty('visibility', 'visible', 'important');
        convaiWidget.style.setProperty('pointer-events', 'auto', 'important');
        
        if (voiceBtn) {
            voiceBtn.innerHTML = '<i class="fas fa-microphone-slash"></i><span>Voice Active</span>';
            voiceBtn.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
        }
        
        // Try to trigger the widget programmatically
        setTimeout(() => {
            try {
                // Try different methods to activate the widget
                if (convaiWidget.shadowRoot) {
                    const button = convaiWidget.shadowRoot.querySelector('button');
                    if (button) {
                        button.click();
                        console.log('Clicked shadow root button');
                    }
                } else {
                    // Try clicking the widget itself
                    convaiWidget.click();
                    console.log('Clicked widget directly');
                }
            } catch (e) {
                console.log('Auto-activation not supported:', e);
            }
        }, 500);
        
        showVoiceNotification('🎤 Voice AI activated! Click the green widget in the bottom-right corner to start talking.', '#10b981');
        
    } else {
        showVoiceNotification('⚠️ Voice AI is still loading... Please wait a moment and try again.', '#f59e0b');
        
        // Retry after delay
        setTimeout(() => {
            const widget = document.querySelector('elevenlabs-convai');
            if (widget) {
                toggleVoiceAgent();
            } else {
                showVoiceNotification('❌ Voice AI failed to load. Please refresh the page.', '#ef4444');
            }
        }, 3000);
    }
}

// Show voice notification
function showVoiceNotification(message, color) {
    // Remove any existing notifications
    const existingNotification = document.querySelector('.voice-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'voice-notification';
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${color};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10001;
        font-family: Inter, sans-serif;
        font-weight: 500;
        max-width: 300px;
        animation: slideInRight 0.3s ease;
    `;
    notification.innerHTML = message;
    
    document.body.appendChild(notification);
    
    // Remove notification after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Override the global toggleVoiceAgent function
window.toggleVoiceAgent = toggleVoiceAgent;

console.log('Voice Agent Fix Script Loaded Successfully!');