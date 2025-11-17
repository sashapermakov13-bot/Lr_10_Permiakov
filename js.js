const images = ["apple.jpg", "pear.jpg", "lemon.jpg", "apricot.jpg", "cherry.jpg"];
let attempts = 0;
const maxAttempts = 3;

let name = prompt("Введіть імʼя:");
document.getElementById("userName").innerText = name;

const slot = document.getElementById("slot");
for (let i = 0; i < 9; i++) {
    let div = document.createElement("div");
    div.className = "cell";
    div.innerHTML = `<img src="">`;
    slot.appendChild(div);
}
function spin() {
    if (attempts >= maxAttempts) return;
    attempts++;
    document.getElementById("tries").innerText = `Спроба ${attempts} з 3`;
    const cells = document.querySelectorAll(".cell img");
    for (let i = 0; i < 9; i++) {
        let rand = Math.floor(Math.random() * images.length);
        cells[i].src = images[rand];
    }
    checkWin();
    if (attempts === maxAttempts) {
        document.getElementById("btn").disabled = true;
    }
}
function checkWin() {
    const cells = document.querySelectorAll(".cell img");
    for (let r = 0; r < 3; r++) {
        let a = cells[r * 3].src;
        let b = cells[r * 3 + 1].src;
        let c = cells[r * 3 + 2].src;
        if (a === b && b === c) {
            document.getElementById("result").innerText =
                `Перемога! Рядок ${r + 1}`;
            document.getElementById("btn").disabled = true;
            return;
        }
    }
    if (attempts === maxAttempts) {
        document.getElementById("result").innerText = "Ви програли!";
    }
}
document.getElementById("btn").addEventListener("click", spin);