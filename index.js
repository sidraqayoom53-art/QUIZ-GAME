
import readlineSync from "readline-sync";
import chalk from "chalk";

console.log(chalk.green.bold("\n===== DIGITAL QUIZ GAME ====="));

const name = readlineSync.question("Enter your name: ");

console.log(chalk.yellow("\nWelcome " + name + "!"));
console.log("Choose the correct option: A, B, C or D.\n");

const questions = [
    {
        question: "What is the capital of Pakistan?",
        options: ["A. Lahore", "B. Islamabad", "C. Karachi", "D. Quetta"],
        answer: "B"
    },
    {
        question: "Which is the largest planet in our Solar System?",
        options: ["A. Earth", "B. Mars", "C. Jupiter", "D. Venus"],
        answer: "C"
    },
    {
        question: "How many days are there in a leap year?",
        options: ["A. 365", "B. 364", "C. 360", "D. 366"],
        answer: "D"
    },
    {
        question: "Which is the largest ocean in the world?",
        options: ["A. Atlantic", "B. Indian", "C. Pacific", "D. Arctic"],
        answer: "C"
    },
    {
        question: "Which gas do plants absorb?",
        options: ["A. Oxygen", "B. Carbon Dioxide", "C. Nitrogen", "D. Hydrogen"],
        answer: "B"
    },
    {
        question: "Which is the national animal of Pakistan?",
        options: ["A. Lion", "B. Markhor", "C. Tiger", "D. Deer"],
        answer: "B"
    },
    {
        question: "How many continents are there?",
        options: ["A. Five", "B. Six", "C. Seven", "D. Eight"],
        answer: "C"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["A. Mars", "B. Jupiter", "C. Saturn", "D. Mercury"],
        answer: "A"
    },
    {
        question: "Who is known as the founder of Pakistan?",
        options: ["A. Allama Iqbal", "B. Liaquat Ali Khan", "C. Sir Syed Ahmad Khan", "D. Quaid-e-Azam"],
        answer: "D"
    },
    {
        question: "Which is the fastest land animal?",
        options: ["A. Horse", "B. Cheetah", "C. Lion", "D. Leopard"],
        answer: "B"
    }
];

let score = 0;

for (let i = 0; i < questions.length; i++) {

    console.log(chalk.cyan("\nQuestion " + (i + 1)));
    console.log(questions[i].question);

    for (let option of questions[i].options) {
        console.log(option);
    }

    const userAnswer = readlineSync.question("Your answer: ");

    if (userAnswer.trim().toUpperCase() === questions[i].answer) {
        console.log(chalk.green("Correct Answer!"));
        score++;
    } else {
        console.log(chalk.red("Wrong Answer!"));
        console.log(chalk.yellow("Correct option: " + questions[i].answer));
    }
}

console.log(chalk.cyan.bold("\n===== QUIZ RESULT ====="));

console.log("Student Name: " + name);
console.log("Total Questions: " + questions.length);
console.log("Correct Answers: " + score);
console.log("Wrong Answers: " + (questions.length - score));
console.log("Final Score: " + score + "/" + questions.length);

if (score >= 8) {
    console.log(chalk.green.bold("Excellent! Great performance!"));
} else if (score >= 5) {
    console.log(chalk.yellow.bold("Good effort! Keep practicing!"));
} else {
    console.log(chalk.red.bold("Keep learning and try again!"));
}

console.log(chalk.cyan("\nThank you for playing!"));
