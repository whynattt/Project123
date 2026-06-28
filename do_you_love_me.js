const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");

// change the position of no button
noBtn.addEventListener("mouseover", () => {
  const newX = Math.floor(Math.random() * questionContainer.offsetWidth);
  const newY = Math.floor(Math.random() * questionContainer.offsetWidth);

  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
});

// yes button functionality
yesBtn.addEventListener("click", () => {
  questionContainer.style.display = "none";
  heartLoader.style.display = "inherit";

  setTimeout(() => {
    heartLoader.style.display = "none";
    resultContainer.style.display = "inherit";
    
    // Spawn floating flowers and hearts
    startFloatingEffects();
  }, 3000);
});

function startFloatingEffects() {
  const symbols = ["❤️", "🌸", "🌹", "🌷", "💖", "✨", "💝"];
  
  function createFloatingSymbol() {
    const el = document.createElement("div");
    el.classList.add("floating-heart");
    el.innerText = symbols[Math.floor(Math.random() * symbols.length)];
    
    el.style.left = Math.random() * 100 + "vw";
    el.style.animationDuration = Math.random() * 2 + 3 + "s"; // 3s to 5s
    el.style.fontSize = Math.random() * 24 + 12 + "px"; // 12px to 36px
    el.style.opacity = Math.random() * 0.5 + 0.5; // 0.5 to 1
    
    document.body.appendChild(el);
    
    setTimeout(() => {
      el.remove();
    }, 5000);
  }
  
  // Spawn initial set
  for (let i = 0; i < 15; i++) {
    setTimeout(createFloatingSymbol, Math.random() * 1500);
  }
  
  // Continuously spawn
  setInterval(createFloatingSymbol, 300);
}

