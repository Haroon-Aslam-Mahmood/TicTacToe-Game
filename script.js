let boxes = document.querySelectorAll(".Box");
let resetButton = document.querySelector(".resetButton");
let gameContainer = document.querySelector(".game-container");
let modal = document.getElementById("winModal");
let winMessage = document.getElementById("winMessage");
let currentPlayer = "X";
let gameOver = false;
const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6] // Diagonals
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (gameOver || box.innerText !== "") return;
    
    console.log("Box was clicked");
    box.innerText = currentPlayer;
    currentPlayer = currentPlayer === "X"? "O" : "X";
    box.disabled = true;
    checkWinner();
  })
});


resetButton.addEventListener("click", () => {
    console.log("Reset button clicked");
    resetGame();
});

const checkWinner = () => {
  for (let pattern of winningCombinations) {
    console.log("Checking pattern: ", pattern[0], pattern[1], pattern[2]);
    console.log(boxes[pattern[0]], boxes[pattern[1]], boxes[pattern[2]]);

    if (boxes[pattern[0]].innerText === boxes[pattern[1]].innerText && 
        boxes[pattern[1]].innerText === boxes[pattern[2]].innerText && 
        boxes[pattern[0]].innerText !== "") {
      alert(`Player ${boxes[pattern[0]].innerText} wins!`);
      resetGame();
      return;
    }
  } 
}

const resetGame = () => {
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
  currentPlayer = "X";
}
