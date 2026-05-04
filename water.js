//variables
var me;
var meDown;
var meLeftDown;
var meRightDown;
var verticalDensitySum;
var leftDiagonalDensitySum;
var rightDiagonalDensitySum;
var diagonalDensitySum;

function waterLogic(x, y){
  me = waterdensities[coortoarray(x, y)];
  meDown = waterdensities[coortoarray(x, y + 1)];
  meLeftDown = waterdensities[coortoarray(x - 1, y + 1)];
  meRightDown = waterdensities[coortoarray(x + 1, y + 1)];
  verticalDensitySum = me + meDown;
  leftDiagonalDensitySum = me + meLeftDown;
  rightDiagonalDensitySum = me + meRightDown;
  diagonalDensitySum = me + meLeftDown + meRightDown;
  
  // if(meRightDown != 1.0 && meLeftDown != 1.0 && !(isPixel(image, x, y + 1, TAN) || isPixel(image, x, y + 1, DARKTAN))) {
     waterfallsdiagonallydown(x, y);
  // } else {
    //waterfallsdown(x, y);
  //}
}

function setWater(x, y, settingto) {
  waterfuturedensities[coortoarray(x, y)] += settingto;
}

function waterfallsdown(x, y){
  if (isBlue(x, y)){
    //case 1: all of a goes into b
    if (verticalDensitySum <= 1.0) {
      setWater(x, y, 0.0);
      setWater(x, y, verticalDensitySum);
    //case 2: some of a goes into b
    } else {
      setWater(x, y, verticalDensitySum - 1.0);
      setWater(x, y, 1.0);
    }
  }
}

function waterfallsdiagonallydown(x, y) {
 // if (isBlue(x, y)) {
    //case 1: a + b + c <= 2.0
    if(diagonalDensitySum <= 2) {
      setWater(x, y, 0);
      setWater(x - 1, y + 1, diagonalDensitySum / 2);
      setWater(x + 1, y + 1, diagonalDensitySum / 2);
    //case 2: a + b + c <= 3.0
    } else {
      setWater(x, y, diagonalDensitySum - 2.0);
      setWater(x - 1, y + 1, 1.0);
      setWater(x + 1, y + 1, 1.0);
    }
  }
//}

function isBlue(x, y){return isPixel(image, x, y, BLUE)}

function emptyWaterFutureDensities() {
  for (let y = DIM - 1; y >= 0; y--) {
    for (let x = 0; x < DIM; x++) {
      waterfuturedensities[coortoarray(x, y)] = 0;
    }
  }
}
