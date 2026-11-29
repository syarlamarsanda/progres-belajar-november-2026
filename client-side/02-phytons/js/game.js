const CELL_SIZE = 20;            
const COLS = 48;                 
const ROWS = 30;                 
const START_LENGTH = 6;          
const TICK_MS = 250;             

const PELLET_SPAWN_MS = 3000;    
const PELLET_LIFETIME_MS = 5000; 
const MIN_PELLETS = 3;
const MAX_PELLETS = 5;

const SNAPSHOT_INTERVAL_MS = 1000;
const MAX_REWIND_SECONDS = 5;      

const HIGHSCORE_KEY = 'phytons_highscore';

const COLORS = {
    boardLight: '#fbd3e0',
    boardDark: '#f6c1d2',
    snakeBody: '#d94f84',
    snakeHead: '#a3124a',
    pellet: '#3f9e8f'
};

const DIRECTIONS = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 }
};

const OPPOSITE = {
    up: 'down',
    down: 'up',
    left: 'right',
    right: 'left'
};

const KEY_TO_DIRECTION = {
    ArrowUp: 'up',
    w: 'up',
    W: 'up',
    ArrowDown: 'down',
    s: 'down',
    S: 'down',
    ArrowLeft: 'left',
    a: 'left',
    A: 'left',
    ArrowRight: 'right',
    d: 'right',
    D: 'right'
};

const instructionScreen = document.getElementById('instructionScreen');
const gameScreen = document.getElementById('gameScreen');
const startForm = document.getElementById('startForm');
const playerNameInput = document.getElementById('playerName');
const playButton = document.getElementById('playButton');
const scoreValue = document.getElementById('scoreValue');
const timeValue = document.getElementById('timeValue');
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const rewindPanel = document.getElementById('rewindPanel');
const rewindSlider = document.getElementById('rewindSlider');
const rewindButton = document.getElementById('rewindButton');
const cancelRewindButton = document.getElementById('cancelRewindButton');

const gameOverDialog = document.getElementById('gameOverDialog');
const finalNameText = document.getElementById('finalName');
const finalScoreText = document.getElementById('finalScore');
const highScoreText = document.getElementById('highScore');
const playAgainButton = document.getElementById('playAgainButton');

const state = {
    playerName: '',
    snake: [],
    direction: 'right',       
    nextDirection: 'right',   
    pellets: [],              
    pelletSpawnTimer: 0,      
    elapsedMs: 0,            
    isRunning: false,
    lastTime: 0,
    tickAccumulator: 0,

    history: [],              
    historyTimer: 0,          
    isRewinding: false,
    rewindSnapshots: []       
};
function randomInt(max) {
    return Math.floor(Math.random() * max);
}

function isCellOccupied(x, y) {
    const onSnake = state.snake.some(function (segment) {
        return segment.x === x && segment.y === y;
    });
    const onPellet = state.pellets.some(function (pellet) {
        return pellet.x === x && pellet.y === y;
    });
    return onSnake || onPellet;
}

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return hours + ':' + String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
}

function deepCopy(data) {
    return JSON.parse(JSON.stringify(data));
}

function getHighScore() {
    const saved = localStorage.getItem(HIGHSCORE_KEY);
    if (!saved) {
        return { name: '-', score: 0 };
    }
    return JSON.parse(saved);
}

function saveHighScore(name, score) {
    localStorage.setItem(HIGHSCORE_KEY, JSON.stringify({ name: name, score: score }));
}

function resetGame() {
    const headX = Math.floor(COLS / 2);
    const headY = Math.floor(ROWS / 2);

    state.snake = [];
    for (let i = 0; i < START_LENGTH; i++) {
        state.snake.push({ x: headX - i, y: headY });
    }

    state.direction = 'right';
    state.nextDirection = 'right';
    state.pellets = [];
    state.pelletSpawnTimer = 0;
    state.elapsedMs = 0;
    state.lastTime = 0;
    state.tickAccumulator = 0;

    state.history = [];
    state.historyTimer = 0;
    state.isRewinding = false;
    state.rewindSnapshots = [];

    for (let i = 0; i < MIN_PELLETS; i++) {
        spawnPellet();
    }
}
function spawnPellet() {
    let x;
    let y;

    do {
        x = randomInt(COLS);
        y = randomInt(ROWS);
    } while (isCellOccupied(x, y));

    state.pellets.push({ x: x, y: y, age: 0 });
}

