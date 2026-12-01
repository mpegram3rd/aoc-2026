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

function solution1(values) {
    // Convert to a sorted array based on the count
    valArr = Object.entries(values).sort((a, b) => b[1] - a[1]);
    result = 1;
    // convert "key" to a number and multiply the top 3
    for (let i = 0; i < 3; i++) {
        result *= parseInt(valArr[i], 10)
    }
    console.log("Solution 1: " + result);
}

function solution2(values) {
    console.log("Solution 2: ");
}