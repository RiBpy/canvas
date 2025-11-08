const pillow = document.getElementById("pillow");
const stage = document.getElementById("stage");
const product = document.getElementById("productImg");

let rotationY = 0;
let velocity = 0;
let isDown = false;
let lastX = 0;

const idleSpeed = 1;    // auto-rotate speed
const dragSens = 0.5;   // drag sensitivity
const damping = 0.96;   // momentum damping

function apply() {
  const tiltX = Math.sin(rotationY * Math.PI / 180) * 6;
  pillow.style.transform = `rotateX(${tiltX}deg) rotateY(${rotationY}deg)`;
}

function loop() {
  if (!isDown) velocity = idleSpeed;        // auto-rotate
  else velocity *= 0.995;                   // slight damping while dragging

  rotationY += velocity;
  rotationY = ((rotationY % 360) + 360) % 360;
  if (rotationY > 180) rotationY -= 360;

  apply();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);

stage.addEventListener("pointerdown", e => {
  isDown = true;
  lastX = e.clientX;
  stage.setPointerCapture(e.pointerId);
});

stage.addEventListener("pointermove", e => {
  if (!isDown) return;
  const dx = e.clientX - lastX;
  lastX = e.clientX;
  const deg = dx * dragSens;
  rotationY += deg;
  velocity = deg;
});

stage.addEventListener("pointerup", e => {
  isDown = false;
  stage.releasePointerCapture(e.pointerId);
});

stage.addEventListener("pointercancel", e => {
  isDown = false;
  stage.releasePointerCapture(e.pointerId);
});

// Prevent default image drag
product.addEventListener("dragstart", e => e.preventDefault());
