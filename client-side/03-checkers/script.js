const BOARD_SIZE = 8;       
const CELL_SIZE = 80;      
const PIECE_RADIUS = 30;    

const COLORS = {
    lightCell: '#fbd3e0',
    darkCell: '#c2185b',
    whitePiece: '#f8fafc',
    whiteBorder: '#334155',
    blackPiece: '#0f172a',
    blackBorder: '#f8fafc',
    highlight: '#facc15',         
    moveDot: 'rgba(250, 204, 21, 0.85)',
    kingMark: '#f59e0b'                  
};

const DIAGONALS = {
    up: [{ row: -1, col: -1 }, { row: -1, col: 1 }],
    down: [{ row: 1, col: -1 }, { row: 1, col: 1 }]
};

const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');
const whiteCountText = document.getElementById('whiteCount');
const blackCountText = document.getElementById('blackCount');
const turnIndicator = document.getElementById('turnIndicator');
const resetButton = document.getElementById('resetButton');
const winnerModal = document.getElementById('winnerModal');
const winnerTitle = document.getElementById('winnerTitle');
const winnerReason = document.getElementById('winnerReason');
const playAgainButton = document.getElementById('playAgainButton');

const state = {
    board: [],               
    currentPlayer: 'white',  
    selected: null,         
    validMoves: [],          
    winner: null,           
    winReason: '',           
    chainPiece: null         
};

function isDarkCell(row, col) {
    return (row + col) % 2 === 1;
}

function isInsideBoard(row, col) {
    return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
}

function countPieces(color) {
    let total = 0;
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            const piece = state.board[row][col];
            if (piece && piece.color === color) {
                total++;
            }
        }
    }
    return total;
}
function getMousePos(event) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    return {
        x: (event.clientX - rect.left) * scaleX,
        y: (event.clientY - rect.top) * scaleY
    };
}
function getColorName(color) {
    if (color === 'white') {
        return 'Putih';
    }
    return 'Hitam';
}

function getOpponent(color) {
    if (color === 'white') {
        return 'black';
    }
    return 'white';
}
function resetGame() {
    state.board = [];

    for (let row = 0; row < BOARD_SIZE; row++) {
        const rowCells = [];

        for (let col = 0; col < BOARD_SIZE; col++) {
            let piece = null;

            if (isDarkCell(row, col)) {
                if (row <= 2) {
                    piece = { color: 'black', king: false };
                } else if (row >= 5) {
                    piece = { color: 'white', king: false };
                }
            }

            rowCells.push(piece);
        }

        state.board.push(rowCells);
    }

    state.currentPlayer = 'white';
    state.selected = null;
    state.validMoves = [];
    state.winner = null;
    state.winReason = '';
    state.chainPiece = null;
    render();
}
function getDirections(piece) {
    if (piece.king) {
        return DIAGONALS.up.concat(DIAGONALS.down);
    }
    if (piece.color === 'white') {
        return DIAGONALS.up;     
    }
    return DIAGONALS.down;       
}

function getValidMoves(row, col) {
    const piece = state.board[row][col];
    const moves = [];

    getDirections(piece).forEach(function (dir) {
        const nextRow = row + dir.row;
        const nextCol = col + dir.col;

        if (!isInsideBoard(nextRow, nextCol)) {
            return;
        }

        const target = state.board[nextRow][nextCol];

        if (target === null) {
            moves.push({ row: nextRow, col: nextCol, capture: null });
            return;
        }

        if (target.color !== piece.color) {
            const jumpRow = row + dir.row * 2;
            const jumpCol = col + dir.col * 2;

            if (isInsideBoard(jumpRow, jumpCol) && state.board[jumpRow][jumpCol] === null) {
                moves.push({
                    row: jumpRow,
                    col: jumpCol,
                    capture: { row: nextRow, col: nextCol }
                });
            }
        }
    });

    return moves;
}
function canCapture(row, col) {
    const moves = getValidMoves(row, col);

    for (let i = 0; i < moves.length; i++) {
        if (moves[i].capture) {
            return true;
        }
    }
    return false;
}

function playerHasCapture(color) {
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            const piece = state.board[row][col];

            if (piece && piece.color === color && canCapture(row, col)) {
                return true;
            }
        }
    }
    return false;
}

function getLegalMoves(row, col) {
    const moves = getValidMoves(row, col);
    if (state.chainPiece || playerHasCapture(state.currentPlayer)) {
        return moves.filter(function (move) {
            return move.capture !== null;
        });
    }

    return moves;
}
function hasAnyMove(color) {
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            const piece = state.board[row][col];

            if (piece && piece.color === color && getValidMoves(row, col).length > 0) {
                return true;
            }
        }
    }
    return false;
}
function checkWinner() {
    const player = state.currentPlayer;
    const opponent = getOpponent(player);

    if (countPieces(player) === 0) {
        state.winner = opponent;
        state.winReason = 'Bidak ' + getColorName(player) + ' habis.';
        return;
    }

    if (!hasAnyMove(player)) {
        state.winner = opponent;
        state.winReason = getColorName(player) + ' tidak punya langkah lagi.';
    }
}

function selectPiece(row, col) {
    state.selected = { row: row, col: col };
    state.validMoves = getLegalMoves(row, col);
}

