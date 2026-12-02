module.exports = (function() {

    // Reads each line and converts it to an array of characters
    this.processLine = (line, accumulator)  => {
        Array.from(line).forEach(value => accumulator.push(value));
    }
    return this;
})();