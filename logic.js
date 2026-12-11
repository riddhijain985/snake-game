let cells = document.querySelectorAll(".container");

let snake = [2, 3, 4];
let direction = 5;
let interval = 500;
let up = document.getElementById("up");
let down = document.getElementById("down");
let left = document.getElementById("left");
let right = document.getElementById("right");
let gameover = document.querySelector(".game-over");
let newButton = document.querySelector("#newGame");
let scoreBoard = document.querySelector("#score-board");
let score = 0;
let food;
let gameSnake;
scoreBoard.innerHTML = "Score: " + score;

let drawSnake = () => {
  cells.forEach((cell, index) => {
    if (snake.includes(index)) {
      if (index === snake[snake.length - 1]) {
        cell.style.backgroundColor = "green";
      } else {
        cell.style.backgroundColor = "#55A9A0";
      }
    }
  });
  cells[food].style.backgroundColor = "red";
};

let generateRandomIdx = () => {
  let randomIdx;

  do {
    randomIdx = Math.floor(Math.random() * cells.length);
  } while (snake.includes(randomIdx));

  cells[randomIdx].style.backgroundColor = "red";
  food = randomIdx;
};

generateRandomIdx();
drawSnake();

up.addEventListener("click", function () {
  if(direction === +5){
    return;
  }else {
    direction = -5;
  }
  
});
down.addEventListener("click", function () {
   if(direction === -5){
    return;
  }else {
    direction = +5;
  }
  
});
left.addEventListener("click", function () {
   if(direction === 1){
    return;
  }else {
    direction = -1;
  }
});
right.addEventListener("click", function () {
   if(direction === -1){
    return;
  }else {
    direction = +1;
  }
});

let moveSnake = () => {
  let currenthead = snake[snake.length - 1];
  let newhead = currenthead + direction;
  let selfCollision = snake.includes(newhead);
  let wallCollision =
    (direction === 1 && currenthead % 5 === 4) ||
    (direction === -1 && currenthead % 5 === 0) ||
    (direction === 5 && newhead >= 30) ||
    (direction === -5 && newhead < 0);
  if (wallCollision || selfCollision) {
    clearInterval(gameSnake);
    gameover.style.display="block";
    newButton.style.display="block";
    return;
  } else {
    snake.push(newhead);
    if (newhead === food) {
      generateRandomIdx();
      score++;
      scoreBoard.innerHTML = "Score: " + score;
    } else {
      snake.shift();
    }
  }
  cells.forEach((cell) => {
    cell.style.backgroundColor = "bisque";
  });
  drawSnake();
};

gameSnake = setInterval(moveSnake, interval);

newButton.addEventListener("click",function (){
  score= 0;
  scoreBoard.innerHTML = "Score: " + score;
  clearInterval(gameSnake);
  interval = 500;
  snake=[2,3,4];
  gameover.style.display="none";
  newButton.style.display="none";
  direction = 5;
  cells.forEach((cell) => {
    cell.style.backgroundColor = "bisque";
  });
  generateRandomIdx();
  drawSnake();
  gameSnake = setInterval(moveSnake,interval);
  scoreBoard.innerHTML = "Score: " + score;

});
