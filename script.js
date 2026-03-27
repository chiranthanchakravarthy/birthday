// Cursor following effect
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Typing effect for greeting
const greetingText = "Hey You Know What! You're the most adorable human i ever met! 💖";
const greetingElement = document.querySelector('.greeting');
let charIndex = 0;

function typeGreeting() {
    if (charIndex < greetingText.length) {
        greetingElement.textContent += greetingText.charAt(charIndex);
        charIndex++;
        setTimeout(typeGreeting, 100);
    }
}

// Create floating elements
const floatingElements = ['💖', '✨', '🌸', '💫', '💕'];
function createFloating() {
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = floatingElements[Math.floor(Math.random() * floatingElements.length)];
    element.style.left = Math.random() * 100 + 'vw';
    element.style.top = Math.random() * 100 + 'vh';
    element.style.fontSize = (Math.random() * 20 + 20) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        x: Math.random() * 100 - 50,
        rotation: Math.random() * 360,
        duration: Math.random() * 5 + 5,
        opacity: 1,
        ease: "none",
        onComplete: () => element.remove()
    });
}

// Initialize animations
window.addEventListener('load', () => {
    // Title animation
    gsap.to('h1', {
        opacity: 1,
        duration: 1,
        y: 20,
        ease: "bounce.out"
    });

    // Button animation
    gsap.to('.cta-button', {
        opacity: 1,
        duration: 1,
        y: -20,
        ease: "back.out"
    });

    // Start typing effect
    typeGreeting();

    // Create floating elements periodically
    setInterval(createFloating, 1000);
});

// Music state management
const music = document.getElementById('bg-music');

// Handle music on load
window.addEventListener('load', () => {
    // For the first page, always start from the beginning as requested
    if (music) {
        music.currentTime = 0; 
        localStorage.setItem('music_current_time', 0);
        
        music.play().catch(() => {
            console.log("Autoplay blocked, waiting for interaction");
        });
    }

    // Periodically save music time
    setInterval(() => {
        if (music && !music.paused) {
            localStorage.setItem('music_current_time', music.currentTime);
        }
    }, 1000);
});

// Start music on first interaction
const startMusic = () => {
    if (music && music.paused) {
        music.play().catch(error => console.log("Audio play failed:", error));
    }
    document.removeEventListener('click', startMusic);
    document.removeEventListener('touchstart', startMusic);
};

document.addEventListener('click', startMusic);
document.addEventListener('touchstart', startMusic);

// Save music time before navigating
function saveMusicTime() {
    if (music) {
        localStorage.setItem('music_current_time', music.currentTime);
    }
}

// Hover effects
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('mouseenter', () => {
        gsap.to(button, {
            scale: 1.1,
            duration: 0.3
        });
    });

    button.addEventListener('mouseleave', () => {
        gsap.to(button, {
            scale: 1,
            duration: 0.3
        });
    });

    // Smooth page transition on click
    button.addEventListener('click', () => {
        saveMusicTime();
        gsap.to('body', {
            opacity: 0,
            duration: 1,
            onComplete: () => {
                window.location.href = 'cause.html';
            }
        });
    });
});