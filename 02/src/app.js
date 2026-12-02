const fileProcessor = require("../../libs/js-libs/fileprocessor");
const lineProcessor = require("./lineprocessor");


// Create a dictionary of rail position
const railPositions = {
    'r': 0,
    'o': 1,
    'y': 2,
    'g': 3,
    'b': 4,
    'v': 5
};
let values = [];

fileProcessor.process('../demo-input.txt', lineProcessor, values)
    .then(() =>  {
        let moves = values.map(move => railPositions[move]);
        solution1(moves);
        solution2(moves);
    })
    .catch((err) => {
        console.error(err);
    });

function solution1(values) {
    let result = 0;

    let currentLoc = 0;
    values.forEach((newLoc) => {
        if (newLoc <= currentLoc) {
            // this formula handles any wrap
            result += (6 - currentLoc) + newLoc;
        }
        else {
            result += newLoc - currentLoc;
        }
        currentLoc = newLoc;
    });

    console.log("Solution 1: " + result);
}

function solution2(values, pathway) {
    result = 0;
    console.log("Solution 2: " + result);
}
