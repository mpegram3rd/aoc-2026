module.exports = (function() {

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