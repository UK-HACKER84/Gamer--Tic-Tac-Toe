

  // ---------- TIC TAC TOE ----------

  const boardEl = document.getElementById('board');

  const statusEl = document.getElementById('status');

  const resetBtn = document.getElementById('resetBtn');

  let playerXName = "";

  let playerOName = "";

  let currentPlayer = '❌';

  let cells = Array(9).fill('');

  let active = false;

  function startGame() {

    const x = document.getElementById('playerX').value.trim() || "Player 1";

    const o = document.getElementById('playerO').value.trim() || "Player 2";

    playerXName = x;

    playerOName = o;

    document.querySelector('.players').style.display = "none";

    document.querySelector('button').style.display = "none";

    boardEl.style.display = "grid";

    resetBtn.style.display = "inline-block";

    statusEl.textContent = `Turn: ${playerXName} (${currentPlayer})`;

    active = true;

    renderBoard();

  }

  const winPatterns = [

    [0,1,2],[3,4,5],[6,7,8],

    [0,3,6],[1,4,7],[2,5,8],

    [0,4,8],[2,4,6]

  ];

  function renderBoard() {

    boardEl.innerHTML = '';

    for(let i=0; i<9; i++){

      const cell = document.createElement('div');

      cell.className = 'cell';

      cell.dataset.index = i;

      cell.textContent = cells[i];

      cell.onclick = () => onCellClick(i);

      boardEl.appendChild(cell);

    }

  }

  function onCellClick(i) {

    if(!active || cells[i] !== '') return;

    cells[i] = currentPlayer;

    renderBoard();

    if(checkWin()) {

      const winnerName = currentPlayer === '❌' ? playerXName : playerOName;

      statusEl.innerHTML = `<span class='winner'>🏆 Winner: ${winnerName} 🎉</span>`;

      active = false;

      return;

    }

    if(cells.every(c => c !== '')) {

      statusEl.textContent = "Draw Game 🤝";

      active = false;

      return;

    }

    currentPlayer = currentPlayer === '❌' ? '⭕' : '❌';

    const playerName = currentPlayer === '❌' ? playerXName : playerOName;

    statusEl.textContent = `Turn: ${playerName} (${currentPlayer})`;

  }

  function checkWin() {

    return winPatterns.some(p => p.every(i => cells[i] === currentPlayer));

  }

  function resetGame() {

    cells = Array(9).fill('');

    currentPlayer = '❌';

    active = true;

    renderBoard();

    statusEl.textContent = `Turn: ${playerXName} (${currentPlayer})`;

  }

  // ---------- OPEN SNAKE GAME ----------

  function openSnake() {

    document.getElementById('snakeGame').style.display = 'block';

    initSnake();

    window.scrollTo(0, document.body.scrollHeight);

  }

  // ---------- SNAKE GAME ----------

  const canvas = document.getElementById('gameCanvas');

  const ctx = canvas.getContext('2d');

  const box = 20; // Bigger snake size

  let snake = [{x:10, y:10}];

  let food = {x: 5, y: 5};

  let direction = 'right';

  let score = 0;

  function draw() {

    ctx.fillStyle = '#001a00';

    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle = '#00ff00';

    for(let s of snake) {

      ctx.fillRect(s.x*box, s.y*box, box-1, box-1);

    }

    ctx.fillStyle = '#ff0000';

    ctx.fillRect(food.x*box, food.y*box, box-1, box-1);

    moveSnake();

  }

  function moveSnake() {

    let head = {...snake[0]};

    if(direction === 'left') head.x--;

    if(direction === 'right') head.x++;

    if(direction === 'up') head.y--;

    if(direction === 'down') head.y++;

    // Wrap around edges

    if(head.x < 0) head.x = canvas.width / box - 1;

    if(head.y < 0) head.y = canvas.height / box - 1;

    if(head.x >= canvas.width / box) head.x = 0;

    if(head.y >= canvas.height / box) head.y = 0;

    if(head.x === food.x && head.y === food.y) {

      score++;

      document.getElementById('score').innerText = "Score: " + score;

      food = {x: Math.floor(Math.random()*15), y: Math.floor(Math.random()*15)};

    } else {

      snake.pop();

    }

    if(snake.some(s=>s.x===head.x && s.y===head.y)) {

      alert("Game Over! Final Score: " + score);

      snake = [{x:10, y:10}];

      score = 0;

      direction = 'right';

    }

    snake.unshift(head);

  }

  function move(dir) { direction = dir; }

  function initSnake() {

    setInterval(draw, 200); // slower speed

  }

