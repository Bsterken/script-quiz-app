const questions =
    [
            "A small pine tree can grow in lungs of a human",
            "Cows have best friends",
            "Goldfish have a memory span of only 3 seconds",
            "The Moon has moonquakes",
            "There is a species of lizard that can squirt blood from its eyes",
            "There is a type of bird that sleeps while flying",
            "There is a species of jellyfish that can survive being frozen solid and then return to life by warming back up",
            "The Eiffel Tower can become shorter during winter",
    ];
const answers =
    [
            "False",
            "true",
            "false",
            "true",
            "true",
            "true",
            "false",
            "true"
    ];
// Game variables
let playerName = "";
let currentIndex = 0;
let correctCount = 0;
let score = 0;
let streak = 0;
let bestScore = 0;
let answered = false;
let results = [];

// HTML elements
const startButton = document.getElementById("start-button");
const nameInput = document.getElementById("name-input");
const startMessage = document.getElementById("start-message");
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const title = document.getElementById("title");
const progress = document.getElementById("progress");
const questionText = document.getElementById("question");
const feedback = document.getElementById("feedback");
const scoreText = document.getElementById("score");

// Show the current question
function showQuestion() {
        progress.textContent = "Question " + (currentIndex + 1) + " of " + questions.length;
        questionText.textContent = questions[currentIndex];

        // Clear previous feedback
        feedback.textContent = "";
        feedback.classList.remove("correct", "wrong");
        scoreText.textContent = "Score: " + score;
}

// Start button
startButton.addEventListener("click", function() {

        // Check if the player entered a name
        if (nameInput.value.trim() === "") {
                startMessage.textContent = "Please enter your name.";
        }
        else {
                playerName = nameInput.value;

                // Change the title
                title.textContent = "Good luck, " + playerName + "!";

                // Hide start screen and show quiz screen
                startScreen.classList.add("hidden");
                quizScreen.classList.remove("hidden");

                // Show the first question
                showQuestion();
        }
});
// Check if the answer is correct
function isCorrect(userAnswer, correctAnswer) {
        return userAnswer.toLowerCase() === correctAnswer.toLowerCase();
}

// Check the player's answer
function checkAnswer(userAnswer) {

        // Prevent answering twice
        if (answered) {
                return;
        }
        answered = true;
        if (isCorrect(userAnswer, answers[currentIndex])) {
                results[currentIndex] = true;
                correctCount++;
                streak++;
                score += 10;
                if (streak >= 3) {
                        score += 5;
                        feedback.textContent = "Correct! +15";
                }
                else {
                        feedback.textContent = "Correct! +10";
                }
                feedback.className = "correct";
        }
        else {
                results[currentIndex] = false;
                streak = 0;
                feedback.textContent = "Wrong.";
                feedback.className = "wrong";
        }
        // Update the score
        scoreText.textContent = "Score: " + score;
}

// True button
document.getElementById("true-button").addEventListener("click", function() {
        checkAnswer("true");
});

// False button
document.getElementById("false-button").addEventListener("click", function() {
        checkAnswer("false");
});

// Next button
document.getElementById("next-button").addEventListener("click", function() {

        // Only continue if the player has answered
        if (!answered) {
                return;
        }
        currentIndex++;
        answered = false;

        // Check if there are more questions
        if (currentIndex < questions.length) {
                showQuestion();
        }
        else {
                // End of quiz
                quizScreen.classList.add("hidden");
                document.getElementById("result-screen").classList.remove("hidden");
                document.getElementById("result").textContent =
                    playerName + ", your final score is " + score + " points!";
                if (score > bestScore) {
                        bestScore = score;
                }
                document.getElementById("best-score").textContent =
                    "Best score: " + bestScore;

                // Show the answers
                const answersList = document.getElementById("answers-list");
                answersList.innerHTML = "";

                for (let i = 0; i < questions.length; i++) {
                        let li = document.createElement("li");

                        li.textContent = questions[i] + " - " +
                            (results[i] ? "Correct" : "Wrong");

                        answersList.appendChild(li);
                }
        }
});
// Play again button
document.getElementById("again-button").addEventListener("click", function() {
        currentIndex = 0;
        correctCount = 0;
        score = 0;
        streak = 0;
        answered = false;
        results = [];
        startScreen.classList.remove("hidden");
        document.getElementById("result-screen").classList.add("hidden");
        nameInput.value = "";
        startMessage.textContent = "";
        title.textContent = "True or False quiz";
});