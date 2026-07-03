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