const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let width;
let height;
let particles = [];

const settings = {
  density: 0.00032,
  speed: 0.65,
  background: "#0f0f0f",
  color: "225, 235, 245",
  mouseRadius: 150,
  mouseStrength: 0.42,
  friction: 0.94,
  maxMouseSpeed: 24,
  maxVelocityX: 5.5,
  maxVelocityY: 5.5
};

const reducedMotionQuery = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

if (reducedMotionQuery.matches) {
  settings.speed = 0.32;
  settings.density *= 0.45;
}

const mouse = {
  x: -1000,
  y: -1000,
  lastX: null,
  lastY: null,
  dx: 0,
  dy: 0,
  inside: false
};

const random = (min, max) =>
  Math.random() * (max - min) + min;

const clamp = (value, min, max) =>
  Math.max(min, Math.min(max, value));

window.addEventListener("pointermove", (event) => {
  mouse.inside = true;
  mouse.x = event.clientX;
  mouse.y = event.clientY;

  if (mouse.lastX !== null) {
    const nextDx = mouse.x - mouse.lastX;
    const nextDy = mouse.y - mouse.lastY;

    mouse.dx = mouse.dx * 0.35 + nextDx * 0.65;
    mouse.dy = mouse.dy * 0.35 + nextDy * 0.65;
  }

  mouse.lastX = mouse.x;
  mouse.lastY = mouse.y;
}, { passive: true });

function resetPointer() {
  mouse.x = -1000;
  mouse.y = -1000;
  mouse.lastX = null;
  mouse.lastY = null;
  mouse.dx = 0;
  mouse.dy = 0;
  mouse.inside = false;
}

document.documentElement.addEventListener("pointerleave", resetPointer);
window.addEventListener("pointercancel", resetPointer);
window.addEventListener("blur", resetPointer);

window.addEventListener("pointerup", (event) => {
  if (event.pointerType === "touch") {
    resetPointer();
  }
});

function createBlurredFlake() {
  const sprite = document.createElement("canvas");
  sprite.width = 64;
  sprite.height = 64;

  const context = sprite.getContext("2d");
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);

  gradient.addColorStop(0, `rgba(${settings.color}, 1)`);
  gradient.addColorStop(0.25, `rgba(${settings.color}, 0.7)`);
  gradient.addColorStop(0.55, `rgba(${settings.color}, 0.3)`);
  gradient.addColorStop(1, `rgba(${settings.color}, 0)`);

  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);

  return sprite;
}

const blurredFlake = createBlurredFlake();

class Snowflake {
  constructor() {
    this.reset(true);
  }

  reset(initial = false) {
    this.x = random(0, width);
    this.y = initial ? random(0, height) : random(-30, -10);
    this.vx = 0;
    this.vy = 0;
    this.phase = random(0, Math.PI * 2);
    this.frequency = random(0.005, 0.018);
    this.drift = random(0.05, 0.2);

    const layer = Math.random();

    if (layer < 0.06) {
      this.blur = true;
      this.radius = random(6, 11);
      this.opacity = random(0.035, 0.085);
      this.velocity = random(0.7, 1.3);
      this.depth = 1.5;
    } else if (layer < 0.32) {
      this.blur = false;
      this.radius = random(0.75, 1.35);
      this.opacity = random(0.25, 0.52);
      this.velocity = random(0.35, 0.75);
      this.depth = 1;
    } else {
      this.blur = false;
      this.radius = random(0.25, 0.7);
      this.opacity = random(0.12, 0.4);
      this.velocity = random(0.15, 0.45);
      this.depth = 0.45;
    }
  }

  update(delta, time, moveX, moveY) {
    this.phase += this.frequency * delta;

    const drift = Math.sin(this.phase) * this.drift;
    const breeze = Math.sin(time * 0.00025) * 0.08;

    if (mouse.inside) {
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const distanceSquared = dx * dx + dy * dy;
      const radius = settings.mouseRadius;

      if (distanceSquared < radius * radius) {
        const distance = Math.sqrt(distanceSquared);
        const force = Math.pow(1 - distance / radius, 2);
        const directionX = distance > 0 ? dx / distance : 0;
        const directionY = distance > 0 ? dy / distance : 0;
        const cursorSpeed = clamp(
          Math.abs(moveX) + Math.abs(moveY),
          1.5,
          8
        );

        this.vx += (
          moveX * 0.72 +
          directionX * cursorSpeed * 0.28 -
          directionY * force * 0.18
        ) * force * settings.mouseStrength * this.depth;

        this.vy += (
          moveY * 0.72 +
          directionY * cursorSpeed * 0.28 +
          directionX * force * 0.18
        ) * force * settings.mouseStrength * this.depth;
      }
    }

    this.vx = clamp(
      this.vx,
      -settings.maxVelocityX,
      settings.maxVelocityX
    );
    this.vy = clamp(
      this.vy,
      -settings.maxVelocityY,
      settings.maxVelocityY
    );

    this.vx *= Math.pow(settings.friction, delta);
    this.vy *= Math.pow(settings.friction, delta);
    this.x += (drift + breeze + this.vx) * delta;
    this.y += (this.velocity * settings.speed + this.vy) * delta;

    if (this.y > height + 15) {
      this.reset();
    }

    if (this.y < -40) {
      this.y = -15;
      this.vy = 0;
    }

    if (this.x > width + 15) {
      this.x = -15;
    }

    if (this.x < -15) {
      this.x = width + 15;
    }
  }

  draw() {
    ctx.globalAlpha = this.opacity;

    if (this.blur) {
      const size = this.radius * 2;
      ctx.drawImage(
        blurredFlake,
        this.x - this.radius,
        this.y - this.radius,
        size,
        size
      );
      return;
    }

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

function resize() {
  width = window.innerWidth;
  height = window.innerHeight;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const count = Math.floor(width * height * settings.density);
  const safeCount = Math.max(30, Math.min(count, 1800));
  particles = Array.from(
    { length: safeCount },
    () => new Snowflake()
  );
}

let previousTime = performance.now();

function animate(time) {
  if (document.hidden) {
    previousTime = time;
    requestAnimationFrame(animate);
    return;
  }

  const delta = Math.min((time - previousTime) / 16.667, 3);
  previousTime = time;

  ctx.globalAlpha = 1;
  ctx.fillStyle = settings.background;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = `rgb(${settings.color})`;

  const moveX = clamp(
    mouse.dx,
    -settings.maxMouseSpeed,
    settings.maxMouseSpeed
  );
  const moveY = clamp(
    mouse.dy,
    -settings.maxMouseSpeed,
    settings.maxMouseSpeed
  );

  for (const particle of particles) {
    particle.update(delta, time, moveX, moveY);
    particle.draw();
  }

  mouse.dx = 0;
  mouse.dy = 0;
  requestAnimationFrame(animate);
}

let resizeTimer;

window.addEventListener("resize", () => {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(resize, 120);
});

reducedMotionQuery.addEventListener("change", (event) => {
  settings.speed = event.matches ? 0.32 : 0.65;
  settings.density = event.matches ? 0.00032 * 0.45 : 0.00032;
  resize();
});

resize();
requestAnimationFrame(animate);
