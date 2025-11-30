const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const speedInput = document.getElementById('speed');
const speedValue = document.getElementById('speed-value');
const resetButton = document.getElementById('reset');

let width, height;
let x = 0.01;
let y = 0;
let z = 0;

const sigma = 10;
const rho = 28;
const beta = 8.0 / 3.0;

let points = [];
let animationId;
let speed = 20;
let hue = 0;

function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    
    // Clear and redraw existing points if needed, or just let it continue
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
    ctx.fillStyle = '#0f0f13';
    ctx.fillRect(0, 0, width, height);
}

function draw() {
    // Semi-transparent background for trail effect (optional, currently disabled for crisp lines)
    // ctx.fillStyle = 'rgba(15, 15, 19, 0.05)';
    // ctx.fillRect(0, 0, width, height);

    const dt = 0.01;
    
    // Draw multiple steps per frame based on speed
    for (let i = 0; i < speed; i++) {
        const dx = (sigma * (y - x)) * dt;
        const dy = (x * (rho - z) - y) * dt;
        const dz = (x * y - beta * z) * dt;

        x = x + dx;
        y = y + dy;
        z = z + dz;

        // Project 3D to 2D
        // Simple perspective projection or orthographic
        // Let's use a scale factor and center it
        const scale = 15;
        const screenX = width / 2 + x * scale;
        const screenY = height / 2 + (y * scale) - (z * scale) / 2 + 200; // Adjust for better view

        // Better projection:
        // x' = x
        // y' = y
        // But we want to see the "butterfly". 
        // Standard view is usually X-Z plane or similar.
        // Let's try X and Z for the main shape, with some Y influence for depth if we want 3D rotation later.
        // For now, simple 2D projection of X and Z usually looks good for Lorenz.
        // Or X and Y.
        // Let's stick to a standard view:
        const px = width / 2 + x * scale;
        const py = height / 2 - y * scale; // Invert Y for screen coords
        // Wait, Lorenz is usually X-Z or X-Y.
        // Let's try projecting X and Z.
        // const px = width / 2 + x * scale;
        // const py = height - (z * scale) - 50; 
        
        // Let's use a slight isometric-like projection to see 3D structure
        // x_proj = x - z * cos(angle)
        // y_proj = y - z * sin(angle)
        // But let's keep it simple and beautiful first.
        // X vs Z is the classic butterfly.
        // X vs Y is the spiral.
        
        // Let's do X vs Z for the classic look, but maybe rotate it a bit?
        // Let's just do X and Y for now, but Z affects color?
        // Actually, X and Z is the most recognizable "butterfly".
        // Let's try X and Z.
        const drawX = width / 2 + x * scale;
        const drawY = height - 50 - z * scale;

        points.push({x: drawX, y: drawY, h: hue});
        
        if (points.length > 1) {
            const lastPoint = points[points.length - 2];
            const currentPoint = points[points.length - 1];
            
            ctx.beginPath();
            ctx.moveTo(lastPoint.x, lastPoint.y);
            ctx.lineTo(currentPoint.x, currentPoint.y);
            ctx.strokeStyle = `hsl(${hue}, 100%, 50%)`;
            ctx.lineWidth = 1.5; // Slightly thicker for visibility
            ctx.stroke();
        }
        
        // Limit points array size to prevent memory issues if running for very long
        // But we are drawing immediately, so we don't strictly need to keep all points unless we want to redraw on resize.
        // For this simple version, we just draw to canvas.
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

resetButton.addEventListener('click', () => {
    reset();
});

window.addEventListener('resize', () => {
    // Optional: save canvas content or just reset
    // For a generative art app, resetting or just resizing canvas (clearing it) is common.
    // Let's just resize and keep drawing, but the old drawing will be lost/cropped.
    // Better to reset for clean look.
    resize();
    reset();
});

init();
