const board = document.getElementById("game-board");
const wrongTriesEl = document.getElementById("wrongTries");
const playerNameEl = document.getElementById("playerName");

// الأصوات
const flipSound = document.getElementById("flip-sound");
const matchSound = document.getElementById("match-sound");
const failSound = document.getElementById("fail-sound");
const winSound = document.getElementById("win-sound");

// صور شعارات (10 صور)
const images = [
  "https://upload.wikimedia.org/wikipedia/commons/0/0a/Python.svg",
  "https://upload.wikimedia.org/wikipedia/commons/1/19/C_Logo.png",
  "https://upload.wikimedia.org/wikipedia/commons/9/99/Unofficial_JavaScript_logo_2.svg",
  "https://upload.wikimedia.org/wikipedia/commons/4/4f/Csharp_Logo.png",
  "https://upload.wikimedia.org/wikipedia/commons/7/74/Kotlin_Icon.png",
  "https://upload.wikimedia.org/wikipedia/commons/2/27/PHP-logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/1/17/Java_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/d/d5/Rust_programming_language_black_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/1/18/C_Programming_Language.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/21/Matlab_Logo.png"
];

// مضاعفة الصور علشان الأزواج (20 كارت)
let cardsArray = [...images, ...images];
let flippedCards = [];
let matchedCards = [];
let wrongTries = 0;

// إنشاء الكروت
function createBoard() {
  board.innerHTML = "";
  shuffle(cardsArray).forEach(imgSrc => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">?</div>
        <div class="card-back"><img src="${imgSrc}" alt="icon"></div>
      </div>
    `;
    card.addEventListener("click", flipCard);
    board.appendChild(card);
  });
}

// خلط الكروت
function shuffle(array) {
  return array.sort(() => 0.5 - Math.random());
}

// قلب الكارت
function flipCard() {
  if (this.classList.contains("flipped") || flippedCards.length === 2) return;

  this.classList.add("flipped");
  flipSound.play();
  flippedCards.push(this);

  if (flippedCards.length === 2) {
    checkMatch();
  }
}

// فحص التطابق
function checkMatch() {
  const [card1, card2] = flippedCards;
  const img1 = card1.querySelector(".card-back img").src;
  const img2 = card2.querySelector(".card-back img").src;

  if (img1 === img2) {
    matchSound.play();
    matchedCards.push(card1, card2);
    flippedCards = [];

    if (matchedCards.length === cardsArray.length) {
      setTimeout(() => {
        winSound.play();
        alert("👏 Bravo! You Win!");
      }, 500);
    }
  } else {
    wrongTries++;
    wrongTriesEl.textContent = `Wrong Tries: ${wrongTries}`;
    failSound.play();
    setTimeout(() => {
      card1.classList.remove("flipped");
      card2.classList.remove("flipped");
      flippedCards = [];
    }, 800);
  }
}

// شاشة البداية
document.getElementById("startBtn").addEventListener("click", () => {
  const name = prompt("Enter your name:");
  if (name) {
    playerNameEl.textContent = `Hello: ${name}`;
  }
  document.getElementById("overlay").style.display = "none";
  createBoard();
});