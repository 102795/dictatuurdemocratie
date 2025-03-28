document.addEventListener("DOMContentLoaded", function () {
    const startButton = document.getElementById("start-btn");
    const nextButton = document.getElementById("next-btn");
    const answerButtons = document.querySelectorAll(".answer-btn");
    const questionText = document.getElementById("question-text");
    const quizContainer = document.getElementById("quiz-container");
    const startContainer = document.querySelector(".start-container");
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
            question: "Wat is een kenmerk van een dictatuur?",
            answers: [
                {
                    text: "Macht is verdeeld over meerdere instellingen",
                    correct: false,
                },
                {
                    text: "De machthebbers hebben volledige controle",
                    correct: true,
                },
                {
                    text: "Er is volledige vrijheid van meningsuiting",
                    correct: false,
                },
                { text: "Er is een scheiding der machten", correct: false },
            ],
        },
        {
            question:
                "Wat is typisch voor een dictatuur in termen van rechten en vrijheden?",
            answers: [
                {
                    text: "Burgers hebben uitgebreide vrijheden en rechten",
                    correct: false,
                },
                {
                    text: "De rechten van burgers zijn vaak sterk beperkt",
                    correct: true,
                },
                {
                    text: "Burgers kunnen hun machthebbers controleren",
                    correct: false,
                },
                {
                    text: "Er is volledige scheiding der machten",
                    correct: false,
                },
            ],
        },
        {
            question:
                "Wat is een vaak voorkomende eigenschap van machthebbers in een dictatuur?",
            answers: [
                {
                    text: "Ze nemen besluiten met toestemming van het parlement",
                    correct: false,
                },
                {
                    text: "Ze worden gebonden door wetten en internationale verdragen",
                    correct: false,
                },
                {
                    text: "Ze hebben absolute macht en kunnen besluiten zonder toestemming van andere instellingen",
                    correct: true,
                },
                {
                    text: "Ze zijn afhankelijk van verkiezingen",
                    correct: false,
                },
            ],
        },
        {
            question:
                "Wat wordt vaak gebruikt in dictaturen om de macht van de leider te versterken?",
            answers: [
                { text: "Democratische processen", correct: false },
                { text: "Een cultus van persoonlijkheid", correct: true },
                { text: "Vrije pers en meningsuiting", correct: false },
                { text: "Verkiezingen met meerdere partijen", correct: false },
            ],
        },
        {
            question:
                "Wat is de situatie in Noord-Korea onder leiding van de familie Kim?",
            answers: [
                {
                    text: "De bevolking heeft volledige politieke vrijheid",
                    correct: false,
                },
                {
                    text: "De bevolking leeft onder zware repressie en de machthebbers hebben volledige controle",
                    correct: true,
                },
                {
                    text: "Er is sprake van een democratisch systeem",
                    correct: false,
                },
                {
                    text: "Er is een sterke scheiding der machten",
                    correct: false,
                },
            ],
        },
        {
            question: "Wat ontbreekt vaak in een dictatuur?",
            answers: [
                { text: "Scheiding der machten", correct: true },
                { text: "Volledige controle van de bevolking", correct: false },
                { text: "Grondwet en democratische processen", correct: false },
                { text: "Verkiezingen en politieke partijen", correct: false },
            ],
        },
        {
            question:
                "Wat gebeurt er vaak als dictaturen interne of externe druk ervaren?",
            answers: [
                { text: "Ze worden sterker", correct: false },
                { text: "Ze kunnen uiteenvallen", correct: true },
                { text: "Ze worden democratischer", correct: false },
                {
                    text: "Ze worden meer gecontroleerd door het parlement",
                    correct: false,
                },
            ],
        },
        {
            question: "Wat gebeurt er vaak in een dictatuur met oppositie?",
            answers: [
                {
                    text: "De oppositie krijgt volledige vrijheid om zich uit te spreken",
                    correct: false,
                },
                { text: "De oppositie wordt vaak onderdrukt", correct: true },
                {
                    text: "De oppositie mag vrije verkiezingen organiseren",
                    correct: false,
                },
                {
                    text: "De oppositie krijgt dezelfde rechten als de machthebbers",
                    correct: false,
                },
            ],
        },
        {
            question: "In een dictatuur, wie heeft de macht?",
            answers: [
                {
                    text: "Een groep van democratisch gekozen volksvertegenwoordigers",
                    correct: false,
                },
                {
                    text: "Een persoon of een kleine groep mensen",
                    correct: true,
                },
                { text: "De bevolking", correct: false },
                { text: "De rechterlijke macht", correct: false },
            ],
        },
        {
            question:
                "Wat is de belangrijkste manier waarop dictaturen zich van democratische landen onderscheiden?",
            answers: [
                { text: "Er is een scheiding der machten", correct: false },
                {
                    text: "De macht is geconcentreerd in de handen van de machthebbers",
                    correct: true,
                },
                {
                    text: "Burgers kunnen hun machthebbers kiezen",
                    correct: false,
                },
                { text: "Er is veel politieke vrijheid", correct: false },
            ],
        },

        {
            question: "Wat zijn de belangrijkste kenmerken van een dictatuur?",
            type: "open",
            correctAnswer:
                "De macht is geconcentreerd in de handen van één persoon of een kleine groep, er is geen scheiding der machten, en de rechten van burgers zijn sterk beperkt.",
        },
        {
            question:
                "Waarom is de vrijheid van meningsuiting vaak beperkt in een dictatuur?",
            type: "open",
            correctAnswer:
                "Omdat de machthebbers in een dictatuur vaak proberen oppositie en kritiek te onderdrukken om hun macht te behouden.",
        },
        {
            question:
                "Welke gevolgen heeft het gebrek aan een scheiding der machten in een dictatuur?",
            type: "open",
            correctAnswer:
                "Het betekent dat de machthebbers ongecontroleerd kunnen handelen, zonder checks and balances van andere staatsinstellingen zoals het parlement of de rechterlijke macht, wat leidt tot machtsmisbruik.",
        },

        {
            question: "Wat betekent 'absolute macht' in een dictatuur?",
            type: "open",
            correctAnswer:
                "De machthebber heeft volledige controle zonder dat er een controlemechanisme is om hen ter verantwoording te roepen",
        },
        {
            question: "Wat is de rol van de wetten in een dictatuur?",
            type: "open",
            correctAnswer:
                "In veel dictaturen zijn de machthebbers niet gebonden aan de wetten van het land of internationale verdragen",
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
