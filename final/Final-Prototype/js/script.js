/**
 * Title of Project
 * Leyna Feknous
 * 
 * HOW EMBARRASSING! I HAVE NO DESCRIPTION OF MY PROJECT!
 * PLEASE REMOVE A GRADE FROM MY WORK IF IT'S GRADED!
 */

"use strict";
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

}


/**
 * OOPS I DIDN'T DESCRIBE WHAT MY DRAW DOES!
*/
function draw() {
background(200);
drawPlayer(player);
lane();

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
