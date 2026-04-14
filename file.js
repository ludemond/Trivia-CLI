const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let score = 0;
let currentQuestion = 0;

// Questions stored as objects inside an array
const questions = [
  {
    question: "Who is your Technical Mentor?",
    choices: ["A. Ian", "B. Othiambo", "C. Mwecheche", "D. Nancy"],
    answer: "D",
  },
  {
    question: "Which attendanceis best according to your TM?",
    choices: [
      "A. Above 90%",
      "B. 50%",
      "C. Any attendance is good",
      "D. zero attendance",
    ],
    answer: "A",
  },
  {
    question: "Which program suites a fulltime working person?",
    choices: ["A. Online Part-time", "B. Physical Full-time", "C. Full-time Online", "D. None of the above"],
    answer: "A",
  },
];

// Function to ask questions
function askQuestion() {
  if (currentQuestion < questions.length) {
    const q = questions[currentQuestion];

    console.log("\n" + q.question);
    q.choices.forEach((choice) => console.log(choice));

    // Timer logic (10 seconds)
    const timer = setTimeout(() => {
      console.log("\nTime's up!");
      currentQuestion++;
      askQuestion();
    }, 10000);

    rl.question("\nEnter your answer (A/B/C/D): ", (userAnswer) => {
      clearTimeout(timer);

      if (userAnswer.toUpperCase() === q.answer) {
        console.log("Correct! ✅");
        score++;
      } else {
        console.log("Wrong! ❌ Correct answer is " + q.answer);
      }

      currentQuestion++;
      askQuestion();
    });
  } else {
    console.log("\nQuiz Finished!");
    console.log("Your final score is: " + score + "/" + questions.length);
    rl.close();
  }
}

// Start the quiz
function startQuiz() {
  console.log("Welcome to the Trivia Quiz CLI Game!");
  askQuestion();
}

startQuiz();