console.log("JS is working");

const form = document.getElementById('newsletterForm');
const successMessage = document.getElementById('successMessage');
const emailInput = document.getElementById('email');
const darkToggle = document.getElementById('darkToggle');
const html = document.documentElement;
const successSound = document.getElementById('successSound');

// Dark Mode Toggle
// Ensure the button text updates correctly based on the mode
function toggleTheme() {
  html.classList.toggle('dark');

  if (html.classList.contains('dark')) {
    darkToggle.textContent = "☀️ Light";
    darkToggle.setAttribute('aria-label', 'Switch to light mode');
  } else {
    darkToggle.textContent = "🌙 Dark";
    darkToggle.setAttribute('aria-label', 'Switch to dark mode');
  }
}
darkToggle.addEventListener('click', toggleTheme);

// Confetti Generator
function launchConfetti() {
  for (let i = 0; i < 40; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti-piece');

    confetti.style.left = Math.random() * 100 + 'vw';

    const colors = ['#f472b6','#c084fc','#60a5fa','#34d399','#facc15'];
    confetti.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];

    confetti.style.animationDuration =
      (Math.random() * 2 + 1) + 's';

    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 3000);
  }
}

// Submit Event
form.addEventListener('submit', function(e) {
  e.preventDefault();

  if (emailInput.value.trim() !== "") {
    successMessage.classList.remove('hidden');
    successMessage.classList.add('animate-bounce');

    launchConfetti();

    successSound.currentTime = 0;
    successSound.play();

    form.reset();
  }
});