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
            question: 'Wat is een kenmerk van democratie?',
            answers: [
                { text: 'Vrijheid', correct: true },
                { text: 'Dictatuur', correct: false },
                { text: 'Onderdrukking', correct: false },
                { text: 'Censuur', correct: false }
            ]
        },
        {
            question: 'Wat is democratie?',
            answers: [
                { text: 'Dictatuur', correct: false },
                { text: 'Rijkdom', correct: false },
                { text: 'Volk', correct: true },
                { text: 'Koning', correct: false }
            ]
        },
        {
            question: 'Welk type democratie kent Nederland?',
            answers: [
                { text: 'Direct', correct: false },
                { text: 'Oligarchie', correct: false },
                { text: 'Autocratie', correct: false },
                { text: 'Parlementair', correct: true }
            ]
        },
        {
            question: 'Wat is een kenmerk van een democratische rechtsstaat?',
            answers: [
                { text: 'Censuur', correct: false },
                { text: 'Grondrechten', correct: true },
                { text: 'Dwang', correct: false },
                { text: 'Corruptie', correct: false }
            ]
        },
        {
            question: 'Wie maakt de wetten in Nederland?',
            answers: [
                { text: 'Parlement', correct: true },
                { text: 'Koning', correct: false },
                { text: 'Burgers', correct: false },
                { text: 'Politie', correct: false }
            ]
        },
        {
            question: 'Wat is een referendum?',
            answers: [
                { text: 'Belasting', correct: false },
                { text: 'Dictatuur', correct: false },
                { text: 'Volksstemming', correct: true },
                { text: 'Oorlog', correct: false }
            ]
        },
        {
            question: 'Wat betekent trias politica?',
            answers: [
                { text: 'Eénmacht', correct: false },
                { text: 'Volksstem', correct: false },
                { text: 'Driemachten', correct: true },
                { text: 'Regering', correct: false }
            ]
        },
        {
            question: 'Wie is het staatshoofd van Nederland?',
            answers: [
                { text: 'Premier', correct: false },
                { text: 'Koning', correct: true },
                { text: 'Minister', correct: false },
                { text: 'Voorzitter', correct: false }
            ]
        },
        {
            question: 'Welke macht controleert de regering?',
            answers: [
                { text: 'Wetgevend', correct: true },
                { text: 'Uitvoerend', correct: false },
                { text: 'Rechterlijk', correct: false },
                { text: 'Politie', correct: false }
            ]
        },
        {
            question: 'Hoe vaak zijn er Tweede Kamerverkiezingen?',
            answers: [
                { text: '2 jaar', correct: false },
                { text: '4 jaar', correct: true },
                { text: '6 jaar', correct: false },
                { text: '8 jaar', correct: false }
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
