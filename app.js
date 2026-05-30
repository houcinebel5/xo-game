const board = document.getElementById("board");
const status = document.getElementById("status");

let currentPlayer = "X";
let cells = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

function createBoard(){
  board.innerHTML = "";

  cells.forEach((cell, index) => {
    let div = document.createElement("div");
    div.classList.add("cell");
    div.innerText = cell;

    div.addEventListener("click", () => play(index));

    board.appendChild(div);
  });
}

function play(index){
  if(!gameActive || cells[index] !== "") return;

  cells[index] = currentPlayer;

  if(checkWinner()){
    status.innerText = "🎉 اللاعب " + currentPlayer + " فاز!";
    gameActive = false;
  } else if(cells.every(c => c !== "")){
    status.innerText = "😐 تعادل!";
    gameActive = false;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    status.innerText = "دور اللاعب " + currentPlayer;
  }

  createBoard();
}

function checkWinner(){
  const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,5],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ];

  return winPatterns.some(pattern => {
    return pattern.every(i => cells[i] === currentPlayer);
  });
}

function resetGame(){
  cells = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  status.innerText = "دور اللاعب X";
  createBoard();
}

createBoard();