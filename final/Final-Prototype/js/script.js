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

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
function setup() {
createCanvas(600,800);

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
drawPlayer(player);
lane();
updateObstacle(obstacle1);
updateObstacle(obstacle2);
updateObstacle(obstacle3);
}

function updateObstacle(obstacle){
drawObstacle(obstacle);

 if (checkCollision(player, obstacle)) {
        fill(25);
        text("Hit!", 20, 30);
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