function updatePellets(dt) {
    state.pellets.forEach(function (pellet) {
        pellet.age += dt;
    });
    state.pellets = state.pellets.filter(function (pellet) {
        return pellet.age < PELLET_LIFETIME_MS;
    });
    state.pelletSpawnTimer += dt;
    if (state.pelletSpawnTimer >= PELLET_SPAWN_MS) {
        state.pelletSpawnTimer -= PELLET_SPAWN_MS;
        if (state.pellets.length < MAX_PELLETS) {
            spawnPellet();
        }
    }
    while (state.pellets.length < MIN_PELLETS) {
        spawnPellet();
    }
}
function moveSnake() {
    state.direction = state.nextDirection;

    const step = DIRECTIONS[state.direction];
    const head = state.snake[0];

    let newX = head.x + step.x;
    let newY = head.y + step.y;

    if (newX < 0) {
        newX = COLS - 1;
    }
    if (newX >= COLS) {
        newX = 0;
    }
    if (newY < 0) {
        newY = ROWS - 1;
    }
    if (newY >= ROWS) {
        newY = 0;
    }
    const pelletIndex = state.pellets.findIndex(function (pellet) {
        return pellet.x === newX && pellet.y === newY;
    });

    state.snake.unshift({ x: newX, y: newY });

    if (pelletIndex !== -1) {
        state.pellets.splice(pelletIndex, 1);
    } else {
        state.snake.pop();
    }
    const hitSelf = state.snake.slice(1).some(function (segment) {
        return segment.x === newX && segment.y === newY;
    });

    if (hitSelf) {
        gameOver();
    }
}

function takeSnapshot() {
    return deepCopy({
        snake: state.snake,
        direction: state.direction,
        nextDirection: state.nextDirection,
        pellets: state.pellets,
        pelletSpawnTimer: state.pelletSpawnTimer,
        elapsedMs: state.elapsedMs,
        tickAccumulator: state.tickAccumulator
    });
}

function applySnapshot(snapshot) {
    const copy = deepCopy(snapshot);

    state.snake = copy.snake;
    state.direction = copy.direction;
    state.nextDirection = copy.nextDirection;
    state.pellets = copy.pellets;
    state.pelletSpawnTimer = copy.pelletSpawnTimer;
    state.elapsedMs = copy.elapsedMs;
    state.tickAccumulator = copy.tickAccumulator;
}

function recordHistory(dt) {
    state.historyTimer += dt;

    if (state.historyTimer >= SNAPSHOT_INTERVAL_MS) {
        state.historyTimer -= SNAPSHOT_INTERVAL_MS;
        state.history.push(takeSnapshot());

        if (state.history.length > MAX_REWIND_SECONDS) {
            state.history.shift();
        }
    }
}

function startRewind() {
    state.isRunning = false;
    state.isRewinding = true;

    state.rewindSnapshots = state.history.concat([takeSnapshot()]);

    rewindSlider.min = 0;
    rewindSlider.max = state.rewindSnapshots.length - 1;
    rewindSlider.value = rewindSlider.max;

    rewindPanel.hidden = false;
    cancelRewindButton.hidden = false;
    rewindSlider.focus();
}

function previewRewind() {
    const index = Number(rewindSlider.value);
    applySnapshot(state.rewindSnapshots[index]);
    render();
}

function resumeGame() {
    state.isRewinding = false;
    state.rewindSnapshots = [];

    rewindPanel.hidden = true;
    cancelRewindButton.hidden = true;

    state.isRunning = true;
    state.lastTime = 0;
    state.historyTimer = 0;
    render();
    requestAnimationFrame(loop);
}
function confirmRewind() {
    const index = Number(rewindSlider.value);

    applySnapshot(state.rewindSnapshots[index]);

    state.history = state.rewindSnapshots.slice(0, index);

    resumeGame();
}

function cancelRewind() {
    const lastIndex = state.rewindSnapshots.length - 1;

    applySnapshot(state.rewindSnapshots[lastIndex]);
    state.history = state.rewindSnapshots.slice(0, lastIndex);

    resumeGame();
}

