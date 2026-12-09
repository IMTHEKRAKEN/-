let particles = [];
const CONFIG = { count: 80, maxDist: 150, mouseRadius: 160 };

function setup() {
  createCanvas(windowWidth, windowHeight);
  for (let i = 0; i < CONFIG.count; i++) {
    particles.push({
      x: random(width), y: random(height),
      vx: random(-0.5, 0.5), vy: random(-0.5, 0.5),
      r: random(1.5, 3),
      c: color(random(['#6ee7ff', '#a78bfa', '#f472b6', '#34d399']))
    });
  }
}

function draw() {
  background(10, 10, 18, 90); // шлейф

  for (let p of particles) {
    // Движение
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > width) p.vx *= -1;
    if (p.y < 0 || p.y > height) p.vy *= -1;

    // Реакция на мышь
    let d = dist(p.x, p.y, mouseX, mouseY);
    if (d < CONFIG.mouseRadius && d > 0) {
      let force = (1 - d / CONFIG.mouseRadius) * 2;
      p.x += ((p.x - mouseX) / d) * force;
      p.y += ((p.y - mouseY) / d) * force;
    }

    noStroke(); fill(p.c); circle(p.x, p.y, p.r * 2);
  }

  // Линии между частицами
  strokeWeight(0.7);
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      let a = particles[i], b = particles[j];
      let d = dist(a.x, a.y, b.x, b.y);
      if (d < CONFIG.maxDist) {
        stroke(167, 139, 250, (1 - d / CONFIG.maxDist) * 60);
        line(a.x, a.y, b.x, b.y);
      }
    }
  }
}

function windowResized() { resizeCanvas(windowWidth, windowHeight); }