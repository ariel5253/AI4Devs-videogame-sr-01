// 🎮 Variables principales
const dino = document.getElementById("dino");
const obstacle = document.getElementById("obstacle");
const scoreDisplay = document.getElementById("score");
const restartBtn = document.getElementById("restart");
const jumpSound = document.getElementById("jumpSound");
const crashSound = document.getElementById("crashSound");

let isJumping = false;
let isGameOver = false;
let score = 0;

// 🧱 Control de movimiento del obstáculo
let obstacleX = 600;
let baseSpeed = 4;      // velocidad inicial
let obstacleSpeed = baseSpeed;
let speedIncreaseRate = 0.0015; // incremento gradual por frame (~0.0015 por frame)

// 🎵 Reproduce sonido (reinicia cada vez)
function playSound(sound) {
  sound.currentTime = 0;
  sound.play();
}

// 🦘 Salto actual (misma altura y distancia)
function jump() {
  if (isJumping || isGameOver) return;
  isJumping = true;
  playSound(jumpSound);
  dino.classList.add("jump");

  // Coincide con duración CSS (0.8s)
  setTimeout(() => {
    dino.classList.remove("jump");
    isJumping = false;
  }, 800);
}

// 🧮 Actualiza puntuación
function updateScore() {
  if (!isGameOver) {
    score++;
    scoreDisplay.textContent = `Puntuación: ${score}`;
  }
}

// 💥 Detección de colisiones
function checkCollision() {
  const dinoRect = dino.getBoundingClientRect();
  const obsRect = obstacle.getBoundingClientRect();

  if (
    dinoRect.right > obsRect.left &&
    dinoRect.left < obsRect.right &&
    dinoRect.bottom > obsRect.top
  ) {
    endGame();
  }
}

// ❌ Fin del juego
function endGame() {
  isGameOver = true;
  playSound(crashSound);
  restartBtn.classList.remove("hidden");
  scoreDisplay.textContent += " 💀 Game Over";
}

// 🔄 Reiniciar sin recargar
function restartGame() {
  isGameOver = false;
  score = 0;
  obstacleX = 600;
  obstacleSpeed = baseSpeed;
  scoreDisplay.textContent = "Puntuación: 0";
  restartBtn.classList.add("hidden");
  requestAnimationFrame(moveObstacle);
}

// 🧱 Movimiento del obstáculo con dificultad progresiva
function moveObstacle() {
  if (isGameOver) return;

  // movimiento horizontal
  obstacleX -= obstacleSpeed;
  obstacle.style.right = `${600 - obstacleX}px`;

  // cuando el obstáculo sale del área → reaparece más lejos
  if (obstacleX < -30) {
    obstacleX = 600 + Math.random() * 300;
  }

  // 💥 Detección de colisiones
  checkCollision();

  // 🧗 Incrementa gradualmente la velocidad (dificultad)
  obstacleSpeed += speedIncreaseRate;

  // siguiente frame
  requestAnimationFrame(moveObstacle);
}

// 🎯 Eventos de control
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") jump();
});
document.addEventListener("click", jump);
restartBtn.addEventListener("click", restartGame);

// 🕒 Bucle de puntuación
setInterval(updateScore, 100);

// 🚀 Inicio del juego
requestAnimationFrame(moveObstacle);
