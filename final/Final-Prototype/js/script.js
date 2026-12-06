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
let playerFrames = [];
let obstacleSprites = [];
let frameNumber = 0;
let drawCount = 0;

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

let medkitSprite;

let medkit = {
    x: 270,
    y: -600,
    size: { width: 60, height: 60 },
    speed: 4
};

let lives = 3; 
let heartSprite;
let roadY = -65;
let gameStarted = false;
let startTime = 0;

/**
 * OH LOOK I DIDN'T DESCRIBE SETUP!!
*/
async function setup() {
createCanvas(600,800);
heartSprite = await loadImage("assets/images/heart.png");
medkitSprite = await loadImage("assets/images/medkit.png");
for (let i = 0; i < 8; i++) {
    let fileName = "assets/images/frame" + i + ".png";
    let frame = await loadImage(fileName);
    playerFrames.push(frame);
}
obstacleSprites = [
    await loadImage("assets/images/traffic_cone.png"),
    await loadImage("assets/images/tire.png"),
    await loadImage("assets/images/traffic_light.png")
];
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
    speed: speed,
    sprite: random(obstacleSprites)
}
    return obstacle;
}

/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
background(200);

  if (!gameStarted) {
        drawStartScreen();
        return;
    }

    if (lives === 0) {
        drawGameOverScreen();
        return;
    }

lane();
drawPlayer(player);

updateObstacle(obstacle1);
updateObstacle(obstacle2);
updateObstacle(obstacle3);

updateCoin();
drawScore();
updateMedkit();

if (lives >= 1) image(heartSprite, 475, 0);
if (lives >= 2) image(heartSprite, 505, 0);
if (lives >= 3) image(heartSprite, 535, 0);



}

function drawStartScreen() {
    push();
    background("#E5F5DD");
    noStroke();
    textAlign(CENTER, CENTER);

    fill("#245C43");
    textFont("Georgia");
    textSize(48);
    text("Ready, Set, Run!", width / 2, 160);

    textSize(22);
    text("Grab coins and dodge obstacles!", width / 2, 330);
    text("Use A and D to switch lanes", width / 2, 370);
    text("Pick up a medkit to get a heart back", width / 2, 410);
    text("How long can you keep running?", width / 2, 470);

    fill("#245C43");
    textWeight(900);
    textFont("Georgia");
    textSize(30);
    text("Press SPACE to start", width / 2, 565);

    pop();
}
function drawGameOverScreen() {
    push();
    background("#FFE8D6");
    noStroke();
    textAlign(CENTER, CENTER);

    push();
    fill("#6B3524");
    textWeight(900);
    textFont("Georgia");
    textSize(48);
    text("Nice run!", width / 2, 250);
    pop();

    fill("#6B3524");
    textSize(20);
    text("Coins collected", width / 2, 370);

    textSize(36);
    text(score, width / 2, 407);

    textSize(18);
    text("Press SPACE to play again", width / 2, 480);

    pop();
}

function updateCoin() {
    const coinArea = {
        x: coin.x,
        y: coin.y,
        size: coin.size.width
    };

    if (
        checkCollision(coinArea, obstacle1) ||
        checkCollision(coinArea, obstacle2) ||
        checkCollision(coinArea, obstacle3)
    ) {
        coin.y = -coin.size.height;
    }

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
    pop();

    moveObstacle(coin);
}

function drawScore() {
    push();
    noStroke();
    fill(25);
    textSize(50);
    text(score, 285, 100);
    pop();
}
function updateObstacle(obstacle) {
    drawObstacle(obstacle);

    if (lives > 0 && checkCollision(player, obstacle)) {
        lives -= 1;
        resetObstacle(obstacle);
    }

    moveObstacle(obstacle);
}

function updateMedkit() {
    medkit.y += medkit.speed;

    const medkitArea = {
        x: medkit.x,
        y: medkit.y,
        size: medkit.size.width
    };

    const blocked =
        checkCollision(medkitArea, obstacle1) ||
        checkCollision(medkitArea, obstacle2) ||
        checkCollision(medkitArea, obstacle3);

    const collected = !blocked && lives > 0 && checkCollision(player, medkit);

    if (collected && lives < 3) {
        lives += 1;
    }

    if (blocked || collected || medkit.y > height) {
        medkit.x = random([70, 270, 470]);
        medkit.y = -600;
    }

    image(medkitSprite, medkit.x, medkit.y, medkit.size.width, medkit.size.height);
}

function lane() {
    const laneWidth = width / 3;

    push();
    noStroke();

    // Asphalt
    fill("#797b7f");
    rect(0, 0, width, height);

    // Grass
    fill("#38a83c");
    rect(0, 0, 24, height);
    rect(width - 24, 0, 24, height);

    stroke("#f9f9f8");
    strokeWeight(4);

    for (let y = roadY; y < height; y += 65) {
        line(laneWidth, y, laneWidth, y + 35);
        line(2 * laneWidth, y, 2 * laneWidth, y + 35);
    }

    pop();

    roadY += 3;

    if (roadY >= 0) {
        roadY -= 65;
    }
}
function drawPlayer(player) {
    let currentFrame = playerFrames[frameNumber];

    image(
        currentFrame,
        player.x, player.y, player.size, player.size,
        12, 12, 40, 40
    );
    drawCount += 1;
    if (drawCount === 6) {
        drawCount = 0;
        frameNumber += 1;

        if (frameNumber === playerFrames.length) {
            frameNumber = 0;
        }
    }
}


function keyPressed() {
    if (lives === 0) {
        if (keyCode === 32) { // Space
            restartGame();
            return false;
        }

    return;
}
    if (!gameStarted) {
        if (keyCode === 32) { // Space
            gameStarted = true;
            startTime = millis();
            return false;
        }

        return;
    }
    
    if (keyCode === 68) { // D
        player.x += 200;
    } else if (keyCode === 65) { // A
        player.x -= 200;
    }

    player.x = constrain(player.x, 60, 460);
}

function moveObstacle(obstacle) {
    let extraSpeed = floor((millis() - startTime) / 10000);
    obstacle.y += obstacle.speed + extraSpeed;

    if (obstacle.y > height) {
        resetObstacle(obstacle);
    }
}

function resetObstacle(obstacle) {
    obstacle.y = -obstacle.size.height;

    if (obstacle.sprite) {
        obstacle.sprite = random(obstacleSprites);
    }
}
function drawObstacle(obstacle) {
    let sprite = obstacle.sprite;

    image(
        sprite,
        obstacle.x, obstacle.y,
        obstacle.size.width, obstacle.size.height,
        0, 0, sprite.width, sprite.height,
        CONTAIN
    );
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

function restartGame() {
    lives = 3;
    score = 0;
    player.x = 260;

    coin.x = 80;
    coin.y = -coin.size.height;

    medkit.x = 270;
    medkit.y = -600;

    obstacle1 = createObstacle(260, -50, 6);
    obstacle2 = createObstacle(60, -150, 5);
    obstacle3 = createObstacle(460, -100, 4);

    roadY = -65;
    frameNumber = 0;
    drawCount = 0;
    startTime = millis();
}