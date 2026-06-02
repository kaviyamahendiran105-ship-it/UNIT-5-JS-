// ES6 Features Demo

function log(msg) {
    const output = document.getElementById('output');
    const p = document.createElement('p');
    p.textContent = msg;
    output.appendChild(p);
}

document.getElementById('demoBtn').addEventListener('click', () => {
    const outputDiv = document.getElementById('output');
    outputDiv.innerHTML = ''; // clear

    let name = "John";
    const age = 30;
    log(`let & const: name = ${name}, age = ${age}`);


    const greeting = `Hello, my name is ${name} and I am ${age} years old.`;
    log(`Template literal: ${greeting}`);

  
    const colors = ["red", "green", "blue"];
    const [first, second] = colors;
    log(`Array destructuring: first = ${first}, second = ${second}`);

    const person = { firstName: "Alice", lastName: "Smith" };
    const { firstName, lastName } = person;
    log(`Object destructuring: ${firstName} ${lastName}`);

    
    const arr1 = [1, 2, 3];
    const arr2 = [4, 5, 6];
    const combined = [...arr1, ...arr2];
    log(`Spread operator: combined array = [${combined}]`);

    
    function sum(...numbers) {
        return numbers.reduce((total, num) => total + num, 0);
    }
    const total = sum(1, 2, 3, 4);
    log(`Rest parameters: sum(1,2,3,4) = ${total}`);
});