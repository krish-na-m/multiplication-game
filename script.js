// State variables
let num1 = 0;
let num2 = 0;
let correctAnswer = 0;
let correctScore = 0;
let incorrectScore = 0;
let isShowingResult = false;

// Elements
const equationDisplay = document.getElementById('equation-display');
const userAnswerInput = document.getElementById('user-answer');
const actionBtn = document.getElementById('action-btn');
const feedbackArea = document.getElementById('feedback-area');
const correctCountEl = document.getElementById('correct-count');
const incorrectCountEl = document.getElementById('incorrect-count');

// Initialize the game
function generateQuestion() {
    // Generates dynamic random numbers from 2 to 12
    num1 = Math.floor(Math.random() * 11) + 2;
    num2 = Math.floor(Math.random() * 11) + 2;
    correctAnswer = num1 * num2;

    equationDisplay.textContent = `${num1} × ${num2}`;
    userAnswerInput.value = '';
    userAnswerInput.style.display = 'inline-block';
    feedbackArea.style.display = 'none';

    // Reset button behavior to Submission Mode
    actionBtn.textContent = "Submit Answer";
    actionBtn.className = "btn-submit";
    actionBtn.setAttribute("onclick", "handleSubmit()");

    isShowingResult = false;
    setTimeout(() => userAnswerInput.focus(), 50);
}

function handleSubmit() {
    const userInputValue = userAnswerInput.value.trim();

    // Guard clause for empty input
    if (userInputValue === '') return;

    const userAnswer = parseInt(userInputValue, 10);
    userAnswerInput.style.display = 'none';
    feedbackArea.style.display = 'block';

    if (userAnswer === correctAnswer) {
        correctScore++;
        correctCountEl.textContent = correctScore;
        feedbackArea.textContent = "CORRECT! 🎉";
        feedbackArea.className = "feedback-message correct";
    } else {
        incorrectScore++;
        incorrectCountEl.textContent = incorrectScore;
        feedbackArea.textContent = `WRONG! ❌ (Ans: ${correctAnswer})`;
        feedbackArea.className = "feedback-message incorrect";
    }

    // Pivot button behavior to Progression Mode
    actionBtn.textContent = "Keep Playing ➡️";
    actionBtn.className = "btn-next";
    actionBtn.setAttribute("onclick", "generateQuestion()");
    actionBtn.focus();

    isShowingResult = true;
}

// Setup Event Listener for the 'Enter' key convenience
userAnswerInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        if (!isShowingResult) {
            handleSubmit();
        }
    }
});

// Fire up the first calculation on boot
generateQuestion();
