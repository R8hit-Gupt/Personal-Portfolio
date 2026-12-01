
let userScore = 0;
let computerScore = 0;

// Computer randomly selects a move
function getComputerChoice() {

    let choices = ["rock", "paper", "scissors"];

    let randomIndex = Math.floor(Math.random() * 3);

    return choices[randomIndex];
}

// Main game function
function playGame(userChoice) {

    let computerChoice = getComputerChoice();

    let result = "";

    // Check the winner
    if (userChoice === computerChoice) {

        result = "It's a Draw!";

    } 
    else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {

        result = "You Win! 🎉";
        userScore++;

    } 
    else {

        result = "Computer Wins! 🤖";
        computerScore++;

    }

    // Update result
    document.getElementById("result").innerText = result;

    // Update scores
    document.getElementById("user-score").innerText = userScore;

    document.getElementById("computer-score").innerText = computerScore;

    // Show both moves
    document.getElementById("moves").innerText =
        "Your Move: " + userChoice +
        " | Computer Move: " + computerChoice;
}

// Reset game
function resetGame() {

    userScore = 0;
    computerScore = 0;

    document.getElementById("user-score").innerText = 0;

    document.getElementById("computer-score").innerText = 0;

    document.getElementById("result").innerText = "Make Your Move!";

    document.getElementById("moves").innerText =
        "Your Move: - | Computer Move: -";
}
