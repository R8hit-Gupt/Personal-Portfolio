
const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const scoreXDisplay = document.getElementById("scoreX");

const scoreODisplay = document.getElementById("scoreO");

const newGameBtn = document.getElementById("newGame");

const resetGameBtn = document.getElementById("resetGame");


// Game variables
let currentPlayer = "X";

let gameActive = true;

let scoreX = 0;

let scoreO = 0;

let gameBoard = ["", "", "", "", "", "", "", "", ""];


// All winning combinations
const winningCombinations = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]

];


// Click on a cell
cells.forEach((cell, index) => {

    cell.addEventListener("click", function () {

        if (gameBoard[index] !== "" || !gameActive) {
            return;
        }

        // Store player's move
        gameBoard[index] = currentPlayer;

        cell.textContent = currentPlayer;

        cell.classList.add(currentPlayer.toLowerCase());

        // Check winner
        checkWinner();

    });

});


// Check winner
function checkWinner() {

    let winnerFound = false;

    for (let combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            gameBoard[a] !== "" &&
            gameBoard[a] === gameBoard[b] &&
            gameBoard[b] === gameBoard[c]
        ) {

            winnerFound = true;

            break;

        }

    }

    if (winnerFound) {

        statusText.textContent = "Player " + currentPlayer + " Wins! 🎉";

        gameActive = false;

        if (currentPlayer === "X") {

            scoreX++;

            scoreXDisplay.textContent = scoreX;

        } else {

            scoreO++;

            scoreODisplay.textContent = scoreO;

        }

        return;

    }


    // Check draw
    if (!gameBoard.includes("")) {

        statusText.textContent = "It's a Draw! 🤝";

        gameActive = false;

        return;

    }


    // Change player
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = "Player " + currentPlayer + "'s Turn";

}


// Start a new round
function startNewGame() {

    currentPlayer = "X";

    gameActive = true;

    gameBoard = ["", "", "", "", "", "", "", "", ""];

    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove("x", "o");

    });

    statusText.textContent = "Player X's Turn";

}


// Reset complete score
function resetScore() {

    scoreX = 0;

    scoreO = 0;

    scoreXDisplay.textContent = 0;

    scoreODisplay.textContent = 0;

    startNewGame();

}


// Button events
newGameBtn.addEventListener("click", startNewGame);

resetGameBtn.addEventListener("click", resetScore);
