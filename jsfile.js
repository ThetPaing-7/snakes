// board
let blockSize = 25;
let rows = 20;
let cols = 20;
let board;
let context;

// Snake Head
let snakeX = blockSize * 5;
let snakeY = blockSize * 5;

let body = [];

// Snake Movement
let velocityX = 0;
let velocityY = 0;

// Food
let foodX;
let foodY;

// Is gameOver
let gameOver = false;

window.onload = function(){
    board = document.getElementById("board")
    board.height = rows * blockSize;
    board.width = cols * blockSize;
    context = board.getContext("2d");

    placeFood();
    document.addEventListener("keyup",changeDirection)
    setInterval(update,1000/10)
}

function update(){

    if(gameOver){
        return
    }

    context.fillStyle = "black";
    context.fillRect(0,0,board.width, board.height)
    
    context.fillStyle = "red";
    context.fillRect(foodX, foodY, blockSize, blockSize)

    if(snakeX == foodX && snakeY == foodY){
        body.push([foodX,foodY])
        placeFood();
    }

    for(let i = body.length - 1; i > 0; i--){
        body[i] = body[i - 1]
    }

    if(body.length){
        body[0] = [snakeX, snakeY]
    }

    context.fillStyle = "lime";
    snakeX += velocityX * blockSize;
    snakeY += velocityY * blockSize;
    context.fillRect(snakeX,snakeY,blockSize,blockSize)
    for(let i = 0; i < body.length; i++){
        context.fillRect(body[i][0],body[i][1],blockSize,blockSize)
    }

    // game over conditon
    if(snakeX < 0 || snakeX > blockSize * cols || snakeY < 0 || snakeY > rows * blockSize){
        gameOver = true;
        alert("Game Over")
    }

    for(let i = 0; i < body.length; i++){
        if(snakeX == body[i][0] && snakeY == body[i][0]){
            gameOver = true;
        }
    }

}


function placeFood(){
    foodX = Math.floor(Math.random() * cols) * blockSize;
    foodY = Math.floor(Math.random() * rows) * blockSize;
}

function changeDirection(e){
    if(e.code == "ArrowUp" && velocityY != 1){
        velocityX = 0;
        velocityY = -1;
    }else if(e.code == "ArrowDown" && velocityY != -1){
        velocityX = 0;
        velocityY = 1;
    }else if(e.code == "ArrowLeft" && velocityX != 1){
        velocityX = -1;
        velocityY = 0;
    }else if(e.code == "ArrowRight" && velocityX != -1){
        velocityX = 1;
        velocityY = 0;
    }
}