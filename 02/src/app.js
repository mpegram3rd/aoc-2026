const fileProcessor = require("../../libs/js-libs/fileprocessor");
const lineProcessor = require("./lineprocessor");


// Create a dictionary of rail positions
// Instead of dealing with a repeating array we'll just keep wrapping around the
// values.  The numerical value is equivalent to the array position these would be
// in if the sequence was placed in a character array.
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
        // This maps the character values in the input data into the numerical values from the `railPositions` map
        let moves = values.map(move => railPositions[move]);
        solution1(moves);
        solution2(moves);
    })
    .catch((err) => {
        console.error(err);
    });

// Processes the input data in the order it was given in the data file.
function solution1(values) {
    let result = measureDistance(values);

    console.log("Solution 1: " + result);
}

// Attempts to make the robot travel the furthest distance possible by re-ordering all
// the waypoints to place them as far apart as possible.
function solution2(values) {
    // All rails start at position 0
    // Start by placing each step as far apart as possible.
    // Then the greatest distance will always be the number that causes the biggest wrap which is generally the
    // next number down in the sequence
    let positionList = [0, 5, 4, 3, 2, 1]
    let newPathway = []

    // This loop goes through the original array searching for values
    // that match the `position` derived from the `positionList` iterator
    // If it finds a match it pushes onto the `newPathway` array
    positionList.forEach(position => {
        values.forEach((value) => {
            if (value === position) {
                newPathway.push(value);
            }
        })
    })

    // Now that we've re-arranged the pathway into the longest distance order,
    // we just process it like we did in problem 1 to tally the travel distance.
    let result = measureDistance(newPathway);

    console.log("Solution 2: " + result);
}

// Runs the robot over the programmed pathway and tallies up the distance traveled
function measureDistance(pathway) {
    let result = 0;
    let currentLoc = 0;
    pathway.forEach((newLoc) => {
        if (newLoc <= currentLoc) {
            // this formula handles any wrap
            result += (6 - currentLoc) + newLoc;
        }
        else {
            result += newLoc - currentLoc;
        }
        currentLoc = newLoc;
    });
    return result;
}