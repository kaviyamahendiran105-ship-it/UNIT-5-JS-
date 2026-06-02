document.getElementById('demoBtn').addEventListener('click', () => {
    const output = document.getElementById('output');
    output.innerHTML = 'Output:<br>';
    function log(msg) {
        let p = document.createElement('p');
        p.textContent = msg;
        output.appendChild(p);
    }
    let student = {
        name: 'Emma',
        age: 22,
        courses: ['Math', 'Science']
    };
    let jsonString = JSON.stringify(student);
    log(`JSON stringify: ${jsonString}`);
    let parsedObj = JSON.parse(jsonString);
    log(`JSON parse: name = ${parsedObj.name}, courses = ${parsedObj.courses.join(', ')}`);
    let jsonArray = '[{"id":1, "product":"Laptop"}, {"id":2, "product":"Mouse"}]';
    let products = JSON.parse(jsonArray);
    log(`Parsed array: ${products[0].product} and ${products[1].product}`);
    log(`Type of JSON string: ${typeof jsonString}`);
    log(`Type after parse: ${typeof products}`);
});