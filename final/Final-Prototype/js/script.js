/**
 * Ready, Set, Run!
 * Leyna Feknous
 * 
 * An endless runner that speeds up as you play. Dodge obstacles,
 * collect coins, and pick up medkits to restore one heart.
 */

"use strict";

// One obstacle for each lane
let obstacle1 = undefined;
let obstacle2 = undefined;
let obstacle3 = undefined;

// The player starts in the middle lane
let player = {
    x: 260,
    y: 700,
    size: 80,
}

// Images for the player animation and the obstacles
let playerFrames = [];
let obstacleSprites = [];

// Current animation frame
let frameNumber = 0;
// How many times this image has been drawn
let drawCount = 0;

// Start the run with zero coins collected
let score = 0;

// The coin starts just above the screen
let coin = {
    x: 80,
    y: -40,
    size: { 
        width: 40, 
        height: 40
    },
    speed: 4
};

// Image and starting position of the medkit
let medkitSprite;
let medkit = {
    x: 270,
    y: -600,
    size: { width: 60, height: 60 },
    speed: 4
};

// The player starts with three hearts
let lives = 3; 
let heartSprite;

// Starting position of the road markings
let roadY = -65;

// Track when the run begins so the speed can increase over time
let gameStarted = false;
let startTime = 0;

/**
 * Creates the canvas, loads the sprites, and sets up the first three obstacles.
*/
async function setup() {
createCanvas(600,800);

// Load the heart and medkit images
heartSprite = await loadImage("assets/images/heart.png");
medkitSprite = await loadImage("assets/images/medkit.png");

// Load the eight player frames in order
for (let i = 0; i < 8; i++) {
    let fileName = "assets/images/frame" + i + ".png";
    let frame = await loadImage(fileName);
    playerFrames.push(frame);
}

// Load the three obstacle images before creating the obstacles
obstacleSprites = [
    await loadImage("assets/images/traffic_cone.png"),
    await loadImage("assets/images/tire.png"),
    await loadImage("assets/images/traffic_light.png")
];

// Place one obstacle in each lane at a different height and speed
obstacle1 = createObstacle(260, -50, 6);  
obstacle2 = createObstacle(60, -150, 5);  
obstacle3 = createObstacle(460, -100, 4);
}

// Create an obstacle with a position, speed, and random sprite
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
 * Shows the start screen, runs the game, or displays the final score.
*/
function draw() {
background(200);

// Show the start screen
if (!gameStarted) {
    drawStartScreen();
    return;
    }
if (lives === 0) {
    // Show the final score when the player runs out of hearts
    drawGameOverScreen();
    return;
    }

// Draw the asphalt, grass, and scrolling lane markings
lane();
// Draw the player
drawPlayer(player);

// Update the three obstacles before checking pickups
updateObstacle(obstacle1);
updateObstacle(obstacle2);
updateObstacle(obstacle3);

// Move the coin and add a point if the player collects it
updateCoin();
// Show the updated coin total
drawScore();
// Apply medkit healing before drawing the hearts
updateMedkit();

// Show one heart for each life left
if (lives >= 1) image(heartSprite, 475, 0);
if (lives >= 2) image(heartSprite, 505, 0);
if (lives >= 3) image(heartSprite, 535, 0);
}

// Show the controls and explain what to collect and avoid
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

// Show how many coins were collected and how to play again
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

// Check the coin, draw it, and move it down the road
function updateCoin() {
    // Use the coin's position and width to check for overlap with obstacles
    const coinArea = {
        x: coin.x,
        y: coin.y,
        size: coin.size.width
    };

    // Send the coin back up if it overlaps an obstacle
    if (
        checkCollision(coinArea, obstacle1) ||
        checkCollision(coinArea, obstacle2) ||
        checkCollision(coinArea, obstacle3)
    ) {
        coin.y = -coin.size.height;
    }

    // Add one point and reset the coin when it is collected
    if (checkCollision(player, coin)) {
        score += 1;
        coin.y = -coin.size.height;
    }

    // Choose a lane whenever the coin returns to the top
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

// Show the coin total near the top of the road
function drawScore() {
    push();
    noStroke();
    fill(25);
    textSize(50);
    text(score, 285, 100);
    pop();
}

// Draw and move an obstacle, and check if it hits the player
function updateObstacle(obstacle) {
    drawObstacle(obstacle);

    if (lives > 0 && checkCollision(player, obstacle)) {
        // Take away one heart and send the obstacle back up
        lives -= 1;
        resetObstacle(obstacle);
    }

    moveObstacle(obstacle);
}

// Move the medkit, handle pickups, and send it back above the screen
function updateMedkit() {
    medkit.y += medkit.speed;

    const medkitArea = {
        x: medkit.x,
        y: medkit.y,
        size: medkit.size.width
    };
    // Check whether the medkit overlaps any obstacle
    const blocked =
        checkCollision(medkitArea, obstacle1) ||
        checkCollision(medkitArea, obstacle2) ||
        checkCollision(medkitArea, obstacle3);

    // Collect the medkit if the player has hearts left, touches it, and no obstacle overlaps it
    const collected = !blocked && lives > 0 && checkCollision(player, medkit);

    // Restore one heart without going past three
    if (collected && lives < 3) {
        lives += 1;
    }

    // Send the medkit back up in a random lane
    if (blocked || collected || medkit.y > height) {
        medkit.x = random([70, 270, 470]);
        medkit.y = -600;
    }

    image(medkitSprite, medkit.x, medkit.y, medkit.size.width, medkit.size.height);
}

// Draw the road and scroll its dashed lines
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

    // Draw white dashes every 65px on the two lines that separate the three lanes
    for (let y = roadY; y < height; y += 65) {
        line(laneWidth, y, laneWidth, y + 35);
        line(2 * laneWidth, y, 2 * laneWidth, y + 35);
    }
    pop();

    // Move the dashed lane lines 3px each frame
    roadY += 3;

    // Shift the dashes up 65 pixels so the pattern repeats smoothly
    if (roadY >= 0) {
        roadY -= 65;
    }
}

// Draw the current player sprite and advance the animation
function drawPlayer(player) {
    let currentFrame = playerFrames[frameNumber];

    image(
        currentFrame,
        player.x, player.y, player.size, player.size,
        12, 12, 40, 40
    );
    drawCount += 1;

    // Show each sprite for six draws before switching to the next one
    if (drawCount === 6) {
        drawCount = 0;
        frameNumber += 1;

        // Go back to the first image after the last frame
        if (frameNumber === playerFrames.length) {
            frameNumber = 0;
        }
    }
}

// Use Space to start or restart and A and D to switch lanes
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

    // Keep the player inside the three lanes
    player.x = constrain(player.x, 60, 460);
}

// Move an obstacle or coin down and reset it off-screen
function moveObstacle(obstacle) {
    // Add one pixel per frame to the speed every ten seconds
    let extraSpeed = floor((millis() - startTime) / 10000);
    obstacle.y += obstacle.speed + extraSpeed;

    if (obstacle.y > height) {
        resetObstacle(obstacle);
    }
}

// Send the object above the screen
function resetObstacle(obstacle) {
    obstacle.y = -obstacle.size.height;

    // Pick a random sprite when a road obstacle respawns
    if (obstacle.sprite) {
        obstacle.sprite = random(obstacleSprites);
    }
}

// Draw the obstacle sprite inside its box without stretching it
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

// Check whether two objects overlap horizontally and vertically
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

// Restore the starting values for a new run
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

    // Reset the road, player animation, and timer
    roadY = -65;
    frameNumber = 0;
    drawCount = 0;
    startTime = millis();
}