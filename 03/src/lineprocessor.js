module.exports = (function() {

    // Reads each line and converts it to an array of characters
    this.processLine = (line, accumulator)  => {
        const row = []
        Array.from(line).forEach(value => row.push(value));
        accumulator.push(row)
    }
    return this;
})();