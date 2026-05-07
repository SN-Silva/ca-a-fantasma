

var naveimg;
var naveX = 300, naveY = 200;
var nv = 10;


function preload() {naveimg = loadImage("nave.png");
}

function setup() {
  createCanvas(600, 400);

}

function draw() {
  background(0,0,0);
  drawShip();
}

function drawShip(){
  image(naveimg, naveX, naveY, 50, 50);
  if(keyIsDown(LEFT_ARROW)){
    naveX -= nv;
  }
  if(keyIsDown(RIGHT_ARROW) && naveX < width - 50){
    naveX += nv;
  }
  if(keyIsDown(UP_ARROW) && naveY > 0){
    naveY -= nv;
  }
  if(keyIsDown(DOWN_ARROW) && naveY < height - 50){
    naveY += nv;
  }
}

function parede(){
  if(naveX < 0){
    naveX = 0;
  }
  if(naveX > width - 50){
    naveX = width - 50;
  }
  if(naveY < 0){
    naveY = 0;
  }
  if(naveY > height - 50){
    naveY = height - 50;
  }
}