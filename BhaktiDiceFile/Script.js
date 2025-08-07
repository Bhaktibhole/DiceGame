const rollingSound = new Audio("./Sound/rpg-dice-rolling-95182.mp3");
const winSound = new Audio("./Sound/winharpsichord-39642.mp3");

const ladderMap = { 1: 38, 4: 14, 9: 31, 28: 84, 21: 42, 51: 67, 71: 91, 80: 100 };
const snakeMap = { 17: 7, 54: 34, 62: 19, 64: 60, 87: 24, 93: 73, 95: 75, 98: 79 };

const Playerpiece_1 = document.getElementById('player_piece_1');
const Playerpiece_2 = document.getElementById('player_piece_2');
const Playerpiece_3 = document.getElementById('player_piece_3');
const Playerpiece_4 = document.getElementById('player_piece_4');

const player1_info = document.querySelector('#Player-1-stats');
const player2_info = document.querySelector('#Player-2-stats');
const player3_info = document.querySelector('#Player-3-stats');
const player4_info = document.querySelector('#Player-4-stats');

let player1Position = 0;
let player2Position = 0;
let player3Position = 0;
let player4Position = 0;

let turn = 1;
const button_value = document.querySelector('.dice-container button');

function createMatrix() {
  const MatrixArray = [];
  const n = 10;
  let value = 100;
  for (let row = 0; row < n; row++) {
    let row_matrix = [];
    if (row % 2 == 0) {
      for (let col = 0; col < n; col++) row_matrix.push(value--);
    } else {
      for (let col = 0; col < n; col++) row_matrix.unshift(value--);
    }
    MatrixArray.push(row_matrix);
  }
  return MatrixArray;
}

function createBoard() {
  let board = document.querySelector('.main-board');
  const ArrayMatrix = createMatrix();
  board.innerHTML = "";
  ArrayMatrix.map((row) => {
    const rowElement = document.createElement("div");
    rowElement.classList.add("row");
    row.map((block) => {
      const blockElement = document.createElement('div');
      blockElement.classList.add("block");
      blockElement.dataset.value = block;
      rowElement.appendChild(blockElement);
    });
    board.appendChild(rowElement);
  });
}

function isGameover(newPosition) {
  return newPosition === 101;
}

function movePlayer(dice_value, currPlayer) {
  let playerPos, playerInfo, playerPiece;

  if (currPlayer === "Player 1") {
    playerPos = player1Position + dice_value;
    if (playerPos > 101) return;
    if (isGameover(playerPos)) return declareWin("Player 1");
    player1Position = ladderMap[playerPos] || snakeMap[playerPos] || playerPos;
    playerInfo = player1_info;
    playerPiece = Playerpiece_1;
    updateStats(player1_info, player1Position);
  }

  else if (currPlayer === "Player 2") {
    playerPos = player2Position + dice_value;
    if (playerPos > 101) return;
    if (isGameover(playerPos)) return declareWin("Player 2");
    player2Position = ladderMap[playerPos] || snakeMap[playerPos] || playerPos;
    playerInfo = player2_info;
    playerPiece = Playerpiece_2;
    updateStats(player2_info, player2Position);
  }

  else if (currPlayer === "Player 3") {
    playerPos = player3Position + dice_value;
    if (playerPos > 101) return;
    if (isGameover(playerPos)) return declareWin("Player 3");
    player3Position = ladderMap[playerPos] || snakeMap[playerPos] || playerPos;
    playerInfo = player3_info;
    playerPiece = Playerpiece_3;
    updateStats(player3_info, player3Position);
  }

  else if (currPlayer === "Player 4") {
    playerPos = player4Position + dice_value;
    if (playerPos > 101) return;
    if (isGameover(playerPos)) return declareWin("Player 4");
    player4Position = ladderMap[playerPos] || snakeMap[playerPos] || playerPos;
    playerInfo = player4_info;
    playerPiece = Playerpiece_4;
    updateStats(player4_info, player4Position);
  }

  playerMovement(eval(currPlayer.toLowerCase().replace(" ", "") + "Position"), playerPiece);
}

function updateStats(player_info, position) {
  let player_pos_stats = player_info.querySelector(".position-stats");
  player_pos_stats.innerText = `${position}`;
}

function declareWin(playerName) {
  winSound.play();
  setTimeout(() => {
    window.alert(`${playerName} Wins!`);
  }, 1000);
}

function playerMovement(PlayerPosition, PlayerPiece) {
  const square = document.querySelector(`.block[data-value="${PlayerPosition}"]`);
  if (square) {
    if (PlayerPiece.parentNode) {
      PlayerPiece.parentNode.removeChild(PlayerPiece);
      square.appendChild(PlayerPiece);
    }
  } else {
    console.warn('Invalid new position for player. Position remains unchanged.');
  }
}

function Getrandom() {
  let dice_value = Math.floor(Math.random() * 6) + 1;
  let dice_img = document.getElementById("dice-id");
  dice_img.setAttribute("src", `./Assets/dice${dice_value}.png`);
  button_value.textContent = dice_value;
  return dice_value;
}

function roll() {
  rollingSound.play();
  let dice_count = Getrandom();
  let currPlayer = "";
  const currentPlayerIndex = (turn - 1) % 4;

  switch (currentPlayerIndex) {
    case 0:
      currPlayer = "Player 1";
      player1_info.querySelector(".dice-stats").innerText = `${dice_count}`;
      break;
    case 1:
      currPlayer = "Player 2";
      player2_info.querySelector(".dice-stats").innerText = `${dice_count}`;
      break;
    case 2:
      currPlayer = "Player 3";
      player3_info.querySelector(".dice-stats").innerText = `${dice_count}`;
      break;
    case 3:
      currPlayer = "Player 4";
      player4_info.querySelector(".dice-stats").innerText = `${dice_count}`;
      break;
  }

  button_value.textContent = currPlayer;
  turn++;
  setTimeout(() => movePlayer(dice_count, currPlayer), 1000);
}
