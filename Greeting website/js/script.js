const nextBtn = document.getElementById("nextBtn");
const intro = document.querySelector(".intro");
const proposal = document.querySelector(".proposal");
const final = document.querySelector(".final");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const floatingHearts = document.querySelector(".floating-hearts");
const loveText = document.getElementById("loveText");

// Full romantic paragraph for typewriter effect
const text = `From the day I met you, my world turned beautiful. 
You’re not just someone I love — you’re my everything. 
Every heartbeat of mine whispers your name, and you’re the reason behind my smile every single day. 
With you, every moment feels like a dream I never want to end. 
You stole my heart, and I don’t even want it back 😘. 
If loving you is wrong, I never want to be right. 
My favorite place in the world is right next to you because you’re my today and all of my tomorrows. 
I never believed in magic until I met you.
I konw you think how we get together. 
So here I am, standing with all my heart… Will you be mine forever? 💖 
You complete the story of my life — be my forever chapter? 💍 
I don’t need a perfect world; I just need you in it. 
Let’s make our “once upon a time” turn into “happily ever after.” 
Will you hold my hand… and never let go? 💞`;

let i = 0;

// Typewriter function
function typeWriter() {
  if (i < text.length) {
    loveText.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 40); // 40ms per character
  }
}

// Start typewriter after page loads
window.onload = () => {
  typeWriter();
};

// "Next" button shows proposal
nextBtn.addEventListener("click", () => {
  intro.classList.add("hidden");
  proposal.classList.remove("hidden");
});

// "Yes" button
yesBtn.addEventListener("click", () => {
  proposal.classList.add("hidden");
  final.classList.remove("hidden");
});

// "No" button runs away
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 100);
  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});

// Create floating hearts continuously
function createHeart() {
  const heart = document.createElement("span");
  heart.textContent = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 3 + 3 + "s";
  floatingHearts.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}

setInterval(createHeart, 300);
