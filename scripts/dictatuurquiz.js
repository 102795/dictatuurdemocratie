const startBtn = document.getElementById("start-btn");
const quizContainer = document.getElementById("quiz-container");
const questionText = document.getElementById("question-text");
const answerButtons = Array.from(document.getElementsByClassName("answer-btn"));
const nextBtn = document.getElementById("next-btn");
const openQuestionContainer = document.getElementById(
    "open-question-container"
);
const openQuestionText = document.getElementById("open-question-text");
const openAnswerInput = document.getElementById("open-answer");
const submitAnswerButton = document.getElementById("submit-answer");
const reviewContainer = document.getElementById("review-container");
const correctAnswerText = document.getElementById("correct-answer-text");

let currentQuestionIndex = 0;

const questions = [
    // Meerkeuzevragen
    {
        question: "Wat is een dictatuur?",
        type: "multiple-choice",
        answers: [
            {
                text: "Een regeringsvorm met vrije verkiezingen",
                correct: false,
            },
            {
                text: "Een systeem waarin één persoon of partij absolute macht heeft",
                correct: true,
            },
            { text: "Een land zonder wetten", correct: false },
            { text: "Een regering die alleen advies geeft", correct: false },
        ],
    },
    {
        question: "Wie was de leider van Nazi-Duitsland?",
        type: "multiple-choice",
        answers: [
            { text: "Adolf Hitler", correct: true },
            { text: "Joseph Stalin", correct: false },
            { text: "Winston Churchill", correct: false },
            { text: "Franklin D. Roosevelt", correct: false },
        ],
    },
    {
        question: "Wat is het belangrijkste kenmerk van een democratie?",
        type: "multiple-choice",
        answers: [
            { text: "Iedereen heeft gelijke macht", correct: false },
            { text: "Vrije verkiezingen en een rechtssysteem", correct: true },
            { text: "De leider is onschendbaar", correct: false },
            { text: "De meerderheid beslist altijd", correct: false },
        ],
    },
    {
        question: "Welke van de volgende landen had nooit een dictatuur?",
        type: "multiple-choice",
        answers: [
            { text: "Noord-Korea", correct: false },
            { text: "Verenigde Staten", correct: true },
            { text: "China", correct: false },
            { text: "Iran", correct: false },
        ],
    },
    {
        question: "Wat is een constitutionele monarchie?",
        type: "multiple-choice",
        answers: [
            {
                text: "Een monarchie waarin de koning absolute macht heeft",
                correct: false,
            },
            {
                text: "Een systeem waarin de monarch vooral ceremoniële taken vervult",
                correct: true,
            },
            {
                text: "Een democratisch systeem zonder een koning",
                correct: false,
            },
            {
                text: "Een systeem waar het parlement de monarch controleert",
                correct: false,
            },
        ],
    },
    {
        question:
            "Welke dictator was verantwoordelijk voor de Russische Revolutie van 1917?",
        type: "multiple-choice",
        answers: [
            { text: "Vladimir Lenin", correct: true },
            { text: "Joseph Stalin", correct: false },
            { text: "Mikhail Gorbachev", correct: false },
            { text: "Leon Trotsky", correct: false },
        ],
    },
    {
        question:
            "In welk land is de politieke leider Kim Jong-un de hoogste autoriteit?",
        type: "multiple-choice",
        answers: [
            { text: "Zuid-Korea", correct: false },
            { text: "China", correct: false },
            { text: "Noord-Korea", correct: true },
            { text: "Japan", correct: false },
        ],
    },
    {
        question: "Wat betekent de term 'totalitarisme'?",
        type: "multiple-choice",
        answers: [
            {
                text: "Wanneer er een democratisch systeem van regering is",
                correct: false,
            },
            {
                text: "Wanneer de staat volledige controle heeft over het leven van de burgers",
                correct: true,
            },
            {
                text: "Wanneer de wetten alleen door het parlement worden gemaakt",
                correct: false,
            },
            {
                text: "Wanneer alle mensen gelijk zijn in een land",
                correct: false,
            },
        ],
    },
    {
        question:
            "Welke van de volgende figuren stond aan het hoofd van het Duitse Derde Rijk?",
        type: "multiple-choice",
        answers: [
            { text: "Adolf Hitler", correct: true },
            { text: "Benito Mussolini", correct: false },
            { text: "Winston Churchill", correct: false },
            { text: "Franklin D. Roosevelt", correct: false },
        ],
    },
    {
        question: "Welke ideologie wordt vaak geassocieerd met dictaturen?",
        type: "multiple-choice",
        answers: [
            { text: "Libertarisme", correct: false },
            { text: "Fascisme", correct: true },
            { text: "Democratie", correct: false },
            { text: "Socialisme", correct: false },
        ],
    },

    // Open vragen
    {
        question: "Wat is de betekenis van 'dictatuur'?",
        type: "open",
        correctAnswer:
            "Een dictatuur is een regeringssysteem waarin de macht in handen is van één persoon of een kleine groep mensen, zonder dat er vrije verkiezingen of politieke vrijheid bestaan.",
    },
    {
        question: "Wie was de leider van het Italiaanse fascisme?",
        type: "open",
        correctAnswer: "Benito Mussolini",
    },
    {
        question:
            "Wat is een van de belangrijkste kenmerken van totalitarisme?",
        type: "open",
        correctAnswer:
            "Het volledige controle hebben over het privéleven van burgers, inclusief hun gedachten en overtuigingen.",
    },
    {
        question: "Noem een land waar de dictatuur nog steeds heerst.",
        type: "open",
        correctAnswer: "Noord-Korea",
    },
    {
        question: "Wat zijn de gevaren van een dictatoriaal regime?",
        type: "open",
        correctAnswer:
            "De gevaren van een dictatoriaal regime zijn onderdrukking van de bevolking, schending van mensenrechten, gebrek aan politieke vrijheid en de concentratie van macht in de handen van één persoon of een kleine groep.",
    },
];

