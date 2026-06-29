/* Predicate Logic Builder - simple quiz logic */

const questions = [
  {
    sentence: "All humans are mortal.",
    answers: [
      "∀x(Human(x)→Mortal(x))",
      "forall x (Human(x) -> Mortal(x))",
      "forall x (Human(x) => Mortal(x))"
    ]
  },
  {
    sentence: "Some cats are black.",
    answers: [
      "∃x(Cat(x)∧Black(x))",
      "exists x (Cat(x) & Black(x))",
      "exists x (Cat(x) and Black(x))"
    ]
  },
  {
    sentence: "There is someone who loves everyone.",
    answers: [
      "∃x∀y(Person(x)∧Loves(x,y))",
      "exists x forall y (Person(x) & Loves(x,y))",
      "exists x forall y (Person(x) and Loves(x,y))"
    ]
  },
  {
    sentence: "If someone is a philosopher then they are wise.",
    answers: [
      "∀x(Philosopher(x)→Wise(x))",
      "forall x (Philosopher(x) -> Wise(x))"
    ]
  },
  {
    sentence: "Not all birds can fly.",
    answers: [
      "¬∀x(Bird(x)→CanFly(x))",
      "∃x(Bird(x)∧¬CanFly(x))",
      "not forall x (Bird(x) -> CanFly(x))"
    ]
  }
];

let index = 0;
let correct = 0;
let attempted = 0;

const sentenceEl = document.getElementById('sentence');
const answerEl = document.getElementById('answer');
const checkBtn = document.getElementById('checkBtn');
const skipBtn = document.getElementById('skipBtn');
const feedbackEl = document.getElementById('feedback');
const scoreEl = document.getElementById('score');
const finalEl = document.getElementById('final');
const cardEl = document.getElementById('card');
const finalScoreEl = document.getElementById('finalScore');
const restartBtn = document.getElementById('restartBtn');

function normalize(s){
  if(!s) return '';
  return s
    .replace(/\s+/g,'')
    .toLowerCase()
    .replace(/->|=>/g,'→')
    .replace(/=>/g,'→')
    .replace(/forall/g,'∀')
    .replace(/exists/g,'∃')
    .replace(/\band\b|&/g,'∧')
    .replace(/\bor\b|\|/g,'∨')
    .replace(/not/g,'¬')
    .replace(/\(|\)/g,'');
}

function updateScore(){
  scoreEl.textContent = `Score: ${correct} / ${attempted}`;
}

function showQuestion(){
  if(index >= questions.length){
    showFinal();
    return;
  }
  const q = questions[index];
  sentenceEl.textContent = q.sentence;
  answerEl.value = '';
  feedbackEl.textContent = '';
  feedbackEl.className = 'feedback';
  answerEl.focus();
}

function checkAnswer(){
  if(index >= questions.length) return;
  const q = questions[index];
  const user = answerEl.value.trim();
  attempted++;
  const userNorm = normalize(user);
  const ok = q.answers.some(a => normalize(a) === userNorm);
  if(ok){
    correct++;
    feedbackEl.textContent = 'Correct';
    feedbackEl.classList.add('success');
  } else {
    feedbackEl.innerHTML = `Incorrect — correct: <span class="correct-answer">${q.answers[0]}</span>`;
    feedbackEl.classList.add('error');
  }
  updateScore();
  index++;
  setTimeout(showQuestion, 1400);
}

function skipQuestion(){
  if(index >= questions.length) return;
  // reveal correct answer then advance
  const q = questions[index];
  feedbackEl.innerHTML = `Skipped — correct: <span class="correct-answer">${q.answers[0]}</span>`;
  feedbackEl.classList.add('error');
  attempted++;
  updateScore();
  index++;
  setTimeout(showQuestion, 1200);
}

function showFinal(){
  cardEl.style.display = 'none';
  finalEl.classList.remove('hidden');
  finalScoreEl.textContent = `Final score: ${correct} / ${attempted}`;
}

function restart(){
  index = 0; correct = 0; attempted = 0;
  cardEl.style.display = '';
  finalEl.classList.add('hidden');
  updateScore();
  showQuestion();
}

checkBtn.addEventListener('click', checkAnswer);
skipBtn.addEventListener('click', skipQuestion);
restartBtn && restartBtn.addEventListener('click', restart);

answerEl.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter'){
    checkAnswer();
  }
});

// init
updateScore();
showQuestion();
