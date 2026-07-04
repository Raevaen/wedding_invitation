// Select the main envelope wrapper element from the DOM
const wrapper = document.querySelector(".envelope-wrapper");

// Select the letter element (the paper inside the envelope)
const letter = document.querySelector(".letter");

// Listen for any click event on the entire document
document.addEventListener("click", (e) => {
    // First condition: check if the user clicked on one of the envelope parts
    if (
        e.target.matches(".envelope") ||     // Clicked on an element with class "envelope" (currently not in HTML)
        e.target.matches(".right-flap") ||   // Clicked on the right flap of the envelope
        e.target.matches(".left-flap") ||    // Clicked on the left flap of the envelope
        e.target.matches(".sticker")         // Clicked on the sticker in the middle
    ) {
        // Toggle the "open" class on the envelope wrapper
        // This triggers CSS animations for the flap and sticker
        wrapper.classList.toggle("open");

        // Add a class to deactivate some interactions (class name used here is "deactivate-envelope")
        // NOTE: In CSS, there is a class named "deactivate-wrapper", so this may be a mismatch.
        wrapper.classList.add("deactivate-wrapper");

        // If the letter is not already in the "open" state
        if (!letter.classList.contains("open")) {
            // Wait 1 second before starting to move the letter
            setTimeout(() => {
                // Add "show-letter" class to animate the letter coming out
                letter.classList.add("show-letter");

                // After 0.5 seconds, switch from "show-letter" to "open"
                setTimeout(() => {
                    // Remove the temporary class used for the initial animation
                    letter.classList.remove("show-letter");
                    // Mark the letter as "open" (used in CSS for z-index and/or future logic)
                    letter.classList.add("open");
                }, 500); // 500ms delay to let the animation play
            }, 1000); // 1000ms delay to sync with flap opening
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
                // Remove the "open" state from the letter
                letter.classList.remove("open");
            }, 500); // Wait for the closing animation to complete
        }
    }
});

// ── BEE CURSOR ──
const bee = document.getElementById('beeCursor');
let bx = window.innerWidth/2, by = window.innerHeight/2;
document.addEventListener('mousemove', e => {
  bx = e.clientX; by = e.clientY;
  bee.style.left = bx + 'px';
  bee.style.top  = by + 'px';
});
// Mirror bee when moving left
let lastX = bx;
document.addEventListener('mousemove', e => {
  const dir = e.clientX - lastX;
  bee.style.transform = `translate(-50%,-50%) scaleX(${dir < -0.5 ? -1 : 1})`;
  lastX = e.clientX;
});

// ── COUNTDOWN ──
const wedding = new Date('2027-06-14T10:00:00');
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

// // ── RSVP MODAL ──
// function openRSVP() { document.getElementById('modalOverlay').classList.add('show'); }
// function closeRSVP() { document.getElementById('modalOverlay').classList.remove('show'); }
// function closeModal(e) { if (e.target === document.getElementById('modalOverlay')) closeRSVP(); }
// let attending = 'yes';
// function selectAttend(v) {
//   attending = v;
//   document.getElementById('pill-yes').classList.toggle('selected', v === 'yes');
//   document.getElementById('pill-no').classList.toggle('selected',  v === 'no');
// }
// function submitRSVP() {
//   const name  = document.getElementById('fname').value.trim();
//   const email = document.getElementById('femail').value.trim();
//   if (!name || !email) { alert('Please fill in your name and email 🌸'); return; }
//   document.getElementById('rsvpInner').style.display = 'none';
//   const s = document.getElementById('successInner');
//   s.classList.add('show');
//   const firstName = name.split(' ')[0];
//   document.getElementById('successDesc').textContent = attending === 'yes'
//     ? `We can't wait to celebrate with you, ${firstName}! 🌿`
//     : `We will miss you dearly, ${firstName}. Thank you for letting us know.`;
// }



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