startBtn.addEventListener("click", startQuiz);

function startQuiz() {
    startBtn.classList.add("hide");
    showQuestion(questions[currentQuestionIndex]);
}

function showQuestion(question) {
    resetState();

    if (question.type === "multiple-choice") {
        quizContainer.classList.remove("hide");
        openQuestionContainer.classList.add("hide");

        questionText.textContent = question.question;
        answerButtons.forEach((button, index) => {
            if (question.answers[index]) {
                button.textContent = question.answers[index].text;
                button.classList.remove("correct", "wrong", "hide");
                button.disabled = false;
                button.onclick = () =>
                    selectAnswer(button, question.answers[index].correct);
            } else {
                button.classList.add("hide");
            }
        });
    } else if (question.type === "open") {
        quizContainer.classList.add("hide");
        openQuestionContainer.classList.remove("hide");

        openQuestionText.textContent = question.question;
        openAnswerInput.value = ""; // Leeg veld bij een nieuwe vraag
        reviewContainer.classList.add("hide");
    }
}

function resetState() {
    nextBtn.classList.add("hide");
    reviewContainer.classList.add("hide");
    answerButtons.forEach((button) => {
        button.classList.remove("correct", "wrong");
        button.disabled = false;
    });
}

function selectAnswer(button, isCorrect) {
    const correctClass = isCorrect ? "correct" : "wrong";
    button.classList.add(correctClass);
    answerButtons.forEach((button) => (button.disabled = true));
    nextBtn.classList.remove("hide");
    nextBtn.onclick = () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion(questions[currentQuestionIndex]);
        } else {
            showQuizComplete();
        }
    };
}

submitAnswerButton.addEventListener("click", () => {
    const userAnswer = openAnswerInput.value.trim().toLowerCase();
    const correctAnswer =
        questions[currentQuestionIndex].correctAnswer.toLowerCase();

    reviewContainer.classList.remove("hide");
    if (userAnswer === correctAnswer) {
        correctAnswerText.textContent = "Goed gedaan! Je antwoord is correct.";
    } else {
        correctAnswerText.textContent = `Niet helemaal correct. Het juiste antwoord is: ${questions[currentQuestionIndex].correctAnswer}`;
    }

    nextBtn.classList.remove("hide");
    nextBtn.onclick = () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion(questions[currentQuestionIndex]);
        } else {
            showQuizComplete();
        }
    };
});

function showQuizComplete() {
    alert("Je hebt de quiz afgerond!");
    currentQuestionIndex = 0;
    startBtn.classList.remove("hide");
    quizContainer.classList.add("hide");
}
