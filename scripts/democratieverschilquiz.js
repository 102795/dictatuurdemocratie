document.addEventListener('DOMContentLoaded', function() {
    const startButton = document.getElementById('start-btn');
    const nextButton = document.getElementById('next-btn');
    const answerButtons = document.querySelectorAll('.answer-btn');
    const questionText = document.getElementById('question-text');
    const quizContainer = document.getElementById('quiz-container');
    const startContainer = document.querySelector('.start-container');

    let currentQuestionIndex = 0;
    let score = 0;

    const questions = [
        {
            question: 'Wat voor regeringssysteem heeft Nederland?',
            answers: [
                { text: 'Parlementair', correct: true },
                { text: 'Presidentieel', correct: false },
                { text: 'Dictatoriaal', correct: false },
                { text: 'Federaal', correct: false }
            ]
        },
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
            question: 'Wat kan de Amerikaanse president doen met wetten?',
            answers: [
                { text: 'Veto uitspreken', correct: true },
                { text: 'Veranderen', correct: false },
                { text: 'Goedkeuren', correct: false },
                { text: 'Afschaffen', correct: false }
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
            question: 'Wie kan zelfstandig verdragen sluiten?',
            answers: [
                { text: 'De Premier', correct: false },
                { text: 'De Koning', correct: false },
                { text: 'De President', correct: true },
                { text: 'Het Parlement', correct: false }
            ]
        },
        {
            question: 'Wat is het belangrijkste kenmerk van het kiesstelsel in de Verenigde Staten?',
            answers: [
                { text: 'Evenredige vertegenwoordiging', correct: false },
                { text: 'Districten met meerderheidsstemmen', correct: true },
                { text: 'Kiescollege', correct: false },
                { text: 'Politieke partij-lijsten', correct: false }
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
            question: 'Wie heeft de meeste invloed op de wetgeving in Nederland?',
            answers: [
                { text: 'Het Parlement', correct: true },
                { text: 'De Koning', correct: false },
                { text: 'De President', correct: false },
                { text: 'Het Senaat', correct: false }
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
    ];


    function shuffleArray(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]]; // Swap elementen
        }
    }


    startButton.addEventListener('click', startQuiz);

    function startQuiz() {

        shuffleArray(questions);
        startContainer.classList.add('hide');
        quizContainer.classList.remove('hide');
        score = 0;
        currentQuestionIndex = 0;
        showQuestion(questions[currentQuestionIndex]);
    }

    function showQuestion(question) {
        questionText.innerText = question.question;

       
        shuffleArray(question.answers);

        nextButton.classList.add('hide');

        answerButtons.forEach((button, index) => {
            button.innerText = question.answers[index].text;
            button.classList.remove('correct', 'wrong');
            button.disabled = false;
            button.onclick = () => selectAnswer(button, question.answers[index].correct);
        });
    }

    function selectAnswer(selectedButton, isCorrect) {
        selectedButton.classList.add(isCorrect ? 'correct' : 'wrong');

        if (isCorrect) {
            score++;
        }

        answerButtons.forEach(button => {
            button.disabled = true;
        });

        nextButton.classList.remove('hide');
    }

    nextButton.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion(questions[currentQuestionIndex]);
        } else {
            let percentage = (score / questions.length) * 100;
            let message = "";
    
            if (percentage === 100) {
                message = "🌟 Perfecte score! Geweldig gedaan! 🎉";
            } else if (percentage >= 80) {
                message = "👍 Geweldig werk! Je bent bijna perfect!";
            } else if (percentage >= 50) {
                message = "🙂 Goed gedaan! Maar er is ruimte voor verbetering.";
            } else {
                message = "😅 Blijf oefenen! Je kunt het beter doen de volgende keer.";
            }
    
            alert(`Quiz voltooid! 🎉 Je score: ${score}/${questions.length} (${percentage}%)\n${message}`);
    
            currentQuestionIndex = 0;
            score = 0; 
            quizContainer.classList.add('hide');
            startContainer.classList.remove('hide');
        }
    });
});
