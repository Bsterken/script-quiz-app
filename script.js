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
    ]

// html elements
const startButton = document.getElementById("start-button");
const nameInput = document.getElementById("name-input");
const startMessage = document.getElementById("start-message");
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const title = document.getElementById("title");
const progress = document.getElementById("progress");
const questionText = document.getElementById("question");
const feedback = document.getElementById("feedback");

// Show the current question
function showQuestion() {
        progress.textContent = "Question " + (currentIndex + 1) + " of " + questions.length;

        questionText.textContent = questions[currentIndex];

        // Clear previous feedback
        feedback.textContent = "";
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






<<<<<<< Updated upstream
// Game variables
let playerName = "";
let currentIndex = 0;
let correctCount = 0;
let score = 0;
let streak = 0;
let bestScore = 0;
let answered = false;
let results = [];
=======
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
>>>>>>> Stashed changes
