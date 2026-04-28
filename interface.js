// Generate tick marks
const linesContainer = document.getElementById("lines");
for (let i = 0; i < 12; i++) {
    const tick = document.createElement("div");
    tick.className = "tick";
    // Rotate from center, then push to edge
    // tick.style.transform = `rotate(${i * 30}deg) translateY(-360px)`;
    // linesContainer.appendChild(tick);
}

function setClock() {
    const now = new Date();
    const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
    const minutes = now.getMinutes() + seconds / 60;
    const hours = now.getHours() % 12 + minutes / 60;

    document.getElementById("second_hand").style.transform =
        `rotate(${seconds * 6 + 90}deg)`;
    document.getElementById("minute_hand").style.transform =
        `rotate(${minutes * 6 + 90}deg)`;
    document.getElementById("hour_hand").style.transform =
        `rotate(${hours * 30 + 90}deg)`;
    
    requestAnimationFrame(setClock);
}
requestAnimationFrame(setClock);
