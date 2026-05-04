// Mr. Kerchner's code in framework.js has these helper functions:

// function setPixel(image, x, y, color)
// function getPixel(image, x, y) returns a color
// function isPixel(image, x, y, color) returns boolean true or false
// In all the above, color is an object { r, g, b }
//    where r, g, and b are numbers between 0 and 255.

// function getCanvasCoord(x, y) converts screen coordinates to pixel coordinates.
// The canvas width and height is stored in the variable DIM = 100
// The UPPER LEFT of the canvas is (0, 0) and the LOWER RIGHT is (99, 99)

MAX_FPS = 60; // Maximum frames per second is set here
SIZE = 1;

// Define colors if you want.
const TAN = { r: 232, g: 204, b: 130 };
const BLUE = { r: 0, g: 0, b: 255};
const LEFTBLUE = { r: 0, g: 255, b: 0};
const RIGHTBLUE = { r: 255, g: 0, b: 0};
const WHITE = { r: 0, g: 0, b: 0 };
const DARKTAN = { r: 148, g: 133, b: 93}
let color = TAN;
let waterdensities = [];
let waterfuturedensities = [];
let previouscolor;

// Mr. Kerchner's code calls start() once at the very beginning.
// This code should fill the initial canvas with a color.
function start() {
  for (let x = 0; x < DIM; x++) {
    for (let y = 0; y < DIM; y++) {
      setPixel(image, x, y, WHITE);
      waterdensities.push(0.0);
      waterfuturedensities.push(0.0);
    }
  }
}   

// Mr. Kerchner's code calls update() once per frame: MAX_FPS times per second.
// Access the next frame using the variable `image`.
// Access the previous frame using the variable `oldImage`.
function update() {
  
  for (let y = DIM - 1; y >= 0; y--) {
    for (let x = 0; x < DIM; x++) {
      //gravity logic
      gravityLogic(x, y);

      //water logic
      waterLogic(x, y);

      //wet sand logic
      wetSandLogic(x, y);
    }
  }
  //updating visual and waterdensities[]
  for (let y = DIM - 1; y >= 0; y--) {
    for (let x = 0; x < DIM; x++) {
      waterdensities[coortoarray(x, y)] = waterfuturedensities[coortoarray(x, y)];
      if(isBlue(x, y)){
        setPixel(image, x, y, { r: 0, g: 0, b: Math.round(65 + 190 * waterfuturedensities[coortoarray(x, y)])})
      }
    }
  }
  emptyWaterFutureDensities();
}

function wetSandLogic(x, y) {
  if (checkDirections(x, y, 0, 1, TAN, BLUE) ) {
        setPixel(image, x, y, WHITE);
        setPixel(image, x, y + 1, DARKTAN);
      }
      if (checkDirections(x, y, 0, -1, TAN, BLUE)) {
        setPixel(image, x, y - 1, WHITE);
        setPixel(image, x, y, DARKTAN);
  }
}

function gravityLogic(x, y) {
  //if (isBlue(x, y) || isBlue(x, y - 1)) {return};

  if (isPixel(image, x, y, WHITE) && !(isPixel(image, x, y - 1, WHITE))) {
    previouscolor = getPixel(image, x, y - 1);
    setPixel(image, x, y, previouscolor);
    setPixel(image, x, y - 1, WHITE);
  }
}

function checkDirections (x, y, addendToX, addendToY, color1, color2) {
  return isPixel(image, x, y, color1) && isPixel(image, x + addendToX, y + addendToY, color2);
}

// Event listeners (functions that happen when the user does something)

function mousedown(event) {
  const [mousex, mousey] = getCanvasCoord(event.clientX, event.clientY);
  for (x = mousex ; x < mousex + SIZE; x++) {
    for (y = mousey ; y < mousey + SIZE; y++) {
      setPixel(image, x, y, color);
      if(isPixel(image, x, y, BLUE)) {
        waterfuturedensities[coortoarray(x, y)] = 1.0; 
      }
    }
  }
} 

function keydown(event){
  const [x, y] = getCanvasCoord(event.clientX, event.clientY);
  if (color == TAN) {
    color = BLUE;
  } else if (color == BLUE) {
    color = WHITE;
  } else {
    color = TAN;
  }
}

canvas.addEventListener("mousedown", mousedown);
document.addEventListener("keydown", keydown);

function coortoarray(x, y) {return DIM * y + x;}
