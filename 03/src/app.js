const fileProcessor = require("../../libs/js-libs/fileprocessor");
const lineProcessor = require("./lineprocessor");

// Setup the 2d Grid
const grid = [];

fileProcessor.process('../demo-input-5.txt', lineProcessor, grid)
    .then(() =>  {
        solution1(grid);
        solution2(grid);
    })
    .catch((err) => {
        console.error(err);
    });

function solution1(grid) {
    let result = 0;

    let gridSize = grid.length;
    // We go 1 less than gridSize because there's no reason to check the final row because we're always looking down
    for (let row = 0; row < gridSize - 1; row++) {
        // No reason to check the final col because we're always looking right
        for (let col = 0; col < gridSize - 1; col++) {
            if (grid[row][col] === '#')
                result += findSquares(grid, row, col, gridSize);
        }
    }

    console.log("Solution 1: " + result);
}

function solution2(values) {
    let result = 0

    console.log("Solution 2: " + result);
}

// Checks from 2:2 squares up to the max possible size square which is relative to the row/col position
function findSquares(grid, row, col, gridSize) {

    let boxCount = 0;

    // First of all figure out what is the LARGEST box we
    // can find given our current position.  This value is
    // the number of spaces we have to hop to check for that
    // box.
    let maxSize = gridSize - (Math.max(row, col)) - 1;
    for (let sizeCheck = 1; sizeCheck <= maxSize; sizeCheck++) {
        if (isBox(row, col, sizeCheck)) {
            boxCount++;
        }
    }
    return boxCount;
}

// Using the row/col... Look in 3 directions:
// To the right (col + size)
// Down (row + size)
// If both of those have '#' markers then check from the right top corner down (col + size, row) -> (col + size + row)
function isBox(row, col, size) {
    let boxFound;
    boxFound = grid[row][col + size] === '#'
    boxFound = boxFound && grid[row + size][col] === '#'
    boxFound = boxFound && grid[row + size][col + size] === '#'
    return boxFound;
}