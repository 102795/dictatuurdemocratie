const answerButtons = document.querySelectorAll('.answer-btn');
const nextButton = document.getElementById('next-btn');
const questionText = document.getElementById('question-text');

let currentQuestionIndex = 0;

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
        question: '',
        answers: [
            { text: 'vraag', correct: false },
            { text: 'vraag', correct: true },
            { text: 'vraag', correct: false },
            { text: 'vraag', correct: false }
        ]
    },
    
        {
            question: '',
            answers: [
                { text: 'vraag', correct: false },
                { text: 'vraag', correct: true },
                { text: 'vraag', correct: false },
                { text: 'vraag', correct: false }
            ]
        },

        {
            question: '',
            answers: [
                { text: 'vraag', correct: false },
                { text: 'vraag', correct: true },
                { text: 'vraag', correct: false },
                { text: 'vraag', correct: false }
            ]
        },

        {
            question: '',
            answers: [
                { text: 'vraag', correct: false },
                { text: 'vraag', correct: true },
                { text: 'vraag', correct: false },
                { text: 'vraag', correct: false }
            ]
        },

        {
            question: '',
            answers: [
                { text: 'vraag', correct: false },
                { text: 'vraag', correct: true },
                { text: 'vraag', correct: false },
                { text: 'vraag', correct: false }
            ]
        },

        {
            question: '',
            answers: [
                { text: 'vraag', correct: false },
                { text: 'vraag', correct: true },
                { text: 'vraag', correct: false },
                { text: 'vraag', correct: false }
            ]
        },

        {
            question: '',
            answers: [
                { text: 'vraag', correct: false },
                { text: 'vraag', correct: true },
                { text: 'vraag', correct: false },
                { text: 'vraag', correct: false }
            ]
        },

        {
            question: '',
            answers: [
                { text: 'vraag', correct: false },
                { text: 'vraag', correct: true },
                { text: 'vraag', correct: false },
                { text: 'vraag', correct: false }
            ]
        },
];

function startQuiz() {
    showQuestion(questions[currentQuestionIndex]);
}

function showQuestion(question) {
    questionText.innerText = question.question;
    nextButton.classList.add('hide'); // Hide the next button initially

    answerButtons.forEach((button, index) => {
        button.innerText = question.answers[index].text;
        button.classList.remove('correct', 'wrong');
        button.disabled = false;
        button.onclick = () => handleAnswer(button, question.answers[index].correct);
    });
}

function handleAnswer(selectedButton, isCorrect) {
    // Remove highlights from previous question
    answerButtons.forEach(button => button.classList.remove('correct', 'wrong'));

    // Highlight only the selected answer
    selectedButton.classList.add(isCorrect ? 'correct' : 'wrong');

    // Disable all buttons after answering
    answerButtons.forEach(button => button.disabled = true);

    // Show the "Next" button
    nextButton.classList.remove('hide');
}

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion(questions[currentQuestionIndex]);
    } else {
        alert("Quiz Completed! 🎉");
        // Optionally, reset the quiz or navigate to another page
    }
});

// Start the quiz
startQuiz();
