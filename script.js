const questions = [
  {
    question: "Which is the longest river in the world?",
    answers: [
      { text: "Amazon River", correct: false, explanation: "The Nile River is generally considered the longest, at about 6,650 km." },
      { text: "Nile River", correct: true, explanation: "Correct! The Nile is about 6,650 km, slightly longer than the Amazon." },
      { text: "Yangtze River", correct: false, explanation: "The Yangtze is the longest in Asia but shorter than the Nile." },
      { text: "Mississippi River", correct: false, explanation: "The Mississippi is much shorter than the Nile." }
    ]
  },
  {
    question: "What is the capital city of Australia?",
    answers: [
      { text: "Sydney", correct: false, explanation: "Sydney is the largest city, not the capital." },
      { text: "Melbourne", correct: false, explanation: "Melbourne is another big city but not the capital." },
      { text: "Canberra", correct: true, explanation: "Correct! Canberra is the political capital of Australia." },
      { text: "Perth", correct: false, explanation: "Perth is in Western Australia, not the capital." }
    ]
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false, explanation: "Venus is yellowish due to thick clouds." },
      { text: "Mars", correct: true, explanation: "Correct! Mars appears red due to iron oxide on its surface." },
      { text: "Jupiter", correct: false, explanation: "Jupiter is a gas giant, not red." },
      { text: "Mercury", correct: false, explanation: "Mercury is gray and rocky, not red." }
    ]
  }
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-button");
const nextButton = document.getElementById("next-btn");
const prevButton = document.getElementById("prev-btn");

let currentQuestionIndex = 0;
let userAnswers = []; // store selected index

function startQuiz() {
  currentQuestionIndex = 0;
  userAnswers = [];
  nextButton.innerHTML = "Next";
  prevButton.style.display = "none";
  showQuestion();
}

function showQuestion() {
  resetState();

  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");

    if (userAnswers[currentQuestionIndex] === index) {
      button.style.background = "#ddd"; // highlight selected choice
    }

    button.addEventListener("click", () => {
      userAnswers[currentQuestionIndex] = index;
      showQuestion(); // refresh to update highlight
    });

    answerButton.appendChild(button);
  });

  prevButton.style.display = currentQuestionIndex > 0 ? "block" : "none";
  nextButton.innerHTML = currentQuestionIndex === questions.length - 1 ? "Submit" : "Next";
}

function resetState() {
  answerButton.innerHTML = "";
}

nextButton.addEventListener("click", () => {
  // Check if the user has selected an answer
  if (userAnswers[currentQuestionIndex] === undefined) {
    alert("Please select an answer before continuing!");
    return;
  }

  if (nextButton.innerHTML === "Play Again") {
    startQuiz();
    return;
  }

  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    showQuestion();
  } else {
    showResults();
  }
});

prevButton.addEventListener("click", () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    showQuestion();
  }
});

function showResults() {
  resetState();

  // Calculate score
  let score = 0;
  questions.forEach((q, qIndex) => {
    if (q.answers[userAnswers[qIndex]] && q.answers[userAnswers[qIndex]].correct) {
      score++;
    }
  });

  questionElement.innerHTML = `Quiz Finished! Your score: ${score} out of ${questions.length}`;

  questions.forEach((q, qIndex) => {
    const qDiv = document.createElement("div");
    qDiv.style.marginBottom = "20px";

    const qTitle = document.createElement("h3");
    qTitle.innerHTML = (qIndex + 1) + ". " + q.question;
    qDiv.appendChild(qTitle);

    q.answers.forEach((ans, ansIndex) => {
      const p = document.createElement("p");
      p.innerHTML = ans.text + (ans.correct ? " ✅" : " ❌");

      if (ansIndex === userAnswers[qIndex]) {
        p.style.fontWeight = "bold";
      }

      if (ans.correct) {
        p.classList.add("correct");
      } else if (ansIndex === userAnswers[qIndex]) {
        p.classList.add("incorrect");
      }

      const expl = document.createElement("small");
      expl.innerHTML = " → " + ans.explanation;
      p.appendChild(expl);

      qDiv.appendChild(p);
    });

    answerButton.appendChild(qDiv);
  });

  nextButton.innerHTML = "Play Again";
  prevButton.style.display = "none";
}

// Start the quiz initially
startQuiz();
