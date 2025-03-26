document.addEventListener("DOMContentLoaded", function () {
    const startButton = document.getElementById("start-btn");
    const nextButton = document.getElementById("next-btn");
    const answerButtons = document.querySelectorAll(".answer-btn");
    const questionText = document.getElementById("question-text");
    const quizContainer = document.getElementById("quiz-container");
    const startContainer = document.querySelector(".start-container");

    let currentQuestionIndex = 0;

    const questions = [
        {
            question: "Wat is een kenmerk van dictatuur?",
            answers: [
                { text: "Vrijheid", correct: false },
                { text: "Persoonsverheerlijking", correct: true },
                { text: "Onderdrukking", correct: false },
                { text: "Censuur", correct: false },
            ],
        },
        {
            question: "vraag",
            answers: [
                { text: "a", correct: false },
                { text: "b", correct: true },
                { text: "c", correct: false },
                { text: "d", correct: false },
            ],
        },
        {
            question: "vraag",
            answers: [
                { text: "", correct: false },
                { text: "", correct: true },
                { text: "", correct: false },
                { text: "", correct: false },
            ],
        },
        {
            question: "vraag",
            answers: [
                { text: "", correct: false },
                { text: "", correct: true },
                { text: "", correct: false },
                { text: "", correct: false },
            ],
        },
        {
            question: "vraag",
            answers: [
                { text: "", correct: false },
                { text: "", correct: true },
                { text: "", correct: false },
                { text: "", correct: false },
            ],
        },
        {
            question: "vraag",
            answers: [
                { text: "", correct: false },
                { text: "", correct: true },
                { text: "", correct: false },
                { text: "", correct: false },
            ],
        },
        {
            question: "vraag",
            answers: [
                { text: "", correct: false },
                { text: "", correct: true },
                { text: "", correct: false },
                { text: "", correct: false },
            ],
        },
        {
            question: "vraag",
            answers: [
                { text: "", correct: false },
                { text: "", correct: true },
                { text: "", correct: false },
                { text: "", correct: false },
            ],
        },
        {
            question: "vraag",
            answers: [
                { text: "", correct: false },
                { text: "", correct: true },
                { text: "", correct: false },
                { text: "", correct: false },
            ],
        },
        {
            question: "vraag",
            answers: [
                { text: "", correct: false },
                { text: "", correct: true },
                { text: "", correct: false },
                { text: "", correct: false },
            ],
        },
    ];

    // Start button click handler
    startButton.addEventListener("click", startQuiz);

    function startQuiz() {
        startContainer.classList.add("hide");
        quizContainer.classList.remove("hide");
        showQuestion(questions[currentQuestionIndex]);
    }

    function showQuestion(question) {
        questionText.innerText = question.question;
        nextButton.classList.add("hide");

        answerButtons.forEach((button, index) => {
            button.innerText = question.answers[index].text;
            button.classList.remove("correct", "wrong");
            button.disabled = false;
            button.onclick = () =>
                selectAnswer(button, question.answers[index].correct);
        });
    }

    function selectAnswer(selectedButton, isCorrect) {
        // Highlight the selected answer
        selectedButton.classList.add(isCorrect ? "correct" : "wrong");

        // Disable all buttons after answering
        answerButtons.forEach((button) => {
            button.disabled = true;
        });

        // Show the next button
        nextButton.classList.remove("hide");
    }

    // Next button click handler
    nextButton.addEventListener("click", () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion(questions[currentQuestionIndex]);
        } else {
            alert("Quiz Completed! 🎉");
            // Reset quiz
            currentQuestionIndex = 0;
            quizContainer.classList.add("hide");
            startContainer.classList.remove("hide");
        }
    });
});
const questions = [
    {
        type: "multiple-choice",
        question: "Wat is een kenmerk van dictatuur?",
        answers: [
            { text: "Vrijheid", correct: false },
            { text: "Persoonsverheerlijking", correct: true },
            { text: "Onderdrukking", correct: false },
            { text: "Censuur", correct: false },
        ],
    },
    {
        type: "open",
        question: "Wat is een kenmerk van een dictatuur?",
        correctAnswer:
            "Een dictatuur wordt gekenmerkt door één heerser of een kleine groep die alle macht heeft en geen democratische controle toelaat.",
    },
];

const openQuestionContainer = document.querySelector(
    ".open-question-container"
);
const openQuestionText = document.getElementById("open-question-text");
const openAnswerInput = document.getElementById("open-answer");
const submitAnswerButton = document.getElementById("submit-answer");
const reviewContainer = document.getElementById("review-container");
const correctAnswerText = document.getElementById("correct-answer");
const selfEvaluateYes = document.getElementById("self-evaluate-yes");
const selfEvaluateNo = document.getElementById("self-evaluate-no");

function showQuestion(question) {
    if (question.type === "multiple-choice") {
        quizContainer.classList.remove("hide");
        openQuestionContainer.classList.add("hide");
        questionText.innerText = question.question;
        nextButton.classList.add("hide");

        answerButtons.forEach((button, index) => {
            button.innerText = question.answers[index].text;
            button.classList.remove("correct", "wrong");
            button.disabled = false;
            button.onclick = () =>
                selectAnswer(button, question.answers[index].correct);
        });
    } else if (question.type === "open") {
        quizContainer.classList.add("hide");
        openQuestionContainer.classList.remove("hide");
        openQuestionText.innerText = question.question;
        openAnswerInput.value = "";
        reviewContainer.classList.add("hide");

        submitAnswerButton.onclick = () => {
            if (openAnswerInput.value.trim()) {
                correctAnswerText.innerText = question.correctAnswer;
                reviewContainer.classList.remove("hide");
            } else {
                alert("Vul een antwoord in voordat je verder gaat.");
            }
        };

        selfEvaluateYes.onclick = () => nextQuestion();
        selfEvaluateNo.onclick = () => nextQuestion();
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion(questions[currentQuestionIndex]);
    } else {
        alert("Quiz voltooid!");
        currentQuestionIndex = 0;
        quizContainer.classList.add("hide");
        startContainer.classList.remove("hide");
    }
}
