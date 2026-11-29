/**
 * Title of Project
 * Leyna Feknous
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";

let obstacle1 = undefined;
let obstacle2 = undefined;
let obstacle3 = undefined;

let player = {
    x: 260,
    y: 700,
    size: 80,
}

let score = 0;
let coin = {
    x: 80,
    y: -40,
    size: { 
        width: 40, 
        height: 40
    },
    speed: 4
};

let lives = 3; 
let heartSprite;
let secondsLeft = 15;
let timer;
let finish = -20;
/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
async function setup() {
createCanvas(600,800);
heartSprite = await loadImage("assets/images/heart.png");
timer = setInterval(countDown, 1000);

obstacle1 = createObstacle(260, -50, 6);  
obstacle2 = createObstacle(60, -150, 5);  
obstacle3 = createObstacle(460, -100, 4);
}
function createObstacle(xPos, yPos, speed){

let obstacle = {
    x: xPos,
    y: yPos,
    size: {
        width: 80,
        height: 80
    },
    speed: speed
}
    return obstacle;
}

/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
background(200);

if (finish >= player.y) {
    push();
    fill(25);
    textSize(48);
    textAlign(CENTER, CENTER);
    text("You win!", width / 2, height / 2);
    pop();
    return;
}
if (lives === 0) {
    push();
    fill(25);
    textSize(48);
    textAlign(CENTER, CENTER);
    text("You lost!", width / 2, height / 2);
    pop();
    return;
}

drawPlayer(player);
lane();
updateObstacle(obstacle1);
updateObstacle(obstacle2);
updateObstacle(obstacle3);

if (checkCollision(player, coin)) {
    score += 1;
    coin.y = -coin.size.height;
}

if (coin.y === -coin.size.height) {
    coin.x = random([80, 280, 480]);
}

push();
noStroke();
fill("gold");
circle(coin.x + 20, coin.y + 20, coin.size.width);

fill(25);
textSize(50);
text(score, 285, 100);
pop();

moveObstacle(coin);

if (lives >= 1) image(heartSprite, 475, 0);
if (lives >= 2) image(heartSprite, 505, 0);
if (lives >= 3) image(heartSprite, 535, 0);


if (secondsLeft === 0) {
    finish += 6;

    push();
    stroke("white");
    strokeWeight(8);
    line(0, finish, width, finish);
    pop();
}

}

function updateObstacle(obstacle){
drawObstacle(obstacle);

if (lives > 0 && checkCollision(player, obstacle)) {
    lives -= 1;
    obstacle.y = -obstacle.size.height;
}

moveObstacle(obstacle);
}

function lane(){
    const laneWidth = width / 3;
    push();
    stroke(150);
    strokeWeight(2);
    line(laneWidth, 0, laneWidth, height);
    line(2 * laneWidth, 0, 2 * laneWidth, height);
    pop();

}
function drawPlayer(player){
    push();
    noStroke();
    fill(25,26,20);
    rect(player.x,player.y,player.size, player.size);
    pop();
}

function keyPressed(){
    if (keyCode === 68){
        player.x += 200
    }
    else if(keyCode === 65){
        player.x -= 200
    }
    player.x = constrain(player.x, 60, 460);
}

function moveObstacle(obstacle){
    obstacle.y += obstacle.speed;

  if (obstacle.y > height) {
    obstacle.y = -obstacle.size.height;
  }
}

function drawObstacle(obstacle){
    push();
    noStroke();
    fill(200,20,300);
    rect(obstacle.x,obstacle.y,obstacle.size.width,obstacle.size.height);
    pop();
}

function checkCollision(player, obstacle){
      if(
        player.x + player.size > obstacle.x &&
        player.x < obstacle.x + obstacle.size.width &&
        player.y + player.size > obstacle.y &&
        player.y < obstacle.y + obstacle.size.height
    ){
        return true;
    }
    return false;
}

function countDown(){
    secondsLeft -= 1;

    if(secondsLeft === 0 ){
        clearInterval(timer);
    }
}