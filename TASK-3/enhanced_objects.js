document.getElementById('demoBtn').addEventListener('click', () => {
    const output = document.getElementById('output');
    output.innerHTML = 'Output:<br>';
    function log(msg) {
        let p = document.createElement('p');
        p.textContent = msg;
        output.appendChild(p);
    }
    let name = 'Alice';
    let age = 25;
    let person = { name, age };
    log(`Shorthand property: ${JSON.stringify(person)}`);
    let propName = 'score';
    let obj = { [propName]: 100 };
    log(`Computed property: ${JSON.stringify(obj)}`);
    let calculator = {
        add(a, b) { return a + b; },
        multiply(a, b) { return a * b; }
    };
    log(`Method shorthand: add(5,3) = ${calculator.add(5,3)}`);
    log(`Method shorthand: multiply(4,2) = ${calculator.multiply(4,2)}`);
    let clone = { ...person, city: 'NYC' };
    log(`Object spread: ${JSON.stringify(clone)}`);
});