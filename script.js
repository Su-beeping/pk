// Elements
const startBtn = document.getElementById("startBtn");
const content = document.getElementById("content");
const nextBtns = document.querySelectorAll(".nextBtn");
const yesBtn = document.getElementById("yesBtn");
const talkBtn = document.getElementById("talkBtn");
const envelope = document.getElementById("envelope");
const kissSound = new Audio("mwah.mp3");

// ===============================
// START BUTTON
// ===============================
startBtn.addEventListener("click", () => {
  content.classList.remove("hidden");
  startBtn.style.display = "none";
  runTypewriter(content.querySelector(".card:not(.hidden)"));
});

// ===============================
// NEXT BUTTONS
// ===============================
nextBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const current = btn.closest(".card");
    current.classList.add("hidden");

    const nextId = btn.getAttribute("data-next");
    const nextSection = document.getElementById(nextId);
    nextSection.classList.remove("hidden");

    runTypewriter(nextSection);
  });
});

// ===============================
// TYPEWRITER EFFECT
// ===============================
function typeWriter(element, speed = 40) {
  return new Promise(resolve => {
    const text = element.getAttribute("data-text");
    element.textContent = "";
    let i = 0;

    const interval = setInterval(() => {
      element.textContent += text.charAt(i);
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        resolve();
      }
    }, speed);
  });
}

// Run typewriter sequentially for all elements in section
async function runTypewriter(section) {
  const elements = section.querySelectorAll(".typewriter");

  for (let el of elements) {
    await typeWriter(el, 40);
  }
}

// ===============================
// YES BUTTON (Heart Burst)
// ===============================
yesBtn.addEventListener("click", () => {
  yesBtn.textContent = "Thank you ❤️";

  for (let i = 0; i < 20; i++) {
    createHeart(yesBtn.getBoundingClientRect());
  }
});

function createHeart(rect) {
  const heart = document.createElement("div");
  heart.classList.add("heart-burst");
  heart.innerText = "💖";

  heart.style.left = rect.left + rect.width / 2 + window.scrollX + "px";
  heart.style.top = rect.top + rect.height / 2 + window.scrollY + "px";

  heart.style.setProperty("--x", (Math.random() - 0.5) * 200 + "px");
  heart.style.setProperty("--y", (Math.random() - 0.5) * -200 + "px");

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1000);
}

// ===============================
// TALK BUTTON
// ===============================
talkBtn.addEventListener("click", () => {
  alert("I’m ready to listen.");
});

// ===============================
// ENVELOPE
// ===============================
envelope.addEventListener("click", () => {
  envelope.classList.add("open");
  kissSound.play().catch(err => console.log("Audio blocked:", err));
  createEmojis();
});

function createEmojis() {
  for (let i = 0; i < 20; i++) {
    const emoji = document.createElement("div");
    emoji.innerText = "💋";
    emoji.style.position = "fixed";
    emoji.style.fontSize = "24px";
    emoji.style.left = Math.random() * window.innerWidth + "px";
    emoji.style.top = Math.random() * window.innerHeight + "px";
    emoji.style.animation = "fadeOut 2s forwards";

    document.body.appendChild(emoji);
    setTimeout(() => emoji.remove(), 2000);
  }
}

// ===============================
// HEART BURST ON EVERY CLICK
// ===============================
document.addEventListener("click", (e) => {
  for (let i = 0; i < 15; i++) {
  const heart = document.createElement("div");
  heart.className = "heart-burst";
  heart.textContent = "❤️";

  heart.style.left = e.clientX + "px";
  heart.style.top = e.clientY + "px";

  heart.style.setProperty("--x", Math.random() * 100 - 50);
  heart.style.setProperty("--y", Math.random() * -100);

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 1000);
}
});