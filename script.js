const phrases = [
  { 
    english: "run around", 
    russian: "бегать туда-сюда", 
    image: "run around.png" 
  },
  { 
    english: "run away", 
    russian: "убегать, убирать", 
    image: "run away.png" 
  },
  { 
    english: "run into", 
    russian: "встретить, столкнуться, наскочить", 
    image: "run into 3.png" 
  },
  { 
    english: "run off", 
    russian: "убегать, сбегать", 
    image: "run off.png" 
  },
  { 
    english: "run out", 
    russian: "выбегать", 
    image: "run out.png" 
  },
  { 
    english: "run out of", 
    russian: "заканчиваться", 
    image: "run out of.png" 
  },
  { 
    english: "run over", 
    russian: "переехать, задавить", 
    image: "run over2.png" 
  },
  { 
    english: "run up", 
    russian: "задолжать", 
    image: "run up.png" 
  }
];


let currentStage = 1; // 1, 2, 3
let currentRound = 0;
let correct = 0;
let total = 0;

const titleEl = document.getElementById("title");
const roundInfoEl = document.getElementById("current-stage");
const imageEl = document.getElementById("phrase-image");
const englishEl = document.getElementById("english-phrase");
const inputEl = document.getElementById("user-input");
const submitBtn = document.getElementById("submit-btn");
const feedbackEl = document.getElementById("feedback");
const correctEl = document.getElementById("correct-count");
const totalEl = document.getElementById("total-count");

function startStage(stage) {
  currentStage = stage;
  currentRound = 0;
  correct = 0;
  total = 0;
  roundInfoEl.textContent = stage;
  correctEl.textContent = correct;
  totalEl.textContent = total;
  nextRound();
}

function nextRound() {
  if (currentRound >= phrases.length) {
    alert(`Этап ${currentStage} завершён! Правильно: ${correct} из ${phrases.length}`);
    if (currentStage < 3) {
      if (confirm(`Перейти к этапу ${currentStage + 1}?`)) {
        startStage(currentStage + 1);
      }
    } else {
      alert(`🎉 Поздравляю! Ты прошёл все этапы! Всего правильно: ${correct} из ${phrases.length * 3}`);
    }
    return;
  }

  const item = phrases[currentRound];
  feedbackEl.textContent = "";
  feedbackEl.className = "";
  inputEl.value = "";
  inputEl.focus();

  // Этап 1: картинка + английский → вводи русский
  if (currentStage === 1) {
    imageEl.src = item.image;
    imageEl.style.display = "block";
    englishEl.textContent = item.english;
    englishEl.style.display = "block";
  }
  // Этап 2: только картинка → вводи английский
  else if (currentStage === 2) {
    imageEl.src = item.image;
    imageEl.style.display = "block";
    englishEl.style.display = "none";
  }
  // Этап 3: только английский → вводи русский
  else if (currentStage === 3) {
    imageEl.style.display = "none";
    englishEl.textContent = item.english;
    englishEl.style.display = "block";
  }
}

submitBtn.addEventListener("click", checkAnswer);

function checkAnswer() {
  const item = phrases[currentRound];
  const userAnswer = inputEl.value.trim().toLowerCase();
  let isCorrect = false;

  if (currentStage === 1 || currentStage === 3) {
    // Проверяем перевод (русский)
    isCorrect = userAnswer === item.russian.toLowerCase();
  } else if (currentStage === 2) {
    // Проверяем английский
    isCorrect = userAnswer === item.english.toLowerCase();
  }

  if (isCorrect) {
    feedbackEl.textContent = "✅ Правильно!";
    feedbackEl.className = "correct";
    correct++;
  } else {
    feedbackEl.textContent = `❌ Неверно. Правильно: ${currentStage === 2 ? item.english : item.russian}`;
    feedbackEl.className = "wrong";
  }

  correctEl.textContent = correct;
  totalEl.textContent = ++total;
  currentRound++;

  setTimeout(nextRound, 1500);
}

// Запуск игры
startStage(1);