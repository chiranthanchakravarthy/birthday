 // Reasons database
 const reasons = [
    { 
        text: "Akka...En gotta...Iru first wish madtini akka many many happy returns of the day kane ist varsha wish madbeku anta madta idde ee year nan manasinda wish madta idini nodu..matte party jora ivattu..😁hengo idde iga nodu ist close adu nin tamma agi...en gott ene nan life alli special persons swalpa jana aste irodu adralli neen nan favorite person.. nin bagge yaradru nan hatra kelidre math adkonde irtini ast ide..😅  💖", 
        emoji: "🌟",
        gif: "gif1.gif"
    },
    { 
        text: "Tumba kammi time olle friend and akka agidiya adakke nanu greatful agi idini sumar sala bejar ago tara msg hakidini adakke sorry kane..iga bybeda idakke 😂.Eee year inda nin life alli neen ankond irodu ella ago tara agli..Nin dream come true agli..gotilla nan est varsha nin jote hige irtini anta yke andre nan ankolode ondu life alli inn eno agutte don't worry kone tanka irtini...And ivattu nan ebrige thanks heltini ondu lawyer ge innond nin thangi ge..yke gotta lawyer antu nan band aga ella chanda nodkond idare and nin thangi gu ond thanks enakke anta nangu gotilla helbeku anstu helde 😅 🌸 ", 
        emoji: "💗",
        gif: "gif2.gif"
    },
    { 
        text: "Nand onde manifestation irodu neen nan swanta akka agi irbeku. nin jote tumba time spend madbeku yavaglu nin jote ne irbeku anta id sumar sala nin hatra ne helidni matte helta idini anta enu ankolbeda ayyta😁 ene annu ninna golhoikolakke eno ond tara khushi agutte... neen adakke in enara ond helirtiya...nanna talege shoot hakakke vadakke matra baralla nin hatra nanu...😒✨ ", 
        emoji: "💕",
        gif: "gif1.gif"
    },
    { 
        text: "Ide tara yavaglu kush kushi yagi iruu nin life alli bari happiness ee fill agi irlii..amele id yavdu chatgpt du alla kanamma id ella mansu inda helta irodu chatgpt era mugithuu...iste iddiddu helakke helodadre innu helbodu beda.. Eee boring maathu en keltiya bidu nand iddidde....once again happy birthday kane akkaayyaaa...... 🥳 ", 
        emoji: "🌟",
        gif: "gif2.gif"
    }
];

// State management
let currentReasonIndex = 0;
const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');
let isTransitioning = false;

// Music state management
const music = document.getElementById('bg-music');

// Handle music on load
window.addEventListener('load', () => {
    const savedTime = localStorage.getItem('music_current_time');
    if (savedTime && music) {
        music.currentTime = parseFloat(savedTime);
    }
    
    if (music) {
        music.play().catch(() => console.log("Waiting for interaction"));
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

function saveMusicTime() {
    if (music) {
        localStorage.setItem('music_current_time', music.currentTime);
    }
}

// Create reason card with gif
function createReasonCard(reason) {
    const card = document.createElement('div');
    card.className = 'reason-card';
    
    const text = document.createElement('div');
    text.className = 'reason-text';
    text.innerHTML = `${reason.emoji} ${reason.text}`;
    
    const gifOverlay = document.createElement('div');
    gifOverlay.className = 'gif-overlay';
    gifOverlay.innerHTML = `<img src="${reason.gif}" alt="Friendship Memory">`;
    
    card.appendChild(text);
    card.appendChild(gifOverlay);
    
    gsap.from(card, {
        opacity: 0,
        y: 50,
        duration: 0.5,
        ease: "back.out"
    });

    return card;
}

// Display new reason
function displayNewReason() {
    if (isTransitioning) return;
    isTransitioning = true;

    if (currentReasonIndex < reasons.length) {
        const card = createReasonCard(reasons[currentReasonIndex]);
        reasonsContainer.appendChild(card);
        
        // Update counter
        reasonCounter.textContent = `Reason ${currentReasonIndex + 1} of ${reasons.length}`;
        
        currentReasonIndex++;

        // Check if we should transform the button
        if (currentReasonIndex === reasons.length) {
            gsap.to(shuffleButton, {
                scale: 1.1,
                duration: 0.5,
                ease: "elastic.out",
                onComplete: () => {
                    shuffleButton.textContent = "Enter Our Storylane 💫";
                    shuffleButton.classList.add('story-mode');
                    shuffleButton.addEventListener('click', () => {
                        saveMusicTime();
                        gsap.to('body', {
                            opacity: 0,
                            duration: 1,
                            onComplete: () => {
                                window.location.href = 'last.html'; // Replace with the actual URL of the next page
                            }
                        });
                    });
                }
            });
        }

        // Create floating elements
        createFloatingElement();
        
        setTimeout(() => {
            isTransitioning = false;
        }, 500);
    } else {
        // Handle navigation or other logic
        window.location.href = "#storylane";
    }
}

// Initialize button click
shuffleButton.addEventListener('click', () => {
    if (music && music.paused) {
        music.play().catch(error => console.log("Audio play failed on interaction:", error));
    }
    gsap.to(shuffleButton, {
        scale: 0.9,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });
    displayNewReason();
});

// Floating elements function (same as before)
function createFloatingElement() {
    const elements = ['🌸', '✨', '💖', '🦋', '⭐'];
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = Math.random() * window.innerWidth + 'px';
    element.style.top = Math.random() * window.innerHeight + 'px';
    element.style.fontSize = (Math.random() * 20 + 10) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        duration: Math.random() * 10 + 10,
        opacity: 0,
        onComplete: () => element.remove()
    });
}

// Custom cursor (same as before)
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX - 15,
        y: e.clientY - 15,
        duration: 0.2
    });
});

// Create initial floating elements
setInterval(createFloatingElement, 2000);