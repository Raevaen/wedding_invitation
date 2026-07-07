const wrapper = document.querySelector(".envelope-wrapper");
const letter = document.querySelector(".letter");
const content = document.querySelector(".content");
document.addEventListener("click", (e) => {
    // First condition: check if the user clicked on one of the envelope parts
    if (
        e.target.matches(".envelope") ||
        e.target.matches(".right-flap") ||
        e.target.matches(".left-flap") ||
        e.target.matches(".sticker")
    ) {
        // This triggers CSS animations for the flap and sticker
        wrapper.classList.toggle("open");
        wrapper.classList.add("deactivate-wrapper");

        if (!letter.classList.contains("open")) {
            // Wait 1 second sync with opening animation
            setTimeout(() => {
                letter.classList.add("show-letter");
                // After 0.5 seconds for animation play, switch from "show-letter" to "open"
                setTimeout(() => {
                    content.classList.add("show-content");
                    letter.classList.remove("show-letter");
                    letter.classList.add("open");
                }, 500); 
            }, 1000);
        }
    }
    // Second condition: click inside the envelope wrapper, but not on the specific clickable parts above
    else if (e.target.matches(".envelope-wrapper *")) {
        // Remove the "open" class from the wrapper to close the envelope
        wrapper.classList.remove("open");

        // Remove the class that deactivates the envelope (if present)
        wrapper.classList.remove("deactivate-wrapper");

        // If the letter is currently marked as open
        if (letter.classList.contains("open")) {
            // Add a class for closing animation
            // NOTE: The CSS uses ".closing-letter", but here it is "closing-envelope"
            letter.classList.add("show-letter");

            // After 0.5 seconds, remove closing classes and reset state
            setTimeout(() => {
                // Remove the closing animation class (different name in CSS: "closing-letter")
                letter.classList.remove("show-letter");
                content.classList.remove("show-content");

                // Remove the "open" state from the letter
                letter.classList.remove("open");
            }, 500); // Wait for the closing animation to complete
        }
    }
});

// ── BEE CURSOR ──
const bee = document.getElementById('beeCursor');
const beePointer = document.getElementById('beePointer');
let bx = window.innerWidth/2, by = window.innerHeight/2;

document.addEventListener('mousemove', e => {
  bx = e.clientX; by = e.clientY;
  bee.style.left = bx + 'px';
  bee.style.top = by + 'px';
  beePointer.style.left = bx + 'px';
  beePointer.style.top = by + 'px';
});
let lastX = bx;
document.addEventListener('mousemove', e => {
  const dir = e.clientX - lastX;
  const transform = `translate(-50%,-50%) scaleX(${dir < -0.5 ? -1 : 1})`;
  bee.style.transform = transform;
  beePointer.style.transform = transform;
  lastX = e.clientX;
});
// Toggle between bee and beePointer on link/image hover
document.addEventListener('mouseover', (e) => {
  if (e.target.tagName === 'A' || (e.target.tagName === 'IMG' && e.target.closest('.content div'))) {
    bee.style.opacity = '0';
    beePointer.style.opacity = '1';
  }
}, true);
document.addEventListener('mouseout', (e) => {
  if (e.target.tagName === 'A' || (e.target.tagName === 'IMG' && e.target.closest('.content div'))) {
    bee.style.opacity = '1';
    beePointer.style.opacity = '0';
  }
}, true);


// ── COUNTDOWN ──
const wedding = new Date('2027-06-14T10:15:00');
function tick() {
  const now = new Date();
  const diff = Math.max(0, wedding - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById('cd-d').textContent = d;
  document.getElementById('cd-h').textContent = String(h).padStart(2,'0');
  document.getElementById('cd-m').textContent = String(m).padStart(2,'0');
  document.getElementById('cd-s').textContent = String(s).padStart(2,'0');
}
tick(); setInterval(tick, 1000);

// ── FLOATING PETALS (sugar paper palette) ──
const canvas = document.getElementById('petals');
const ctx = canvas.getContext('2d');

const COLORS = [
  '#99d2f0', '#7cb6db', '#3e9fe0',  // dusty blues
  '#a8c0aa', '#8fa68a',               // sage / taupe
  '#c4b870', '#d4c888',               // dusty gold
  '#6a8fa8', '#9bbfd6','#7b9eb6'    // envelope blues
];
function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', resize);

let petals = [];
function mkPetal() {
  return {
    x: Math.random() * canvas.width,
    y: -20,
    size: Math.random() * 6 + 3,
    vy: Math.random() * 0.7 + 0.3,
    vx: (Math.random() - 0.5) * 0.4,
    rot: Math.random() * Math.PI * 2,
    rotV: (Math.random() - 0.5) * 0.028,
    sway: Math.random() * 0.5 + 0.2,
    swayOff: Math.random() * Math.PI * 2,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    alpha: Math.random() * 0.45 + 0.2,
    scaleY: Math.random() * 0.45 + 0.4
  };
}

for (let i = 0; i < 45; i++) {
  const p = mkPetal();
  p.y = Math.random() * canvas.height;
  petals.push(p);
}

let frame = 0;
function animatePetals() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  frame++;
  petals.forEach((p, i) => {
    p.y += p.vy;
    p.x += p.vx + Math.sin(frame * 0.007 * p.sway + p.swayOff) * 0.5;
    p.rot += p.rotV;
    if (p.y > canvas.height + 30) petals[i] = mkPetal();
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.save();
    ctx.scale(1, p.scaleY);
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.4, p.size * 0.9, p.size * 0.4, 0, p.size);
    ctx.bezierCurveTo(-p.size * 0.9, p.size * 0.4, -p.size * 0.9, -p.size * 0.4, 0, -p.size);
    ctx.fill();
    ctx.restore();
    ctx.restore();
  });
  if (Math.random() < 0.035 && petals.length < 65) petals.push(mkPetal());
  requestAnimationFrame(animatePetals);
}
animatePetals();


//copy IBAN
function copyText() {
            navigator.clipboard.writeText
                ("IT36F0306234210000002584940");
                console.log("IBAN copied to clipboard");
        }