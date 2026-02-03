// Trailer play function
function playTrailer() {
    const trailer = document.getElementById('trailer');
    trailer.style.display = 'block';
}

// Simple shooting demo
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
let player = { x: 400, y: 300, size: 20 };
let bullets = [];
let enemies = [{ x: 100, y: 100, size: 15 }, { x: 700, y: 500, size: 15 }]; // Simple enemies

canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    player.x = e.clientX - rect.left;
    player.y = e.clientY - rect.top;
});

canvas.addEventListener('click', () => {
    bullets.push({ x: player.x, y: player.y, dx: 0, dy: -5 }); // Shoot up
});

function update() {
    // Move bullets
    bullets.forEach((bullet, index) => {
        bullet.y += bullet.dy;
        if (bullet.y < 0) bullets.splice(index, 1);
    });

    // Simple collision (remove enemies if hit)
    bullets.forEach((bullet, bIndex) => {
        enemies.forEach((enemy, eIndex) => {
            if (Math.abs(bullet.x - enemy.x) < 20 && Math.abs(bullet.y - enemy.y) < 20) {
                enemies.splice(eIndex, 1);
                bullets.splice(bIndex, 1);
            }
        });
    });
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Draw player
    ctx.fillStyle = '#00ff00';
    ctx.fillRect(player.x - player.size/2, player.y - player.size/2, player.size, player.size);
    // Draw bullets
    ctx.fillStyle = '#ff0000';
    bullets.forEach(bullet => ctx.fillRect(bullet.x - 2, bullet.y - 2, 4, 4));
    // Draw enemies
    ctx.fillStyle = '#ffff00';
    enemies.forEach(enemy => ctx.fillRect(enemy.x - enemy.size/2, enemy.y - enemy.size/2, enemy.size, enemy.size));
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();