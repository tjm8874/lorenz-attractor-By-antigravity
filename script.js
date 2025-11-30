const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const speedInput = document.getElementById('speed');
const speedValue = document.getElementById('speed-value');
const sigmaInput = document.getElementById('sigma');
const sigmaValue = document.getElementById('sigma-value');
const rhoInput = document.getElementById('rho');
const rhoValue = document.getElementById('rho-value');
const betaInput = document.getElementById('beta');
const betaValue = document.getElementById('beta-value');
const resetButton = document.getElementById('reset');

let width, height;
let x = 0.01;
let y = 0;
let z = 0;

let sigma = 10;
let rho = 28;
let beta = 8.0 / 3.0;

let points = [];
let animationId;
let speed = 3;
let hue = 0;

function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    ctx.fillStyle = '#0f0f13';
    ctx.fillRect(0, 0, width, height);
}

function init() {
    resize();
    reset();
    animate();
}

function reset() {
    x = 0.01;
    y = 0;
    z = 0;
    points = [];
    hue = 0;

    // Reset parameters to default
    speed = 3;
    sigma = 10;
    rho = 28;
    beta = 8.0 / 3.0; // approx 2.666...

    // Update UI
    speedInput.value = speed;
    speedValue.textContent = speed;

    sigmaInput.value = sigma;
    sigmaValue.textContent = sigma;

    rhoInput.value = rho;
    rhoValue.textContent = rho;

    // For beta slider, we use 2.66 as approx value for display/slider
    betaInput.value = 2.66;
    betaValue.textContent = 2.66;

    ctx.fillStyle = '#0f0f13';
    ctx.fillRect(0, 0, width, height);
}

function draw() {
    const dt = 0.01;

    for (let i = 0; i < speed; i++) {
        const dx = (sigma * (y - x)) * dt;
        const dy = (x * (rho - z) - y) * dt;
        const dz = (x * y - beta * z) * dt;

        x = x + dx;
        y = y + dy;
        z = z + dz;

        const scale = 15;
        const drawX = width / 2 + x * scale;
        const drawY = height - 50 - z * scale;

        points.push({ x: drawX, y: drawY, h: hue });

        if (points.length > 1) {
            const lastPoint = points[points.length - 2];
            const currentPoint = points[points.length - 1];

            ctx.beginPath();
            ctx.moveTo(lastPoint.x, lastPoint.y);
            ctx.lineTo(currentPoint.x, currentPoint.y);
            ctx.strokeStyle = `hsl(${hue}, 100%, 50%)`;
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }

        if (points.length > 5000) {
            points.shift();
        }

        hue += 0.1;
        if (hue > 360) hue = 0;
    }
}

function animate() {
    draw();
    animationId = requestAnimationFrame(animate);
}

speedInput.addEventListener('input', (e) => {
    speed = parseInt(e.target.value);
    speedValue.textContent = speed;
});

sigmaInput.addEventListener('input', (e) => {
    sigma = parseFloat(e.target.value);
    sigmaValue.textContent = sigma;
    // Optional: clear canvas on parameter change? 
    // Usually better to let it draw to see the transition or chaos.
    // But for clean visualization, maybe not. Let's keep it continuous.
});

rhoInput.addEventListener('input', (e) => {
    rho = parseFloat(e.target.value);
    rhoValue.textContent = rho;
});

betaInput.addEventListener('input', (e) => {
    beta = parseFloat(e.target.value);
    betaValue.textContent = beta;
});

resetButton.addEventListener('click', () => {
    reset();
});

window.addEventListener('resize', () => {
    resize();
    reset();
});

init();
