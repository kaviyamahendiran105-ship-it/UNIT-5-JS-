const output = document.getElementById('output');
function log(msg) {
    let p = document.createElement('p');
    p.textContent = msg;
    output.appendChild(p);
}
document.getElementById('getBtn').addEventListener('click', async () => {
    output.innerHTML = 'Output:<br>Fetching...<br>';
    try {
        let response = await fetch('https://jsonplaceholder.typicode.com/posts/2');
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        let data = await response.json();
        output.innerHTML = 'Output:<br>';
        log(`GET successful: ID ${data.id} - ${data.title.substring(0, 30)}...`);
    } catch (err) {
        output.innerHTML = 'Output:<br>';
        log(`Error: ${err.message}`);
    }
});
document.getElementById('postBtn').addEventListener('click', async () => {
    output.innerHTML = 'Output:<br>Sending POST...<br>';
    try {
        let newPost = {
            title: 'My New Post',
            body: 'This is the content',
            userId: 1
        };
        let response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newPost)
        });
        let data = await response.json();
        output.innerHTML = 'Output:<br>';
        log(`POST response: ID = ${data.id}, title = ${data.title}`);
    } catch (err) {
        output.innerHTML = 'Output:<br>';
        log(`POST error: ${err.message}`);
    }
});