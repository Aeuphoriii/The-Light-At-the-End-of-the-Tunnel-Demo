/* VARIABLES */
var gradient
let player, walls, obstacle, light, hope;
let happyImg, sadImg, orginImg, lightImg, hopeImg, sad1Img, sad2Img;
let enterButton
let screen = 0;
//new addition
let score = 0;
/* PRELOAD LOADS FILES */
function preload(){//Open Preload

  gradient = loadImage('Maze background.png');
  happyImg = loadImage('Happy Character.png');
  orginImg = loadImage('Sad Character.png');
  sadImg = loadImage('Enemy.png');
  sad1Img = loadImage('Enemy1.png');
  sad2Img = loadImage('Enemy2.png');
  lightImg = loadImage('brightLight.png');
  hopeImg = loadImage('hopePoint.png');
  
  
  

}//Close Preload

/* SETUP RUNS ONCE */
function setup() {//Open Setup
  createCanvas(400,1600);
  textAlign(CENTER);
  textSize(20);
  fill(255);
  background(255);

    // Set up the home screen
  background(64, 28, 37);
  text("Sometimes, you may find yourself in a spot, where \n you may feel stuck. Although it \nmay seem as though the situation is impossible to get out of or that it \nfeels you have been in this bad spot for far too long, \nthere is always the initiative one can take in order to increase hope. \nIn this game, you will complete a maze. \nThroughout, there is the negative enemies to avoid and \nthe opportunity to collect hope(the hearts). As you \ncomplete the maze, the screen will become \nbrighter until you ultimately reach the point of seeing \nthe bright side or finally reaching the light at \nthe end of the tunnel.", 50, 75, 300, 800);
  text("To move, use WSAD on your keyboard. \nUse the up and down arrow keys or scroll bar to move the screen.", 50, 700, 300, 200);

    // Create Enter Button
  enterButton = new Sprite (width/2, height/2 + 100);
  enterButton.w = 100;
  enterButton.h = 50;
  enterButton.collider = "k";
  enterButton.color = "gold";
  enterButton.text = "Begin";
  
  //Create Player
  player = new Sprite(orginImg,-350, 50, 40, 40);
  player.rotationLock = true;
  
  //Create Maze
  walls = new Group();
  walls.color = color(0);
  walls.collider = "s";
  //Maze Part 1
      new walls.Sprite(-160, 10, 300, 5); //0
      new walls.Sprite(-10, height/2, 5, height - 15);  //1
      //Horizontal
      new walls.Sprite(-345, 200, 96, 5); //2
      //Vertical
      new walls.Sprite(-300, 150, 5, 109); //3
      //Vertical
      new walls.Sprite(-200, 230, 5, 109); //4
      //Horizontal
      new walls.Sprite(-200, 95, 200, 5); //5
      //Vertical 
      new walls.Sprite(-395, 800, 5, 1600); //6
      //Horizontal
      new walls.Sprite(-160, 282, 300, 5); //7
      //Vertical
      new walls.Sprite(-100, 150, 5, 109); //8
      //Horizontal
      new walls.Sprite(-160, 390, 300, 5); //9
  
  //Maze Part 2
      //Vertical
      new walls.Sprite(-310, 425, 5, 85); //10
      //Horizontal
      new walls.Sprite(-205, 470, 220, 5); //11
      //Horizontal
      new walls.Sprite(-145, 560, 260, 5); //12
      //Vertical
      new walls.Sprite(-95, 650, 5, 185); //13
      //Horizontal
      new walls.Sprite(-290, 650, 200, 5); //14
      //Horizontal
      new walls.Sprite(-240, 740, 100, 5); //15
      //vertical
      new walls.Sprite(-290, 695, 5, 92); //16
      //Horizontal
      new walls.Sprite(-290, 830, 200, 5); //17
      //Vertical
      new walls.Sprite(-95, 900, 5, 120); //18
      //Horizontal
      new walls.Sprite(-145, 960, 100, 5); //19
      //Vertical 
      new walls.Sprite(-95, 1000, 5, 120); //20
      //Vertical
      new walls.Sprite(-195, 1060, 5, 200); //21
      //Horizontal 
      new walls.Sprite(-100, 1156, 180, 5); //22
      //Vertical
      new walls.Sprite(-300, 1020, 5, 120); //23
      //Horizontal
      new walls.Sprite(-350, 1080, 110, 5); //24
      //Horizontal
      new walls.Sprite(-350, 1160, 110, 5); //25
      //Horizontal
      new walls.Sprite(-100, 1256, 180, 5); //26
      //Vertical
      new walls.Sprite(-300, 1320, 5, 120); //27
      //Horizontal
      new walls.Sprite(-350, 1380, 400, 5); //28
      //Horizontal Bottom Wall
      new walls.Sprite(-200, 1595, 390, 5); //29
}//Close setup  
    


