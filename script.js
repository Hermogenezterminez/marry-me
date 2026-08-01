const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const success = document.getElementById("success");

// Move the NO button anywhere on the screen
function moveButton() {

    const buttonWidth = noBtn.offsetWidth;
    const buttonHeight = noBtn.offsetHeight;

    const maxX = window.innerWidth - buttonWidth - 20;
    const maxY = window.innerHeight - buttonHeight - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

// Run away before the mouse reaches it
document.addEventListener("mousemove", (e) => {

    const rect = noBtn.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distance = Math.hypot(
        e.clientX - centerX,
        e.clientY - centerY
    );

    if (distance < 150) {
        moveButton();
    }

});

// Mobile support
noBtn.addEventListener("touchstart", moveButton);

// Backup events
noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("click", moveButton);

yesBtn.addEventListener("click", () => {

    success.style.display = "flex";

    createHearts();

});

function createHearts() {

    for (let i = 0; i < 60; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "💖";

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "-50px";
        heart.style.fontSize = (20 + Math.random() * 35) + "px";
        heart.style.pointerEvents = "none";
        heart.style.transition = "4s linear";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.style.top = "110vh";
            heart.style.transform = `rotate(${Math.random() * 720}deg)`;

        }, 50);

        setTimeout(() => {

            heart.remove();

        }, 4500);

    }

}