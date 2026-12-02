const fileProcessor = require("../../libs/js-libs/fileprocessor");
const lineProcessor = require("./lineprocessor");


values = {}
fileProcessor.process('../demo-input.txt', lineProcessor, values)
    .then(() =>  {
        solution1(values);
        solution2(values);
    })
    .catch((err) => {
        console.error(err);
    });

// Multiply the most common 3 ids together
function solution1(values) {
    // Convert to a descending sorted array based on the count
    valArr = Object.entries(values).sort((a, b) => b[1] - a[1]);
    result = tallyTop3(valArr)
    console.log("Solution 1: " + result);
}

// Multiply the least common 3 ids together
function solution2(values) {
    // Convert to an ascending sorted array based on the count
    valArr = Object.entries(values).sort((a, b) => a[1] - b[1]);
    result = tallyTop3(valArr)
    console.log("Solution 2: " + result);
}

// Reads the top 3 item ids and multiplies them together.
function tallyTop3(valArr) {
    result = 1;
    // convert "key" to a number and multiply the top 3
    for (let i = 0; i < 3; i++) {
        result *= parseInt(valArr[i], 10)
    }
    return result;

}