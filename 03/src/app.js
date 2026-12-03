const fileProcessor = require("../../libs/js-libs/fileprocessor");
const lineProcessor = require("./lineprocessor");

// Setup the 2d Grid
const grid = [];
grid.push([]);

fileProcessor.process('../demo-input.txt', lineProcessor, grid)
    .then(() =>  {
        solution1(grid);
        solution2(grid);
    })
    .catch((err) => {
        console.error(err);
    });

function solution1(grid) {
    let result = 0;
    console.log("Solution 1: " + result);
}

function solution2(values) {
    let result = 0

    console.log("Solution 2: " + result);
}
