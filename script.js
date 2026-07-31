// script.js

// Importing necessary libraries
// GSAP for animations
// AOS for scroll animations
// Canvas Confetti for celebration effects

// Function to initialize the loading screen
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    loadingScreen.style.display = 'flex';
    
    // Simulate loading process
    setTimeout(() => {
        loadingScreen.style.opacity = 0;
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 3000); // Adjust loading time as needed
}

// Function to play music
function playMusic() {
    const music = document.getElementById('background-music');
    music.play();
}

// Function to handle the timeline updates
function updateTimeline() {
    // Logic to update the timeline based on user-defined events
}

// Function to update the time together counter
function updateTimeTogether(anniversaryDate) {
    const now = new Date();
    const anniversary = new Date(anniversaryDate);
    const diff = now - anniversary;

    const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
    const months = Math.floor((diff % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));
    const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    document.getElementById('years').innerText = years;
    document.getElementById('months').innerText = months;
    document.getElementById('days').innerText = days;
    document.getElementById('hours').innerText = hours;
    document.getElementById('minutes').innerText = minutes;
    document.getElementById('seconds').innerText = seconds;
}

// Function to trigger the surprise gift animation
function triggerSurprise() {
    // Logic for gift box animation and confetti
}

// Initialize the loading screen on page load
window.onload = initLoadingScreen;

// Event listeners for user interactions
const playMusicButton = document.getElementById('play-music');
if (playMusicButton) {
    playMusicButton.addEventListener('click', playMusic);
}

const surpriseButton = document.getElementById('open-gift');
if (surpriseButton) {
    surpriseButton.addEventListener('click', triggerSurprise);
}
const text="You are my today, my tomorrow and my forever ❤️";

let i=0;

function typing(){

if(i<text.length){

document.querySelector(".typing").innerHTML+=text.charAt(i);

i++;

setTimeout(typing,60);

}

}

typing();document
.querySelector("#open-card")
.addEventListener("click",()=>{

document.querySelector(".letter")
.classList.add("show");

document
.querySelector("#love-letter")
.scrollIntoView({
behavior:"smooth"
});

});document.addEventListener("mousemove",e=>{

const s=document.createElement("span");

s.className="sparkle";

s.style.left=e.pageX+"px";

s.style.top=e.pageY+"px";

document.body.appendChild(s);

setTimeout(()=>{

s.remove();

},700);

});gsap.from(".hero-content h1",{

y:120,

opacity:0,

duration:1.5

});

gsap.from(".hero-content h2",{

y:80,

opacity:0,

duration:1.5,

delay:.3

});

gsap.from(".typing",{

opacity:0,

duration:2,

delay:1

});

gsap.from(".hero-buttons button",{

scale:0,

opacity:0,

stagger:.2,

delay:1.4

});const music=document.getElementById("background-music");

document.getElementById("play-music").onclick=()=>{

music.volume=0;

music.play();

let vol=0;

const fade=setInterval(()=>{

vol+=0.05;

music.volume=vol;

if(vol>=1) clearInterval(fade);

},150);

};