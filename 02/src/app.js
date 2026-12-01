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
    results = 0;
    console.log("Solution 1: " + result);
}

function solution2(values) {
    result = 0;
    console.log("Solution 2: " + result);
}
