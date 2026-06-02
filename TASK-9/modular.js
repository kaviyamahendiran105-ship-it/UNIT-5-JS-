document.addEventListener('DOMContentLoaded', function() {
    const MathModule = (function() {
        function add(a, b) { return a + b; }
        function multiply(a, b) { return a * b; }
        return { add, multiply };
    })();

    const GreetingModule = (function() {
        function greet(name) { return `Hello, ${name}!`; }
        return { greet };
    })();

    document.getElementById('demoBtn').addEventListener('click', function() {
        const output = document.getElementById('output');
        output.innerHTML = 'Output:<br>';
        function log(msg) {
            let p = document.createElement('p');
            p.textContent = msg;
            output.appendChild(p);
        }
        log(GreetingModule.greet('Alice'));
        log(`Add: ${MathModule.add(10, 5)}`);
        log(`Multiply: ${MathModule.multiply(4, 3)}`);
    });
});