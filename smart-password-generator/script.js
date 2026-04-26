const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

function generatePassword(length, complexity) {
    let pool = letters;
        if (complexity === "medium") pool += numbers;
        if (complexity === "high") pool += numbers + symbols;

    let password = "";
        for (let i = 0; i < length; i++) {
            password += pool[Math.floor(Math.random() * pool.length)];
        }
        return password;
}

document.getElementById("gen-btn").addEventListener("click", function (e) {
    e.preventDefault();

    const length = Math.min(Math.max(parseInt(document.getElementById('length').value) || 10, 4), 64);
    const complexity = document.getElementById('complexity').value;
    const output = document.getElementById('output');
    const pwText = document.getElementById('pw-text');

    pwText.textContent = generatePassword(length, complexity);
    output.classList.add('visible');
    document.getElementById('copy-btn').classList.add('visible');
});

document.getElementById("copy-btn").addEventListener("click", function () {
    const password = document.getElementById('pw-text').textContent;
        if (!password) return;

    navigator.clipboard.writeText(password).then(function () {
        const btn = document.getElementById('copy-btn');
        btn.textContent = "✅ Copied!";
        setTimeout(() => btn.textContent = "📋 Copy", 2000);
    });
});