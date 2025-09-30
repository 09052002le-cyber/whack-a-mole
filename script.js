let score = 0;
let gameTimer;
let baseSpeed = 1000; // toc do ban dau
let speed = baseSpeed;
let timeLeft = 120; // 2 phut
let countdownTimer;

const holes = document.querySelectorAll(".hole");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");

function showMole() {
  // an tat ca chuot truoc khi hien chuot moi
  holes.forEach(hole => {
    hole.querySelector(".mole").classList.remove("show");
  });

  // chon lo ngau nhien
  const index = Math.floor(Math.random() * holes.length);
  const mole = holes[index].querySelector(".mole");
  mole.classList.add("show");

  // bat su kien click vao chuot
  mole.onclick = () => {
    if (mole.classList.contains("show")) {
      score++;
      scoreDisplay.textContent = "Score: " + score;
      mole.classList.remove("show");
      updateDifficulty();
    }
  };

  gameTimer = setTimeout(showMole, speed);
}

function updateDifficulty() {
  if (score >= 10 && score < 20) {
    // tu 10 den 20 diem giam toc do dan
    speed = baseSpeed - (score - 10) * 50;
    if (speed < 400) speed = 400; // gioi han khong qua nhanh
  } else if (score >= 20) {
    // tu 20 diem tro len tang theo score^2
    let factor = Math.pow(score, 2);
    speed = Math.max(200, baseSpeed * 20 / factor);
  }
}

function startGame() {
  score = 0;
  speed = baseSpeed;
  timeLeft = 120; // reset ve 2 phut
  scoreDisplay.textContent = "Score: 0";
  timeDisplay.textContent = "Time: 120s";
  clearTimeout(gameTimer);
  clearInterval(countdownTimer);

  showMole();

  countdownTimer = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = "Time: " + timeLeft + "s";

    if (timeLeft <= 0) {
      clearTimeout(gameTimer);
      clearInterval(countdownTimer);
      alert("Game over! Your score is " + score);
    }
  }, 1000);
}
