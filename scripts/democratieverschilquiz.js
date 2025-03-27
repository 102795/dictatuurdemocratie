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
            question: '',
            answers: [
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: '',
            answers: [
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: '',
            answers: [
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: '',
            answers: [
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: '',
            answers: [
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: '',
            answers: [
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: '',
            answers: [
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: '',
            answers: [
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: '',
            answers: [
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: '',
            answers: [
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: '',
            answers: [
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: '',
            answers: [
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: '',
            answers: [
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: '',
            answers: [
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: '',
            answers: [
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false },
                { text: '', correct: false }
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
