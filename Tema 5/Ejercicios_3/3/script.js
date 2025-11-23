const grid = document.getElementById("grid");
const timerElement = document.querySelector(".timer");
const startText = document.querySelector(".start-text");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;
let timer = null;
let seconds = 0;

// Emojis (2 of each)
const emojis = ["🍎", "🍌", "🥕", "🍇", "🍓", "🍒", "🍉", "🍋"];
let cardsArray = [...emojis, ...emojis];

// Shuffle
cardsArray.sort(() => Math.random() - 0.5);

function createBoard() {
  cardsArray.forEach((emoji) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `<span>${emoji}</span>`;
    card.addEventListener("click", flipCard);
    grid.appendChild(card);
  });
}

function flipCard() {
  if (lockBoard) return;
  if (this.classList.contains("flipped")) return;

  // Start timer on first click
  if (seconds === 0 && !timer) startTimer();

  this.classList.add("flipped");

  if (!firstCard) {
    firstCard = this;
  } else {
    secondCard = this;
    checkMatch();
  }
}

function checkMatch() {
  if (firstCard.innerHTML === secondCard.innerHTML) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    matchedPairs++;

    resetTurn();

    if (matchedPairs === emojis.length) endGame();
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      resetTurn();
    }, 800);
  }
}

function resetTurn() {
  [firstCard, secondCard, lockBoard] = [null, null, false];
}

function startTimer() {
  timer = setInterval(() => {
    seconds++;
    timerElement.textContent = formatTime(seconds);
  }, 1000);
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function endGame() {
  clearInterval(timer);
  startText.textContent = "🎉 YOU WON!";
  startText.style.fontSize = "22px";
}

// Initialize grid
createBoard();
