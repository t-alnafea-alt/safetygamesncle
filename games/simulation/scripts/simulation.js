// Simulation Games JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const arBtn = document.getElementById('ar-btn');
    const enBtn = document.getElementById('en-btn');
    const gameCards = document.querySelectorAll('.game-card');
    
    // Set up event listeners
    function setupEventListeners() {
        // Language switcher
        arBtn.addEventListener('click', function() {
            document.body.classList.remove('english');
            arBtn.classList.add('active');
            enBtn.classList.remove('active');
        });
        
        enBtn.addEventListener('click', function() {
            document.body.classList.add('english');
            enBtn.classList.add('active');
            arBtn.classList.remove('active');
        });
        
        // Game cards hover effect
        gameCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px)';
                this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.1)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
            });
        });
    }
    
    // Initialize
    function init() {
        setupEventListeners();
        
        // Check if there's a language preference stored
        const language = localStorage.getItem('language');
        if (language === 'english') {
            document.body.classList.add('english');
            enBtn.classList.add('active');
            arBtn.classList.remove('active');
        }
    }
    
    // Initialize the page
    init();
});

// This is a placeholder for the simulation games functionality
// Each specific simulation game will have its own JavaScript file
// For example: fire-extinguisher.js, road-crossing.js, etc.

// Common simulation functions that can be used by all simulation games
const SimulationHelper = {
    // Track user progress
    trackProgress: function(gameId, stage) {
        // Store progress in localStorage
        const progressKey = `simulation_${gameId}_progress`;
        localStorage.setItem(progressKey, stage);
    },
    
    // Get user progress
    getProgress: function(gameId) {
        const progressKey = `simulation_${gameId}_progress`;
        return localStorage.getItem(progressKey) || 0;
    },
    
    // Generate completion certificate
    generateCertificate: function(gameId, userName) {
        // This would generate a certificate for the user
        // For now, it's just a placeholder
        console.log(`Certificate generated for ${userName} for completing ${gameId} simulation`);
        
        // In a real implementation, this would create a downloadable certificate
        // or display a certificate on screen
    },
    
    // Play character audio
    playCharacterAudio: function(character, audioKey) {
        // This would play audio from the selected character
        // For now, it's just a placeholder
        console.log(`Playing ${audioKey} audio from ${character} character`);
        
        // In a real implementation, this would play an audio file
        // const audio = new Audio(`../../assets/audio/characters/${character}/${audioKey}.mp3`);
        // audio.play();
    },
    
    // Show feedback message
    showFeedback: function(message, type) {
        // Create feedback element
        const feedback = document.createElement('div');
        feedback.className = `feedback ${type}`;
        feedback.textContent = message;
        
        // Add to document
        document.body.appendChild(feedback);
        
        // Remove after 3 seconds
        setTimeout(() => {
            feedback.classList.add('fade-out');
            setTimeout(() => {
                document.body.removeChild(feedback);
            }, 500);
        }, 3000);
    }
};