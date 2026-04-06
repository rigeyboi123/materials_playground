// Mr. Kerchner's code in framework.js has these helper functions:

// function setPixel(image, x, y, color)
// function getPixel(image, x, y) returns a color
// function isPixel(image, x, y, color) returns boolean true or false
// In all the above, color is an object { r, g, b }
//    where r, g, and b are numbers between 0 and 255.

// function getCanvasCoord(x, y) converts screen coordinates to pixel coordinates.
// The canvas width and height is stored in the variable DIM = 100
// The UPPER LEFT of the canvas is (0, 0) and the LOWER RIGHT is (99, 99)

MAX_FPS = 120; // Maximum frames per second is set here

// Define colors if you want.
const TAN = { r: 232, g: 204, b: 130 };
const BLUE = { r: 19, g: 59, b: 207};
const LEFTBLUE = { r: 255, g: 0, b: 0};
const RIGHTBLUE = { r: 0, g: 255, b: 0};
const BLACK = { r: 0, g: 0, b: 0 };
const DARKTAN = { r: 148, g: 133, b: 93}
let color = TAN;

// Mr. Kerchner's code calls start() once at the very beginning.
// This code should fill the initial canvas with a color.
function start() {
  for (let x = 0; x < DIM; x++) {
    for (let y = 0; y < DIM; y++) {
      setPixel(image, x, y, BLACK);
    }
  }
}

// Mr. Kerchner's code calls update() once per frame: MAX_FPS times per second.
// Access the next frame using the variable `image`.
// Access the previous frame using the variable `oldImage`.
function update() {
  for (let y = DIM - 1; y >= 0; y--) {
    for (let x = 0; x < DIM; x++) {
      let left;
      let right;
      let previouscolor;
      //gravity logic
      if (isPixel(image, x, y, BLACK) && !(isPixel(image, x, y - 1, BLACK))) {
        previouscolor = getPixel(image, x, y - 1);
        setPixel(image, x, y, previouscolor);
        setPixel(image, x, y - 1, BLACK);
      }

      //water logic
      if (isPixel(image, x - 1, y, BLACK)) {
        left = 1;
      } else {
        left = 0;
      }
      if (isPixel(image, x + 1, y, BLACK)) {
        right = 1;
      } else {
        right = 0;
      }
      if (isPixel(image, x, y, BLUE)) {
      if (Math.random() > 0.5 && (checkDirections(x, y, 0, 1, BLUE, BLUE) || checkDirections(x, y, 0, 1, BLUE, DARKTAN)) && left == 1) {
        setPixel(image, x, y, BLACK);
        setPixel(image, x - 1, y, LEFTBLUE);
      } else if ((checkDirections(x, y, 0, 1, BLUE, BLUE) || checkDirections(x, y, 0, 1, BLUE, DARKTAN)) && right == 1) {
        setPixel(image, x, y, BLACK);
        setPixel(image, x + 1, y, RIGHTBLUE);
      }
      //wet sand logic
      if (checkDirections(x, y, 0, 1, TAN, BLUE)) {
        setPixel(image, x, y, BLACK)
        setPixel(image, x, y + 1, DARKTAN)
      }
      if (checkDirections(x, y, 0, -1, TAN, BLUE)) {
        setPixel(image, x, y - 1, BLACK)
        setPixel(image, x, y, DARKTAN)
      }
      // if (isPixel(image, x, y, LEFTBLUE) && left) {
      //   setPixel(image, x, y, BLACK);
      //   setPixel(image, x - 1, y, LEFTBLUE)
      // }
      // if (isPixel(image, x, y, RIGHTBLUE) && right) {
      //   setPixel(image, x, y, BLACK);
      //   setPixel(image, x + 1, y, RIGHTBLUE)
      // }
    }
    }
  }
}

function checkDirections (x, y, addendToX, addendToY, color1, color2) {
  return isPixel(image, x, y, color1) && isPixel(image, x + addendToX, y + addendToY, color2);
}

// Event listeners (functions that happen when the user does something)

function mousedown(event) {
  const [x, y] = getCanvasCoord(event.clientX, event.clientY);
  for (x2 = x - 9; x2 < x + 9; x2++) {
    for (y2 = y - 9; y2 < y + 9; y2++) {
      setPixel(image, x2, y2, color);
    }
  }
}

function keydown(event){
  const [x, y] = getCanvasCoord(event.clientX, event.clientY);
  if (color == TAN) {
    color = BLUE;
  } else if (color == BLUE) {
    color = BLACK;
  } else {
    color = TAN;
  }
}

canvas.addEventListener("mousedown", mousedown);
document.addEventListener("keydown", keydown);
