/*
  To Do
 * make deleteCursor() apply to all sizes
 */


// Mr. Kerchner's code in framework.js has these helper functions:

// function setPixel(image, x, y, color)
// function getPixel(image, x, y) returns a color
// function isPixel(image, x, y, color) returns boolean true or false
// In all the above, color is an object { r, g, b }
// where r, g, and b are numbers between 0 and 255.

// function getCanvasCoord(x, y) converts screen coordinates to pixel coordinates.
// The canvas width and height is stored in the variable DIM = 100
// The UPPER LEFT of the canvas is (0, 0) and the LOWER RIGHT is (99, 99)

MAX_FPS = 120; // Maximum frames per second is set here
let SIZE = 1;
let radius = Math.floor(SIZE / 2);
const MAX_SIZE = Math.round(DIM / 5);

// Define colors
const TAN = { r: 232, g: 204, b: 130 };
const BLUE = { r: 0, g: 0, b: 255};
const BGCOLOR = { r: 200, g: 200, b: 200 };
const BROWN = { r: 64, g: 28, b: 20};
const WHITE = { r: 255, g: 255, b : 255};
const PINK = { r: 217, g: 141, b:194};
const colors = [TAN, BLUE, BGCOLOR, BROWN];
let mousex, mousey;
let [oldmousex, oldmousey] = [0, 0];
let oldcolors = [BGCOLOR];
let oldColor = BGCOLOR;
let mouseColor = TAN;
let previouscolor;

// Mr. Kerchner's code calls start() once at the very beginning.
// This code should fill the initial canvas with a color.
function start() {
  for (let x = 0; x < DIM; x++) {
    for (let y = 0; y < DIM; y++) {
      setPixel(image, x, y, BGCOLOR);
    }
  }
}   
// Mr. Kerchner's code calls update() once per frame: MAX_FPS times per second.
// Access the next frame using the variable `image`.
// Access the previous frame using the variable `oldImage`.
function update() {
  drawCursor();
  for (let y = DIM - 1; y >= 0; y--) {
    for (let x = 0; x < DIM; x++) {
      
      //gravity logic
      gravityLogic(x, y);

      //water logic
      waterLogic(x, y);
    }
  }
}

function gravityLogic(x, y) {
  if (y < 1) {return};
  if(x <= mousex + radius && y <= mousey + radius + 1 && x >= mousex - radius && y >= mousey - radius) {return;}
  if (isPixel(image, x, y, BGCOLOR) && !(isPixel(image, x, y - 1, BGCOLOR))) {
    previouscolor = getPixel(image, x, y - 1);
    setPixel(image, x, y, previouscolor);
    setPixel(image, x, y - SIZE, BGCOLOR);
  }
}

function checkDirections (x, y, addendToX, addendToY, color1, color2) {
  return isPixel(image, x, y, color1) && isPixel(image, x + addendToX, y + addendToY, color2);
}

function drawCursor() {
  deleteCursor();
  oldmousex = mousex;
  oldmousey = mousey;
  oldColor = getPixel(image, oldmousex, oldmousey);
  //oldcolors = [];
  for (x = mousex - radius; x <= mousex + radius; x++) {
   for (y = mousey - radius; y <= mousey + radius; y++) {
      //oldColors.append(getPixel(image, x, y));
      setPixel(image, x, y, mouseColor);
    }
  }
}

function deleteCursor() {

  for (x = oldmousex - radius; x <= oldmousex + radius; x++) {
    for (y = oldmousey - radius; y <= oldmousey + radius; y++) {
      //setPixel(image, x, y, oldcolors)
    }
  }

  setPixel(image, oldmousex, oldmousey, oldColor);
}

// Event listeners (functions that happen when the user does something)

function mousedown(event) {
  for (x = mousex - radius; x <= mousex + radius; x++) {
    for (y = mousey - radius; y <= mousey + radius; y++) {
      setPixel(image, x, y + 1, mouseColor);
    }
  }
  drawCursor();
}

function mousemove(event) {
  [mousex, mousey] = getCanvasCoord(event.clientX, event.clientY);
  mousex = Math.floor(mousex);
  mousey = Math.floor(mousey);
}

function wheel(event) {
  if(event.deltaY > 0 && SIZE > 1) {
    SIZE--
    radius = Math.floor(SIZE / 2);
    drawCursor();
  } else if(event.deltaX && SIZE < MAX_SIZE) {
    SIZE++;
    radius = Math.floor(SIZE / 2);
    drawCursor();
  }
}

function changeMaterial(material) {mouseColor = material;}

document.getElementById("sand").addEventListener("click",() => changeMaterial(TAN));
document.getElementById("water").addEventListener("click",() => changeMaterial(BLUE));
document.getElementById("eraser").addEventListener("click",() => changeMaterial(BGCOLOR));
document.getElementById("brick").addEventListener("click",() => changeMaterial(BROWN));
canvas.addEventListener("mousedown", mousedown);
canvas.addEventListener("mousemove", mousemove);
canvas.addEventListener("wheel", wheel);

function coortoarray(x, y) {return DIM * y + x;}
