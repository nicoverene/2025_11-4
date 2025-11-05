
let x,y,d;
let offSet = 0;
let numCircles = 10;
let spacing;
let offSetAmount;
let lineSize;
let colorPallette = ['#FF5733', '#33FF57', '#3357FF', '#F333FF', '#33FFF5'];
function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(600, 600);

  x = width/2;
  y = height/2;
  
  d = width;
  spacing = d/numCircles;
  offSetAmount = spacing;
}

function draw() {

  d = width;
  spacing = d/numCircles;
  offSetAmount = spacing;
  for (let i = 0; i < numCircles; i++)

  {
    fill(colorPallette[i]);
    ellipse(x + offSet, y, d);
    d = d - spacing;

    offSet += offSetAmount;

    if (offSet > spacing || offSet < -spacing) {
      offSetAmount = -offSetAmount  -1;
    }
  }
}








