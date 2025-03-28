document.addEventListener('DOMContentLoaded', function() {
    const startButton = document.getElementById('start-btn');
    const nextButton = document.getElementById('next-btn');
    const answerButtons = document.querySelectorAll('.answer-btn');
    const questionText = document.getElementById('question-text');
    const quizContainer = document.getElementById('quiz-container');
    const startContainer = document.querySelector('.start-container');
    const openQuestionContainer = document.getElementById(
        "open-question-container"
    );
    const openAnswerInput = document.getElementById("open-answer");
    const submitAnswerButton = document.getElementById("submit-answer");
    const reviewContainer = document.getElementById("review-container");
    const revealAnswerButton = document.createElement("button");
    revealAnswerButton.innerText = "Reveal Answer";
    revealAnswerButton.classList.add("hide");
    reviewContainer.appendChild(revealAnswerButton);

    let currentQuestionIndex = 0;
    let score = 0;

    const questions = [
        {
            question: 'Wie kiest de regeringsleider in Nederland?',
            answers: [
                { text: 'Het Volk', correct: false },
                { text: 'Het Senaat', correct: false },
                { text: 'De Koning', correct: true },
                { text: 'Het Parlement', correct: false }
            ]
        },
        {
            question: 'Wie is in de Verenigde Staten zowel staatshoofd als regeringsleider?',
            answers: [
                { text: 'De President', correct: true },
                { text: 'De Premier', correct: false },
                { text: 'De Koning', correct: false },
                { text: 'Het Senaat', correct: false }
            ]
        },
        {
            question: 'Wie kan in Nederland de regering wegsturen?',
            answers: [
                { text: 'De Koning', correct: false },
                { text: 'Het Parlement', correct: true },
                { text: 'De President', correct: false },
                { text: 'Het Senaat', correct: false }
            ]
        },
        {
            question: 'Wat kunnen rechters in de Verenigde Staten doen met wetten?',
            answers: [
                { text: 'Goedkeuren', correct: false },
                { text: 'Schrijven', correct: false },
                { text: 'Ongeldig verklaren ', correct: true },
                { text: 'Veranderen', correct: false }
            ]
        },
        {
            question: 'Waar zijn verkiezingscampagnes duurder?',
            answers: [
                { text: 'Geen verschil', correct: false },
                { text: 'Nederland', correct: false },
                { text: 'Verenigde Staten', correct: true },
                { text: 'Duitsland', correct: false }
            ]
        },
        {
            question: 'Wie controleert de regering in Nederland?',
            answers: [
                { text: 'De President', correct: false },
                { text: 'De Koning', correct: false },
                { text: 'Het Senaat', correct: false },
                { text: 'Het Parlement', correct: true }
            ]
        },
        {
            question: 'Waar gelden strengere stemregels?',
            answers: [
                { text: 'Nederland', correct: false },
                { text: 'Verenigde Staten', correct: true },
                { text: 'Beide', correct: false },
                { text: 'Geen verschil', correct: false }
            ]
        },
        {
            question: 'Wie heeft de meeste macht in Nederland?',
            answers: [
                { text: 'Het Parlement', correct: true },
                { text: 'De Premier', correct: false },
                { text: 'De Koning', correct: false },
                { text: 'De President', correct: false }
            ]
        },
        {
            question: 'Hoe wordt in Nederland de regering gevormd?',
            answers: [
                { text: 'Door de president', correct: false },
                { text: 'Door een partij', correct: false },
                { text: 'Door de koning', correct: false },
                { text: 'Door het parlement', correct: true }
            ]
        },
        {
            question: 'Wat is het belangrijkste verschil tussen de democratieën van Nederland en de Verenigde Staten?',
            answers: [
                { text: 'Geen politieke partijen in de VS', correct: false },
                { text: 'Alleen directe verkiezingen in Nederland', correct: false },
                { text: 'Het parlementair en presidentieel systeem', correct: true },
                { text: 'Geen grondwet in de VS', correct: false }
            ]
        },
        {
            question: "Wie heeft de meeste invloed op de wetgeving in Nederland?",
            type: "open",
            correctAnswer:
                "Het parlement",
        },
        {
            question: "Wat is het belangrijkste kenmerk van het kiesstelsel in de Verenigde Staten?",
            type: "open",
            correctAnswer:
                "Districten met meerderheidsstemmen",
        },
        {
            question: "Wie kan zelfstandig verdragen sluiten?",
            type: "open",
            correctAnswer:
                "De President",
        },
        {
            question: "Wat kan de Amerikaanse president doen met wetten?",
            type: "open",
            correctAnswer:
                "Veto uitspreken",
        },
        {
            question: "Wat voor regeringssysteem heeft Nederland?",
            type: "open",
            correctAnswer:
                "Parlementair",
        },
    ];


    function shuffleArray(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }

    shuffleArray(questions);

    startButton.addEventListener("click", startQuiz);

    function startQuiz() {
        startContainer.classList.add("hide");
        quizContainer.classList.remove("hide");
        score = 0;
        currentQuestionIndex = 0;
        showQuestion(questions[currentQuestionIndex]);
    }

    function showQuestion(question) {
        questionText.innerText = question.question;
        nextButton.classList.add("hide");
        openQuestionContainer.classList.add("hide");
        document
            .getElementById("multiple-choice-container")
            .classList.remove("hide");
        reviewContainer.classList.add("hide");
        revealAnswerButton.classList.add("hide");

        if (question.type === "open") {
            openQuestionContainer.classList.remove("hide");
            document
                .getElementById("multiple-choice-container")
                .classList.add("hide");
            openAnswerInput.value = "";
            submitAnswerButton.disabled = true;

            openAnswerInput.addEventListener("input", () => {
                submitAnswerButton.disabled =
                    openAnswerInput.value.trim() === "";
            });

            submitAnswerButton.onclick = () => {
                // Toon de hint na indienen en activeer de knop "Volgende vraag"
                showHintModal(question.correctAnswer);
                nextButton.classList.remove("hide"); // "Volgende vraag" knop wordt zichtbaar

                reviewContainer.innerHTML = `<p>Was jouw antwoord correct?</p>
                    <button id="self-evaluate-yes">Goed</button>
                    <button id="self-evaluate-no">Fout</button>`;
                reviewContainer.classList.remove("hide");
            };
        } else {
            shuffleArray(question.answers);
            answerButtons.forEach((button, index) => {
                button.innerText = question.answers[index].text;
                button.classList.remove("correct", "wrong");
                button.disabled = false;
                button.onclick = () =>
                    selectAnswer(button, question.answers[index].correct);
            });
        }
    }

    function selectAnswer(selectedButton, isCorrect) {
        selectedButton.classList.add(isCorrect ? "correct" : "wrong");
        if (isCorrect) {
            score++;
        }
        answerButtons.forEach((button) => {
            button.disabled = true;
        });
        nextButton.classList.remove("hide");
    }

    nextButton.addEventListener("click", () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion(questions[currentQuestionIndex]);
        } else {
            let percentage = (score / questions.length) * 100;
            let message =
                percentage === 100
                    ? "🌟 Perfecte score! Geweldig gedaan! 🎉"
                    : percentage >= 80
                    ? "👍 Geweldig werk! Je bent bijna perfect!"
                    : percentage >= 50
                    ? "🙂 Goed gedaan! Maar er is ruimte voor verbetering."
                    : "😅 Blijf oefenen! Je kunt het beter doen de volgende keer.";

            alert(
                `Quiz voltooid! 🎉 Je score: ${score}/${questions.length} (${percentage}%)\n${message}`
            );

            currentQuestionIndex = 0;
            score = 0;
            quizContainer.classList.add("hide");
            startContainer.classList.remove("hide");
        }
    });

    // Functie voor het tonen van de hint pop-up
    function showHintModal(answer) {
        const modal = document.createElement("div");
        modal.classList.add("hint-modal");
        modal.innerHTML = `
            <div class="hint-content">
                <h2>Juiste Antwoord</h2>
                <p>${answer}</p>
                <button id="close-modal-btn">Sluit</button>
            </div>
        `;
        document.body.appendChild(modal);

        document
            .getElementById("close-modal-btn")
            .addEventListener("click", () => {
                modal.remove();
            });
    }
});
