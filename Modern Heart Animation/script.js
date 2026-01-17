const startBtn = document.getElementById('startBtn');
const introScreen = document.querySelector('.intro-screen');
const messageElement = document.getElementById('message');
const changeColorBtn = document.getElementById('changeColorBtn');

let heartInterval;
let colors = ['#ff2d55', '#ff4757', '#ff3838', '#ff9f1a', '#ffaf40', '#32ff7e', '#18dcff', '#7d5fff'];
let currentColorIndex = 0;
let isExploded = false;

function createBackgroundParticles() {
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement("div");
    particle.className = "bg-particle";
    
    const size = Math.random() * 10 + 5;
    particle.style.width = size + "px";
    particle.style.height = size + "px";
    particle.style.left = Math.random() * 100 + "vw";
    particle.style.top = Math.random() * 100 + "vh";
    particle.style.opacity = Math.random() * 0.3 + 0.1;
    particle.style.animationDuration = (Math.random() * 20 + 10) + "s";
    particle.style.animationDelay = Math.random() * 5 + "s";
    
    document.body.appendChild(particle);
  }
}

startBtn.addEventListener('click', () => {
  introScreen.style.opacity = '0';
  introScreen.style.pointerEvents = 'none';
  
  setTimeout(() => {
    introScreen.style.display = 'none';
  }, 1000);
  
  createBackgroundParticles();
  showMessage("Move your mouse to create particles!");
});

function showMessage(text, duration = 3000) {
  messageElement.textContent = text;
  messageElement.style.opacity = '1';
  
  setTimeout(() => {
    messageElement.style.opacity = '0';
  }, duration);
}

function startHeartAnimation() {
  heartInterval = setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.innerHTML = "❤";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.bottom = "-20px";
    heart.style.fontSize = (10 + Math.random() * 20) + "px";
    heart.style.color = colors[Math.floor(Math.random() * colors.length)];
    document.body.appendChild(heart);

    const direction = Math.random() > 0.5 ? 1 : -1;
    heart.style.setProperty('--direction', direction);
    
    setTimeout(() => heart.remove(), 4000);
  }, 200);
}

document.addEventListener("mousemove", (e) => {
  for(let i = 0; i < 3; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.left = e.clientX + "px";
    p.style.top = e.clientY + "px";
    p.style.background = colors[currentColorIndex];
    p.style.boxShadow = `0 0 10px ${colors[currentColorIndex]}`;
    document.body.appendChild(p);

    const x = (Math.random() - 0.5) * 80;
    const y = (Math.random() - 0.5) * 80;

    p.animate([
      {transform: "translate(0,0)", opacity: 1},
      {transform: `translate(${x}px,${y}px)`, opacity: 0}
    ], {
      duration: 600,
      easing: "ease-out"
    });

    setTimeout(() => p.remove(), 600);
  }
});

document.addEventListener("click", (e) => {

  for(let i = 0; i < 15; i++) {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.innerHTML = "❤";
    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.color = colors[Math.floor(Math.random() * colors.length)];
    heart.style.animation = `float ${1 + Math.random() * 2}s linear forwards`;
    document.body.appendChild(heart);
    
    setTimeout(() => heart.remove(), 3000);
  }
});

changeColorBtn.addEventListener('click', () => {
  currentColorIndex = (currentColorIndex + 1) % colors.length;

  const heart = document.querySelector('.heart');
  heart.style.background = colors[currentColorIndex];
  heart.style.boxShadow = `0 0 60px ${colors[currentColorIndex]}90, 0 0 120px ${colors[currentColorIndex]}50`;

  heart.style.setProperty('--heart-color', colors[currentColorIndex]);
  
  const style = document.createElement('style');
  style.textContent = `
    .heart::before, .heart::after {
      background: ${colors[currentColorIndex]};
      box-shadow: 0 0 30px ${colors[currentColorIndex]}cc;
    }
  `;
  document.head.appendChild(style);
  
  showMessage(`Color changed to ${colors[currentColorIndex]}`);
});

window.addEventListener('load', () => {
  startHeartAnimation();
});

window.addEventListener('resize', () => {
  document.querySelectorAll('.floating-heart').forEach(heart => {
    if (parseFloat(heart.style.bottom) < 0) {
      heart.remove();
    }
  });
});