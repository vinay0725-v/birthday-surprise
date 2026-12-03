
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

const image = new Image();
image.src = "images/her-photo.jpg";

let particles = [];
let canvasWidth = 0;
let canvasHeight = 0;
let animationStarted = false;

function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    canvasWidth = rect.width;
    canvasHeight = rect.height;

    canvas.width = Math.round(canvasWidth * dpr);
    canvas.height = Math.round(canvasHeight * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (image.complete && image.naturalWidth > 0) {
        createParticles();
    }
}

function createParticles() {
    particles = [];

    const offCanvas = document.createElement("canvas");
    const offCtx = offCanvas.getContext("2d");

    // Make the photograph cover the entire screen
    offCanvas.width = Math.ceil(canvasWidth);
    offCanvas.height = Math.ceil(canvasHeight);

    const scale = Math.max(
        canvasWidth / image.naturalWidth,
        canvasHeight / image.naturalHeight
    );

    const imgWidth = image.naturalWidth * scale;
    const imgHeight = image.naturalHeight * scale;

    const offsetX = (canvasWidth - imgWidth) / 2;
    const offsetY = (canvasHeight - imgHeight) / 2;

    // Draw photograph across the complete canvas
    offCtx.drawImage(
        image,
        offsetX,
        offsetY,
        imgWidth,
        imgHeight
    );

    const pixels = offCtx.getImageData(
        0,
        0,
        offCanvas.width,
        offCanvas.height
    ).data;

    // Automatically adjust particle density
    // Optimised particle density
const spacing = Math.max(
    6,
    Math.ceil(Math.sqrt(
        (canvasWidth * canvasHeight) / 12000
    ))
);

    for (let y = 0; y < offCanvas.height; y += spacing) {
        for (let x = 0; x < offCanvas.width; x += spacing) {

            const index = (y * offCanvas.width + x) * 4;

            const r = pixels[index];
            const g = pixels[index + 1];
            const b = pixels[index + 2];
            const a = pixels[index + 3];

            if (a < 80) continue;

            particles.push({
                x: Math.random() * canvasWidth,
                y: Math.random() * canvasHeight,

                targetX: x,
                targetY: y,

                color: `rgb(${r}, ${g}, ${b})`,

                size: Math.max(0.9, spacing * 0.22)
                      + Math.random() * 0.35,

                speed: 0.035 + Math.random() * 0.025,

                phase: Math.random() * Math.PI * 2
            });
        }
    }

    // Start animation only once
    if (!animationStarted) {
        animationStarted = true;
        animate();
    }
}

function animate() {
    if (!animationStarted) return;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    const time = Date.now() * 0.001;

    for (const particle of particles) {

        // Move particles towards photograph positions
        particle.x +=
            (particle.targetX - particle.x) * particle.speed;

        particle.y +=
            (particle.targetY - particle.y) * particle.speed;

        // Subtle glowing effect
        const glow = Math.sin(
            time * 2 + particle.phase
        );

        const size = particle.size + glow * 0.15;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            Math.max(0.5, size),
            0,
            Math.PI * 2
        );

        ctx.fillStyle = particle.color;
ctx.fill();
    }

    requestAnimationFrame(animate);
}

// Load photograph
image.onload = function () {
    resizeCanvas();
};

// Photograph loading error
image.onerror = function () {
    console.error(
        "Photograph not found. Check images/her-photo.jpg"
    );
};

// Handle screen resizing
window.addEventListener("resize", resizeCanvas);

// BIRTHDAY SURPRISE INTERACTION

const surpriseBtn = document.getElementById("surpriseBtn");
const finalMessage = document.getElementById("finalMessage");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const yesMessage = document.getElementById("yesMessage");
const extraMessage = document.getElementById("extraMessage");

let yesScale = 1;

surpriseBtn.addEventListener("click", function () {

    finalMessage.classList.remove("hidden");

    surpriseBtn.textContent = "Surprise Unlocked! ❤️";

    surpriseBtn.disabled = true;

    finalMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

// NO BUTTON: YES BUTTON GETS BIGGER

noBtn.addEventListener("click", function () {

    yesScale += 0.25;

    yesBtn.style.transform = `scale(${yesScale})`;

    noBtn.textContent = "Think Again! 🙈";

});


// YES BUTTON: TYPEWRITER MESSAGE

const typedMessage = document.getElementById("typedMessage");

// Your personal birthday paragraph goes here

const birthdayText = `The day you were born, the world received a beautiful soul, and I received someone who makes my world more special.

May your life always be filled with endless smiles, beautiful moments and all the happiness you deserve.

Keep shining. May your smile never fade and your happiness never end, my girl.

Happy Birthday!! ❤️✨🫶`;


let typingIndex = 0;

function typeBirthdayMessage() {

    if (typingIndex < birthdayText.length) {

        typedMessage.textContent += birthdayText.charAt(typingIndex);

        typingIndex++;

        setTimeout(typeBirthdayMessage, 65);

    } else {

        typedMessage.classList.add("finished");

    }
}

yesBtn.addEventListener("click", function () {

    yesMessage.classList.remove("hidden");

    typedMessage.classList.remove("hidden");

    typedMessage.textContent = "";

    typingIndex = 0;

    noBtn.style.display = "none";

    yesBtn.style.display = "none";

    setTimeout(typeBirthdayMessage, 700);

});


// Initial setup
resizeCanvas();
