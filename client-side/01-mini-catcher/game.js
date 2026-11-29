const canvas =  document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const state = {
    score: 0,
    lives: 3,
    isGameOver: false,
    lastTime: 0,
    keys:{
        left: false,
        right: false
    },
    player: {
        width: 80,
        height: 16,
        x: (canvas.width - 80)/2,
        y: canvas.height - 24 - 16,
        speed: 350,
        color: '#efa8c0'
    },
    ball:{
        radius: 12,
        x: canvas.width / 2,
        y: 12,
        speed: 220,
        color: '#e36894'
    }
};

document.addEventListener('keydown', function(e){
    if(e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A'){
        state.keys.left = true;   
    }
    if(e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D'){
        state.keys.right = true;
    }
});
document.addEventListener('keyup', function(e){
    if(e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A'){
        state.keys.left = false;   
    }
    if(e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D'){
        state.keys.right = false;
    }
});


function update(dt){
    const player = state.player;

    if (state.keys.left)
    {
        player.x -= player.speed * dt;
    }
    if (state.keys.right){
        player.x += player.speed *dt;
    }
    if(player.x < 0)
    {
        player.x = 0;
    }
    if(player.x > canvas.width - player.width){
        player.x = canvas.width - player.width;
    }
    const ball = state.ball;
    ball.y += ball.speed * dt;

    if (isBallCaught()) {
        state.score += 10;
        ball.speed += 15;
        resetBall();
    }

    if (ball.y - ball.radius > canvas.height) {
        state.lives -= 1;

        if (state.lives <= 0) {
            state.isGameOver = true;
        } else {
            resetBall();
        }
    }
}

function render(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = state.player.color;
    ctx.fillRect(state.player.x, state.player.y, state.player.width, state.player.height);

    ctx.beginPath();
    ctx.arc(state.ball.x, state.ball.y, state.ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = state.ball.color;
    ctx.fill();
    ctx.closePath();

    ctx.fillStyle = '#c84676';
    ctx.font = 'bold 20px Arial';

    ctx.fillStyle = '#c84676';
    ctx.font = 'bold 20px Arial';

    ctx.textAlign = 'left';
    ctx.fillText('score: ' + state.score, 16, 32);

    ctx.textAlign = 'right';
    ctx.fillText('lives: ' + state.lives, canvas.width - 16, 32);
    
}
function renderGameOver() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';

    ctx.font = 'bold 48px Arial';
    ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 10);

    ctx.font = 'bold 24px Arial';
    ctx.fillText('Final score: ' + state.score, canvas.width / 2, canvas.height / 2 + 30);
}

function loop(timestamp){
    if (!state.lastTime){
        state.lastTime = timestamp;
    }
    let dt = (timestamp - state.lastTime)/1000;
    dt = Math.min(dt, 0.1);
    state.lastTime = timestamp;
    
    update(dt);
    render();

    if (state.isGameOver) {
        renderGameOver();
        return;
    }

    requestAnimationFrame(loop);
}
function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
}

function resetBall() {
    const ball = state.ball;

    ball.x = randomBetween(ball.radius, canvas.width - ball.radius);
    ball.y = -ball.radius;
}
resetBall();
requestAnimationFrame(loop);

function isBallCaught() {
    const ball = state.ball;
    const player = state.player;

    const ballLeft = ball.x - ball.radius;
    const ballRight = ball.x + ball.radius;
    const ballTop = ball.y - ball.radius;
    const ballBottom = ball.y + ball.radius;

    return ballRight >= player.x &&
        ballLeft <= player.x + player.width &&
        ballBottom >= player.y &&
        ballTop <= player.y + player.height;
}