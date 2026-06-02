const output = document.getElementById('output');
function log(msg) {
    let p = document.createElement('p');
    p.textContent = msg;
    output.appendChild(p);
}
function clearOutput() {
    output.innerHTML = 'Output:<br>';
}
document.getElementById('saveLocalBtn').onclick = () => {
    let key = document.getElementById('keyInput').value;
    let val = document.getElementById('valueInput').value;
    if (key && val) {
        localStorage.setItem(key, val);
        clearOutput();
        log(`Saved to localStorage: ${key} = ${val}`);
    } else log('Enter key and value');
};
document.getElementById('saveSessionBtn').onclick = () => {
    let key = document.getElementById('keyInput').value;
    let val = document.getElementById('valueInput').value;
    if (key && val) {
        sessionStorage.setItem(key, val);
        clearOutput();
        log(`Saved to sessionStorage: ${key} = ${val}`);
    } else log('Enter key and value');
};
document.getElementById('showAllBtn').onclick = () => {
    clearOutput();
    log('localStorage items:');
    for (let i = 0; i < localStorage.length; i++) {
        let k = localStorage.key(i);
        log(`  ${k} = ${localStorage.getItem(k)}`);
    }
    log('sessionStorage items:');
    for (let i = 0; i < sessionStorage.length; i++) {
        let k = sessionStorage.key(i);
        log(`  ${k} = ${sessionStorage.getItem(k)}`);
    }
};
document.getElementById('clearLocalBtn').onclick = () => {
    localStorage.clear();
    clearOutput();
    log('localStorage cleared');
};