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
    question: "Which language runs in a web browser?",
    choices: ["A. Java", "B. C", "C. Python", "D. JavaScript"],
    answer: "D",
  },
  {
    question: "What does CLI stand for?",
    choices: [
      "A. Command Line Interface",
      "B. Computer Linked Interface",
      "C. Control Line Input",
      "D. Code Language Interface",
    ],
    answer: "A",
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    choices: ["A. //", "B. ##", "C. <!-- -->", "D. **"],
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