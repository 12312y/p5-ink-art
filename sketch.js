let particles = [];
const maxParticles = 1800;
const bgColor = [243, 239, 227];

function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(1);
  noStroke();
  background(...bgColor);
}

function draw() {
  // 轻微的透明覆盖，模拟宣纸吸收和墨迹沉淀
  fill(bgColor[0], bgColor[1], bgColor[2], 8);
  rect(0, 0, width, height);

  if (mouseIsPressed && mouseButton === LEFT) {
    inkBrush(mouseX, mouseY, pmouseX, pmouseY);
  }

  updateAndRenderParticles();
  drawPaperGrain();
}

function inkBrush(x, y, px, py) {
  const speed = dist(x, y, px, py);
  const spread = map(speed, 0, 45, 8, 30, true);
  const droplets = int(map(speed, 0, 45, 2, 10, true));

  // 主笔触：多层半透明圆形叠加，形成墨色深浅变化
  for (let i = 0; i < droplets; i++) {
    const angle = random(TWO_PI);
    const r = random(spread);
    const dx = cos(angle) * r;
    const dy = sin(angle) * r;

    const dark = random(12, 40);
    const alpha = random(18, 58);
    const size = random(4, 20) + speed * 0.2;

    fill(dark, dark, dark + random(0, 8), alpha);
    ellipse(x + dx, y + dy, size, size * random(0.7, 1.2));
  }

  // 飞白和边缘扩散颗粒
  for (let i = 0; i < 6; i++) {
    particles.push({
      x: x + random(-8, 8),
      y: y + random(-8, 8),
      vx: random(-1.4, 1.4) + (x - px) * 0.03,
      vy: random(-1.4, 1.4) + (y - py) * 0.03,
      life: random(35, 100),
      size: random(2, 10),
      alpha: random(10, 42),
      shade: random(10, 50)
    });
  }

  if (particles.length > maxParticles) {
    particles.splice(0, particles.length - maxParticles);
  }
}

function updateAndRenderParticles() {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.97;
    p.vy *= 0.97;
    p.life -= 1;
    p.size *= 0.992;
    p.alpha *= 0.985;

    if (p.life <= 0 || p.size < 0.5 || p.alpha < 1) {
      particles.splice(i, 1);
      continue;
    }

    fill(p.shade, p.shade, p.shade + 5, p.alpha);
    ellipse(p.x, p.y, p.size, p.size * random(0.8, 1.25));
  }
}

function drawPaperGrain() {
  // 很淡的纸张纹理：少量噪点增强水墨质感
  for (let i = 0; i < 120; i++) {
    const gx = random(width);
    const gy = random(height);
    const g = random(225, 255);
    fill(g, g - random(0, 8), g - random(0, 12), 6);
    rect(gx, gy, 1, 1);
  }
}

function keyPressed() {
  if (key === "c" || key === "C") {
    background(...bgColor);
    particles = [];
  }

  if (key === "s" || key === "S") {
    saveCanvas("ink-art", "png");
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(...bgColor);
}
