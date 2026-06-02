document.getElementById('debugBtn').addEventListener('click', () => {
    const output = document.getElementById('output');
    output.innerHTML = 'Output:<br>Check browser console (F12) for detailed logs';
    let users = [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' }
    ];
    console.log('Normal log: users array', users);
    console.table(users);
    console.time('loopTime');
    let sum = 0;
    for (let i = 0; i < 100000; i++) sum += i;
    console.timeEnd('loopTime');
    console.warn('This is a warning message');
    console.error('This is an error example');
    console.info('Information message');
    let x = 10, y = 20;
    console.assert(x > y, 'x is not greater than y');
    debugger;
    let result = x + y;
    console.log(`Result after debugger: ${result}`);
    let p = document.createElement('p');
    p.textContent = 'Debug demo completed. See console for all outputs.';
    output.appendChild(p);
});