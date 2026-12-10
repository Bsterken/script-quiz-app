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






// Game variables
let playerName = "";
let currentIndex = 0;
let correctCount = 0;
let score = 0;
let streak = 0;
let bestScore = 0;
let answered = false;
let results = [];
