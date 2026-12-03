const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

const image = new Image();
image.src = "images/her-photo.jpg";

let particles = [];
let canvasWidth = 0;
let canvasHeight = 0;
let animationStarted = false;

const spacing = 5;

function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvasWidth = rect.width;
    canvasHeight = rect.height;

    canvas.width = canvasWidth * dpr;
    canvas.height = canvasHeight * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (image.complete && image.naturalWidth > 0) {
        createParticles();
    }
}

function createParticles() {
    particles = [];

    const offCanvas = document.createElement("canvas");
    const offCtx = offCanvas.getContext("2d");

    // Fit the complete photograph inside the canvas
    const maxWidth = canvasWidth * 0.78;
    const maxHeight = canvasHeight * 0.88;

    const scale = Math.min(
        maxWidth / image.naturalWidth,
        maxHeight / image.naturalHeight
    );

    const imgWidth = image.naturalWidth * scale;
    const imgHeight = image.naturalHeight * scale;

    const offsetX = (canvasWidth - imgWidth) / 2;
    const offsetY = (canvasHeight - imgHeight) / 2;

    offCanvas.width = Math.ceil(imgWidth);
    offCanvas.height = Math.ceil(imgHeight);

    

offCtx.drawImage(
    image,
    0,
    0,
    offCanvas.width,
    offCanvas.height
);

    const pixels = offCtx.getImageData(
        0,
        0,
        offCanvas.width,
        offCanvas.height
    ).data;

    for (let y = 0; y < offCanvas.height; y += spacing) {
        for (let x = 0; x < offCanvas.width; x += spacing) {

            const index = (y * offCanvas.width + x) * 4;

            const r = pixels[index];
            const g = pixels[index + 1];
            const b = pixels[index + 2];
            const a = pixels[index + 3];

            if (a < 80) continue;

            const color = `rgb(${r}, ${g}, ${b})`;

            particles.push({
                x: Math.random() * canvasWidth,
                y: Math.random() * canvasHeight,

                targetX: offsetX + x,
                targetY: offsetY + y,

                color: color,

                size: 1.1 + Math.random() * 0.5,

                speed: 0.025 + Math.random() * 0.025,

                phase: Math.random() * Math.PI * 2,

                offset: Math.random() * 0.6
            });
        }
    }

    animationStarted = true;
    animate();
}

function animate() {
    if (!animationStarted) return;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    const time = Date.now() * 0.001;

    particles.forEach(particle => {

        // Move particles towards their photograph positions
        particle.x +=
            (particle.targetX - particle.x) * particle.speed;

        particle.y +=
            (particle.targetY - particle.y) * particle.speed;

        // Gentle glowing movement
        const glow = Math.sin(
            time * 2 + particle.phase
        );

        const size = particle.size + glow * 0.3;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            Math.max(0.5, size),
            0,
            Math.PI * 2
        );

        ctx.fillStyle = particle.color;

        ctx.shadowBlur = 2 + glow * 1.5;
        ctx.shadowColor = particle.color;

        ctx.fill();

        ctx.shadowBlur = 0;
    });

    requestAnimationFrame(animate);
}

// Load photograph
image.onload = function () {
    resizeCanvas();
};

// Show an understandable error if the photograph is missing
image.onerror = function () {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.font = "16px Arial";

    ctx.fillText(
        "Please add her-photo.jpg inside images folder",
        canvasWidth / 2,
        canvasHeight / 2
    );
};

// Handle window resizing
window.addEventListener("resize", resizeCanvas);

// Birthday surprise button
const surpriseBtn = document.getElementById("surpriseBtn");
const finalMessage = document.getElementById("finalMessage");

surpriseBtn.addEventListener("click", function () {

    finalMessage.classList.remove("hidden");

    surpriseBtn.textContent = "Happy Birthday! ❤️";

    surpriseBtn.disabled = true;

    surpriseBtn.style.opacity = "0.8";
});

// Initial canvas setup
resizeCanvas();