/* DRAW LOOP REPEATS */
function draw() {

  // Check enter button
  if (enterButton.mouse.presses()){
    print ("pressed");
    prepScreen1();
  }

  if (screen == 1){
    background(255);
    imageMode(CENTER);
    image(gradient, width/2, height/2);

  //Move the player
    if (kb.pressing("left")) {
    player.vel.x = -5;
  } else if (kb.pressing("right")) {
    player.vel.x = 5;
  } else if (kb.pressing("up")) {
    player.vel.y = -5;
  } else if (kb.pressing("down")) {
    player.vel.y = 5;
  } else {
    player.vel.x = 0;
    player.vel.y = 0;
  }


      //Move the obstacle
    if (obstacle.x > 365){
      obstacle.vel.x = -1;
    } else if(obstacle.x < 200){
      obstacle.vel.x = 1;
    }

    if (obstacle1.x > 365){
      obstacle1.vel.x = -1;
    } else if(obstacle1.x < 50){
      obstacle1.vel.x = 1;
    }

    if (obstacle2.x > 365){
      obstacle2.vel.x = -4;
    } else if(obstacle2.x < 50){
      obstacle2.vel.x = 4;
    }
  //If player touches obstacle, start again
    if (player.collides(obstacle)) {
      player.x = 350;
      player.y = 50;
    }

    if (player.collides(obstacle1)) {
      player.x = 350;
      player.y = 50;
    }

    if (player.collides(obstacle2)) {
      player.x = 350;
      player.y = 50;
    }

    if (player.collides(light)) {
      light.x = -500;
      player.img = happyImg;
    }

    //Collecting Hope
    if(player.collides(hope)) {
      hope.x = -500;
      score = score + 1;
    }

    if(player.collides(hope1)) {
      hope1.x = -500;
      score = score + 1;
    }

    if(player.collides(hope2)) {
      hope2.x = -500;
      score = score + 1;
    }

    if(player.collides(hope3)) {
      hope3.x = -500;
      score = score + 1;
    }

    if(player.collides(hope4)) {
      hope4.x = -500;
      score = score + 1;
    }    

    // Draw start and end text
  fill(0);
  textSize(20);
  text('Begin', 330, 20);

  //Player cannot go above maze
  if (player.y < 20) {
    player.y = 20;
  }

  //Player Reaches the end of Maze
  if (player.y > 1380) {
    fill(0);
    textSize(20);
    text("You have found the light \nat the end of the tunnel!", 200, 1550);

  }

    
}
}

/* FUNCTIONS */

function prepScreen1(){
  //set our screen variable
  screen = 1; 
  
  //remove sprites from the previous screen by setting their position off the screen.
  enterButton.pos = {x: -50, y:-50};
  
  player.pos = {x: 350, y:50};

  //camera settings

  
  walls[0].position.x = 160;
  walls[1].position.x = 10;
  walls[2].position.x = 345;
  walls[3].position.y = 300;
  walls[4].position.x = 200;
  walls[5].position.x = 200;
  walls[6].position.x = 395;
  walls[7].position.x = 160;
  walls[8].position.x = 100;
  walls[9].position.x = 160;
  walls[10].position.x = 310;
  walls[11].position.x = 205;
  walls[12].position.x = 145;
  walls[13].position.x = 95;
  walls[14].position.x = 290;
  walls[15].position.x = 240;
  walls[16].position.x = 290;
  walls[17].position.x = 290;
  walls[18].position.x = 95;
  walls[19].position.x = 145;
  walls[20].position.x = 95;
  walls[21].position.x = 195;
  walls[22].position.x = 100;
  walls[23].position.x = 300;
  walls[24].position.x = 350;
  walls[25].position.x = 350;
  walls[26].position.x = 100;
  walls[27].position.x = 300;
  walls[28].position.x = 350;
  walls[29].position.x = 200;
  
  //Create obstacle/s
  obstacle = new Sprite(sadImg,200,335,40,40, "k");
  obstacle.rotationLock = true;
  obstacle.vel.x = 1;

    obstacle1 = new Sprite(sad1Img,200,780,40,40, "k");
  obstacle1.rotationLock = true;
  obstacle1.vel.x = 1;

  obstacle2 = new Sprite(sad2Img,200,1200,40,40, "k");
  obstacle2.rotationLock = true;
  obstacle2.vel.x = 2;

  //Create Light
  light = new Sprite(lightImg,200, 1500, 40, 40, "k");

  //Hope Points
  
  hope = new Sprite(hopeImg,50, 50, 40, 40, "k");
  
  hope1 = new Sprite(hopeImg,150, 130, 40, 40, "k");

  hope2 = new Sprite(hopeImg,350, 775, 40, 40, "k");

  hope3 = new Sprite(hopeImg,350, 1050, 40, 40, "k");

  hope4 = new Sprite(hopeImg,265, 425, 40, 40, "k");


}