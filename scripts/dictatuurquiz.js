document.addEventListener('DOMContentLoaded', function() {
    const startButton = document.getElementById('start-btn');
    const nextButton = document.getElementById('next-btn');
    const answerButtons = document.querySelectorAll('.answer-btn');
    const questionText = document.getElementById('question-text');
    const quizContainer = document.getElementById('quiz-container');
    const startContainer = document.querySelector('.start-container');

    let currentQuestionIndex = 0;

    const questions = [
        {
            question: 'Wat is een kenmerk van dictatuur?',
            answers: [
                { text: 'Vrijheid', correct: false },
                { text: 'Persoonsverheerlijking', correct: true },
                { text: 'Onderdrukking', correct: false },
                { text: 'Censuur', correct: false }
            ]
        },
        {
            question: 'vraag',
            answers: [
                { text: 'a', correct: false },
                { text: 'b', correct: true },
                { text: 'c', correct: false },
                { text: 'd', correct: false }
            ]
        },
        {
            question: 'vraag',
            answers: [
                { text: '', correct: false },
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: 'vraag',
            answers: [
                { text: '', correct: false },
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: 'vraag',
            answers: [
                { text: '', correct: false },
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: 'vraag',
            answers: [
                { text: '', correct: false },
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
        {
            question: 'vraag',
            answers: [
                { text: '', correct: false },
                { text: '', correct: true },
                { text: '', correct: false },
                { text: '', correct: false }
            ]
        },
    ];

    // Start button click handler
    startButton.addEventListener('click', startQuiz);

    function startQuiz() {
        startContainer.classList.add('hide');
        quizContainer.classList.remove('hide');
        showQuestion(questions[currentQuestionIndex]);
    }

    function showQuestion(question) {
        questionText.innerText = question.question;
        nextButton.classList.add('hide');

        answerButtons.forEach((button, index) => {
            button.innerText = question.answers[index].text;
            button.classList.remove('correct', 'wrong');
            button.disabled = false;
            button.onclick = () => selectAnswer(button, question.answers[index].correct);
        });
    }

    function selectAnswer(selectedButton, isCorrect) {
        // Highlight the selected answer
        selectedButton.classList.add(isCorrect ? 'correct' : 'wrong');

        // Disable all buttons after answering
        answerButtons.forEach(button => {
            button.disabled = true;
        });

        // Show the next button
        nextButton.classList.remove('hide');
    }

    // Next button click handler
    nextButton.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion(questions[currentQuestionIndex]);
        } else {
            alert("Quiz Completed! 🎉");
            // Reset quiz
            currentQuestionIndex = 0;
            quizContainer.classList.add('hide');
            startContainer.classList.remove('hide');
        }
    });
});