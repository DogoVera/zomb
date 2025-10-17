// ---------------- TU CÓDIGO ORIGINAL ----------------
const questions = [
  { text: "I ___ happy.", answer: "am" },
  { text: "She ___ a doctor.", answer: "is" },
  { text: "They ___ not sad.", answer: "are" },
  { text: "___ you ready?", answer: "are" },
  { text: "He ___ my brother.", answer: "is" },
  { text: "We ___ tired.", answer: "are" },
  { text: "___ I late?", answer: "am" },
  { text: "It ___ a cat.", answer: "is" }
];

let playerHP = 100;
let zombieHP = 100;
let current = 0;

const playerHPDisplay = document.getElementById("playerHP");
const zombieHPDisplay = document.getElementById("zombieHP");
const sentence = document.getElementById("sentence");
const message = document.getElementById("message");
const restartBtn = document.getElementById("restartBtn");
const playerHealthBar = document.getElementById("player-health");
const zombieHealthBar = document.getElementById("zombie-health");

function loadQuestion() {
  if (current < questions.length) {
    sentence.textContent = questions[current].text;
    message.textContent = "";
  } else {
    endGame(true);
  }
}

function checkAnswer(choice) {
  const correct = questions[current].answer;
  if (choice === correct) {
    zombieHP -= 25;
    zombieHPDisplay.textContent = zombieHP;
    zombieHealthBar.style.width = zombieHP + "%";
    message.textContent = "✅ Correct! The zombie takes damage!";
    playAttackAnimation();
    zombieImg.classList.add("hit");
    setTimeout(() => zombieImg.classList.remove("hit"), 300);
  } else {
    playerHP -= 25;
    playerHPDisplay.textContent = playerHP;
    playerHealthBar.style.width = playerHP + "%";
    message.textContent = "❌ Wrong! You take damage!";
    playZombieAttack();
    playerImg.classList.add("hit");
    setTimeout(() => playerImg.classList.remove("hit"), 300);
  }

  if (zombieHP <= 0) {
    current++;
    zombieHP = 100;
    showZombieDeath();
    setTimeout(loadQuestion, 1000);
  }

  if (playerHP <= 0) {
    showPlayerDeath();
    endGame(false);
  }
}

function endGame(win) {
  sentence.textContent = win
    ? "🎉 You survived the grammar night!"
    : "💀 The zombie defeated you!";
  message.textContent = "";
  if (win) showPlayerWin();
  restartBtn.style.display = "block";
}

function restartGame() {
  playerHP = 100;
  zombieHP = 100;
  current = 0;
  playerHPDisplay.textContent = playerHP;
  zombieHPDisplay.textContent = zombieHP;
  playerHealthBar.style.width = "100%";
  zombieHealthBar.style.width = "100%";
  restartBtn.style.display = "none";
  playerState = "idle";
  zombieState = "idle";
  loadQuestion();
}

restartBtn.style.display = "block";
loadQuestion();

// ---------------- SPRITES Y ANIMACIONES ----------------
const playerImg = document.querySelector(".player img");
const zombieImg = document.querySelector(".zombie img");

const playerIdle = [];
const zombieIdle = [];
for (let i = 1; i <= 4; i++) playerIdle.push(`img/player/guy (${i}).png`);
for (let i = 1; i <= 7; i++) zombieIdle.push(`img/zombie/zombie (${i}).png`);

const playerAttack = "img/player/ataque.png";
const playerDead = "img/player/muertoRecurso 22test.png";
const playerWin = "img/player/win.png";
const zombieDead = "img/zombie/z-muerto.png";

let playerFrame = 0;
let zombieFrame = 0;
let playerState = "idle";
let zombieState = "idle";

setInterval(() => {
  if (playerState === "idle") {
    playerFrame = (playerFrame + 1) % playerIdle.length;
    playerImg.src = playerIdle[playerFrame];
  }
  if (zombieState === "idle") {
    zombieFrame = (zombieFrame + 1) % zombieIdle.length;
    zombieImg.src = zombieIdle[zombieFrame];
  }
}, 150);

function playAttackAnimation() {
  playerState = "attack";
  playerImg.src = playerAttack;
  setTimeout(() => (playerState = "idle"), 400);
}

// Mostrar juego al presionar Start
function startGame() {
  document.getElementById("startScreen").style.display = "none";
  document.getElementById("gameContent").style.display = "block";
}


function playZombieAttack() {
  zombieImg.style.filter = "brightness(1.5)";
  setTimeout(() => (zombieImg.style.filter = ""), 200);
}

function showZombieDeath() {
  zombieState = "dead";
  zombieImg.src = zombieDead;
}

function showPlayerDeath() {
  playerState = "dead";
  playerImg.src = playerDead;
}

function showPlayerWin() {
  playerState = "win";
  playerImg.src = playerWin;
}
