let currentPlayer = 'X';
let cells = document.querySelectorAll('.cell');

function play(cell) {
    if (cell.textContent === '') {
        cell.textContent = currentPlayer;
        if (checkWin()) {
            alert(currentPlayer + ' wins!');
            endGame();
        } else if (checkDraw()) {
            alert('It\'s a draw!');
            endGame();
        } else {
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        }
    }
}

function checkWin() {
    const winConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontal
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Vertical
        [0, 4, 8], [2, 4, 6] // Diagonal
    ];

    return winConditions.some(condition => {
        const [a, b, c] = condition;
        return cells[a].textContent !== '' &&
            cells[a].textContent === cells[b].textContent &&
            cells[a].textContent === cells[c].textContent;
    });
}

function checkDraw() {
    return Array.from(cells).every(cell => cell.textContent !== '');
}

function endGame() {
    cells.forEach(cell => cell.removeAttribute('onclick'));
}
