const statusElement = document.getElementById('status');
const cells = document.querySelectorAll('.cell');
const restartBtn = document.getElementById('restart-btn');
const xScoreDisplay = document.getElementById('score-x');
const oScoreDisplay = document.getElementById('score-o');
const drawScoreDisplay = document.getElementById('score-draws');

let currentPlayer = 'X';
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];
let scores = { X: 0, O: 0, draws: 0 };

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

function handleCellClick(e) {
    const clickedCell = e.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    if (gameState[clickedCellIndex] !== "" || !gameActive) return;

    updateCell(clickedCell, clickedCellIndex);
    checkResult();
}

function updateCell(cell, index) {
    gameState[index] = currentPlayer;
    cell.innerText = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
}

function checkResult() {
    let roundWon = false;
    let winningCombination = [];

    for (let condition of winningConditions) {
        let a = gameState[condition[0]];
        let b = gameState[condition[1]];
        let c = gameState[condition[2]];

        if (a === '' || b === '' || c === '') continue;
        
        if (a === b && b === c) {
            roundWon = true;
            winningCombination = condition;
            break;
        }
    }

    if (roundWon) {
        statusElement.innerHTML = `<span>Player ${currentPlayer} Wins!</span>`;
        highlightWinner(winningCombination);
        scores[currentPlayer]++;
        updateScoreboard();
        gameActive = false;
        return;
    }

    if (!gameState.includes("")) {
        statusElement.innerText = "It's a Draw!";
        scores.draws++;
        updateScoreboard();
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusElement.innerHTML = `Player <span>${currentPlayer}</span>'s Turn`;
}

function highlightWinner(indices) {
    indices.forEach(index => {
        cells[index].classList.add('win');
    });
}

function updateScoreboard() {
    xScoreDisplay.innerText = scores.X;
    oScoreDisplay.innerText = scores.O;
    drawScoreDisplay.innerText = scores.draws;
}

function restartGame() {
    currentPlayer = "X";
    gameActive = true;
    gameState = ["", "", "", "", "", "", "", "", ""];
    statusElement.innerHTML = `Player <span>X</span>'s Turn`;
    cells.forEach(cell => {
        cell.innerText = "";
        cell.classList.remove('x', 'o', 'win');
    });
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartGame);