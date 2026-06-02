// Arrow Functions Demo

function log(msg) {
    const output = document.getElementById('output');
    const p = document.createElement('p');
    p.textContent = msg;
    output.appendChild(p);
}

document.getElementById('demoBtn').addEventListener('click', () => {
    const outputDiv = document.getElementById('output');
    outputDiv.innerHTML = '';

    
    function addTraditional(a, b) {
        return a + b;
    }
    const addArrow = (a, b) => a + b;
    log(`Traditional add(2,3) = ${addTraditional(2,3)}`);
    log(`Arrow add(2,3) = ${addArrow(2,3)}`);

    
    const sayHello = () => "Hello World!";
    log(`No-param arrow: ${sayHello()}`);

    
    const square = x => x * x;
    log(`Single param square(5) = ${square(5)}`);

    
    const makePerson = (name, age) => ({ name, age });
    const p = makePerson("Bob", 25);
    log(`Arrow returning object: name=${p.name}, age=${p.age}`);

    
    const numbers = [1, 2, 3, 4];
    const doubled = numbers.map(n => n * 2);
    const evens = numbers.filter(n => n % 2 === 0);
    log(`Map arrow: doubled = [${doubled}]`);
    log(`Filter arrow: evens = [${evens}]`);

    const obj = {
        name: "MyObject",
        traditionalFunc: function() {
            setTimeout(function() {
                log(`Traditional this.name = ${this.name}`); 
            }, 10);
        },
        arrowFunc: function() {
            setTimeout(() => {
                log(`Arrow this.name = ${this.name}`); 
            }, 10);
        }
    };
    obj.traditionalFunc();
    obj.arrowFunc();
});