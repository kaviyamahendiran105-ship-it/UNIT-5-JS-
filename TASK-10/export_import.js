document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('demoBtn').addEventListener('click', function() {
        const output = document.getElementById('output');
        output.innerHTML = 'Output:<br>';
        function log(msg) {
            let p = document.createElement('p');
            p.textContent = msg;
            output.appendChild(p);
        }
        log(`PI value: ${Utils.PI}`);
        log(`sum (10 + 5) = ${Utils.sum(10, 5)}`);
        log(`subtract (10 - 5) = ${Utils.subtract(10, 5)}`);
        log(`multiply (4 * 3) = ${Utils.multiply(4, 3)}`);
        let util = new Utils.Utility();
        log(`Utility.square(6) = ${util.square(6)}`);
    });
});