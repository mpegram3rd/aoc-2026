module.exports = (function() {

    // Reads each line in, checks to see if the value is already in the map, if not add it otherwise add 1 to the map entry
    this.processLine = (line, accumulator)  => {
        if (accumulator[line] === undefined) {
            accumulator[line] = 1;
        }
        else {
            accumulator[line] += 1;
        }
    }
    return this;
})();