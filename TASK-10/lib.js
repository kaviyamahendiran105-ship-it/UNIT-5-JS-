const Utils = (function() {
    const PI = 3.14159;
    function sum(a, b) { return a + b; }
    function subtract(a, b) { return a - b; }
    function multiply(a, b) { return a * b; }
    class Utility {
        square(x) { return x * x; }
    }
    return { PI, sum, subtract, multiply, Utility };
})();