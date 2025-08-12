const cells = document.querySelectorAll('.cell');
const resultScreen = document.getElementById('result-screen');
const resultMessage = document.getElementById('result-message');
const newGameButton = document.getElementById('new-game-btn');

let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];

const checkWinner = () => {
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
        [0, 4, 8], [2, 4, 6]             // Diagonals
    ];

    for (const [a, b, c] of winPatterns) {
        if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
            return gameBoard[a];
        }
    }
    return null;
};

const checkDraw = () => {
    return gameBoard.every(cell => cell !== '');
};

const handleCellClick = (index) => {
    if (gameBoard[index] !== '') return; // Cell is already occupied
    gameBoard[index] = currentPlayer;
    cells[index].textContent = currentPlayer;

    const winner = checkWinner();
    if (winner) {
        resultMessage.textContent = `${winner} Wins!`;
        resultScreen.style.display = 'block';
        return;
    }

    if (checkDraw()) {
        resultMessage.textContent = "It's a Draw!";
        resultScreen.style.display = 'block';
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
};

const resetGame = () => {
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    cells.forEach(cell => cell.textContent = '');
    resultScreen.style.display = 'none';
    currentPlayer = 'X';
};

cells.forEach((cell, index) => {
    cell.addEventListener('click', () => handleCellClick(index));
});
newGameButton.addEventListener('click', resetGame);