function clearSelection() {
    state.selected = null;
    state.validMoves = [];
}

function findMove(row, col) {
    for (let i = 0; i < state.validMoves.length; i++) {
        const move = state.validMoves[i];
        if (move.row === row && move.col === col) {
            return move;
        }
    }
    return null;
}

function promoteIfNeeded(row, col) {
    const piece = state.board[row][col];

    if (piece.color === 'white' && row === 0) {
        piece.king = true;
    }
    if (piece.color === 'black' && row === BOARD_SIZE - 1) {
        piece.king = true;
    }
}

function movePiece(move) {
    const from = state.selected;
    const piece = state.board[from.row][from.col];

    state.board[move.row][move.col] = piece;   
    state.board[from.row][from.col] = null;    

    if (move.capture) {
        state.board[move.capture.row][move.capture.col] = null;
    }

    promoteIfNeeded(move.row, move.col);
}

function switchTurn() {
    if (state.currentPlayer === 'white') {
        state.currentPlayer = 'black';
    } else {
        state.currentPlayer = 'white';
    }
}

function handleCellClick(row, col) {
    if (state.winner) {
        return;
    }

    const piece = state.board[row][col];
    if (piece && piece.color === state.currentPlayer) {
        if (state.chainPiece) {
            return;
        }
        selectPiece(row, col);
        render();
        return;
    }

    if (state.selected) {
        const move = findMove(row, col);

        if (move) {
            movePiece(move);
            if (move.capture && canCapture(move.row, move.col)) {
                state.chainPiece = { row: move.row, col: move.col };
                selectPiece(move.row, move.col);
                render();
                return;
            }

            state.chainPiece = null;  
            clearSelection();
            switchTurn();
            checkWinner();
            render();
            return;
        }
    }

    if (state.chainPiece) {
        return;
    }

    clearSelection();
    render();
}

function drawBoard() {
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            if (isDarkCell(row, col)) {
                ctx.fillStyle = COLORS.darkCell;
            } else {
                ctx.fillStyle = COLORS.lightCell;
            }
            ctx.fillRect(col * CELL_SIZE, row * CELL_SIZE, CELL_SIZE, CELL_SIZE);
        }
    }
}

function drawPiece(row, col, piece) {
    const centerX = col * CELL_SIZE + CELL_SIZE / 2;
    const centerY = row * CELL_SIZE + CELL_SIZE / 2;

    ctx.beginPath();
    ctx.arc(centerX, centerY, PIECE_RADIUS, 0, Math.PI * 2);

    if (piece.color === 'white') {
        ctx.fillStyle = COLORS.whitePiece;
        ctx.strokeStyle = COLORS.whiteBorder;
    } else {
        ctx.fillStyle = COLORS.blackPiece;
        ctx.strokeStyle = COLORS.blackBorder;
    }

    ctx.fill();
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.closePath();

    if (piece.king) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, 12, 0, Math.PI * 2);
        ctx.fillStyle = COLORS.kingMark;
        ctx.fill();
        ctx.closePath();
    }
}
function drawPieces() {
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            const piece = state.board[row][col];
            if (piece) {
                drawPiece(row, col, piece);
            }
        }
    }
}

function drawSelection() {
    if (!state.selected) {
        return;
    }

    const centerX = state.selected.col * CELL_SIZE + CELL_SIZE / 2;
    const centerY = state.selected.row * CELL_SIZE + CELL_SIZE / 2;

    ctx.beginPath();
    ctx.arc(centerX, centerY, PIECE_RADIUS + 6, 0, Math.PI * 2);
    ctx.strokeStyle = COLORS.highlight;
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.closePath();
}

function drawValidMoves() {
    state.validMoves.forEach(function (move) {
        const centerX = move.col * CELL_SIZE + CELL_SIZE / 2;
        const centerY = move.row * CELL_SIZE + CELL_SIZE / 2;

        ctx.beginPath();
        ctx.arc(centerX, centerY, 10, 0, Math.PI * 2);
        ctx.fillStyle = COLORS.moveDot;
        ctx.fill();
        ctx.closePath();
    });
}

function updateHud() {
    whiteCountText.textContent = countPieces('white');
    blackCountText.textContent = countPieces('black');

    if (state.currentPlayer === 'white') {
        turnIndicator.textContent = 'Giliran: Putih';
    } else {
        turnIndicator.textContent = 'Giliran: Hitam';
    }
}
function updateModal() {
    if (state.winner) {
        winnerTitle.textContent = getColorName(state.winner) + ' Menang!';
        winnerReason.textContent = state.winReason;
        winnerModal.hidden = false;
        playAgainButton.focus();
    } else {
        winnerModal.hidden = true;
    }
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBoard();
    drawPieces();
    drawSelection();
    drawValidMoves();
    updateHud();
    updateModal();
}

canvas.addEventListener('click', function (e) {
    const mouse = getMousePos(e);
    const col = Math.floor(mouse.x / CELL_SIZE);
    const row = Math.floor(mouse.y / CELL_SIZE);

    if (!isInsideBoard(row, col)) {
        return;
    }

    handleCellClick(row, col);
});
resetButton.addEventListener('click', resetGame);
playAgainButton.addEventListener('click', resetGame);
resetGame();


