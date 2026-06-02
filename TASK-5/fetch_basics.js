document.getElementById('fetchBtn').addEventListener('click', () => {
    const output = document.getElementById('output');
    output.innerHTML = 'Output:<br>Loading...<br>';
    function log(msg) {
        let p = document.createElement('p');
        p.textContent = msg;
        output.appendChild(p);
    }
    fetch('https://jsonplaceholder.typicode.com/posts/1')
        .then(response => {
            if (!response.ok) throw new Error('Network error');
            return response.json();
        })
        .then(data => {
            output.innerHTML = 'Output:<br>';
            log(`Title: ${data.title}`);
            log(`Body: ${data.body}`);
            log(`User ID: ${data.userId}`);
        })
        .catch(error => {
            output.innerHTML = 'Output:<br>';
            log(`Error: ${error.message}`);
        });
});