function toggleRewind() {
    if (state.isRewinding) {
        confirmRewind();
    } else if (state.isRunning) {
        startRewind();
    }
}

function gameOver() {
    state.isRunning = false;

    const finalScore = state.snake.length;
    let best = getHighScore();

    if (finalScore > best.score) {
        saveHighScore(state.playerName, finalScore);
        best = { name: state.playerName, score: finalScore };
    }

    finalNameText.textContent = state.playerName;
    finalScoreText.textContent = finalScore;
    highScoreText.textContent = best.score + ' (' + best.name + ')';

    gameOverDialog.hidden = false;
    playAgainButton.focus();
}

function drawBoard() {
    for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
            if ((col + row) % 2 === 0) {
                ctx.fillStyle = COLORS.boardLight;
            } else {
                ctx.fillStyle = COLORS.boardDark;
            }
            ctx.fillRect(col * CELL_SIZE, row * CELL_SIZE, CELL_SIZE, CELL_SIZE);
        }
    }
}

function drawPellets() {
    ctx.fillStyle = COLORS.pellet;
    state.pellets.forEach(function (pellet) {
        ctx.fillRect(pellet.x * CELL_SIZE + 3, pellet.y * CELL_SIZE + 3, CELL_SIZE - 6, CELL_SIZE - 6);
    });
}

function drawSnake() {
    state.snake.forEach(function (segment, index) {
        if (index === 0) {
            ctx.fillStyle = COLORS.snakeHead;
        } else {
            ctx.fillStyle = COLORS.snakeBody;
        }
        ctx.fillRect(segment.x * CELL_SIZE, segment.y * CELL_SIZE, CELL_SIZE, CELL_SIZE);
    });
}

function updateHud() {
    const scoreText = String(state.snake.length);
    const timeText = formatTime(state.elapsedMs);

    if (scoreValue.textContent !== scoreText) {
        scoreValue.textContent = scoreText;
    }
    if (timeValue.textContent !== timeText) {
        timeValue.textContent = timeText;
    }
}

function render() {
    drawBoard();
    drawPellets();
    drawSnake();
    updateHud();
}

function loop(timestamp) {
    if (!state.isRunning) {
        return;
    }

    if (!state.lastTime) {
        state.lastTime = timestamp;
    }

    let dt = timestamp - state.lastTime;
    dt = Math.min(dt, 100);
    state.lastTime = timestamp;

    state.elapsedMs += dt;
    updatePellets(dt);

    state.tickAccumulator += dt;
    while (state.tickAccumulator >= TICK_MS && state.isRunning) {
        moveSnake();
        state.tickAccumulator -= TICK_MS;
    }

    render();

    if (!state.isRunning) {
        return;
    }

    recordHistory(dt);

    requestAnimationFrame(loop);
}

function startGame() {
    resetGame();
    gameOverDialog.hidden = true;
    rewindPanel.hidden = true;
    cancelRewindButton.hidden = true;
    state.isRunning = true;
    render();
    requestAnimationFrame(loop);
}

document.addEventListener('keydown', function (e) {
    if (e.code === 'Space') {
        if (state.isRunning || state.isRewinding) {
            e.preventDefault();
            toggleRewind();
        }
        return;
    }

    if (!state.isRunning) {
        return;
    }

    const newDirection = KEY_TO_DIRECTION[e.key];
    if (!newDirection) {
        return;
    }
    e.preventDefault();
    if (newDirection === OPPOSITE[state.direction]) {
        return;
    }

    state.nextDirection = newDirection;
});

rewindButton.addEventListener('click', toggleRewind);
cancelRewindButton.addEventListener('click', cancelRewind);
rewindSlider.addEventListener('input', previewRewind);
playAgainButton.addEventListener('click', startGame);

function updatePlayButton() {
    const name = playerNameInput.value.trim();
    playButton.disabled = name === '';
}

playerNameInput.addEventListener('input', updatePlayButton);

startForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = playerNameInput.value.trim();
    if (name === '') {
        return;
    }

    state.playerName = name;

    instructionScreen.hidden = true;
    gameScreen.hidden = false;

    startGame();
});

updatePlayButton();