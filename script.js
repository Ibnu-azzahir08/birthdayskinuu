
let current = 1;

const music = document.getElementById('backgroundMusic');
const musicButton = document.getElementById('musicToggle');
const openButton = document.getElementById('openBtn');

// OPEN ENVELOPE + START MUSIC
function openEnvelope() {
  const envelope = document.getElementById('envelope');
  const hint = document.getElementById('hint');
  if (envelope.classList.contains('open')) return;

  envelope.classList.add('open');

  hint.innerText = 'SOME WORDS ARE WAITING INSIDE...';

  // Play music with fade-in
  music.volume = 0;

  music.play().then(() => {
    musicButton.innerText = '♫ Music: ON';

    let volume = 0;

    const fade = setInterval(() => {
      volume += 0.05;
      music.volume = Math.min(volume, 0.45);

      if (volume >= 0.45) {
        clearInterval(fade);
      }
    }, 200);

  }).catch(() => {
    musicButton.innerText = '♫ Play Music';
  });

  setTimeout(() => {
    openButton.disabled = false;
    openButton.style.opacity = '1';
  }, 1000);
}

// CONNECT ENVELOPE BUTTON
document.getElementById('envelope')
  .addEventListener('click', openEnvelope);

// OPEN FIRST LETTER
openButton.addEventListener('click', () => {
  if (!openButton.disabled) {
    next(2);
  }
});

// MUSIC ON/OFF
musicButton.addEventListener('click', async () => {

  if (music.paused) {
    try {
      await music.play();
      musicButton.innerText = '♫ Music: ON';
    } catch (error) {
      musicButton.innerText = '♫ Play Music';
    }

  } else {
    music.pause();
    musicButton.innerText = '♫ Music: OFF';
  }

});

// PAGE NAVIGATION
function next(number) {

  // Stop video when leaving its page
  if (current === 5) {
    document.querySelectorAll('video').forEach(video => {
      video.pause();
    });
  }

  document.getElementById('p' + current)
    .classList.remove('active');

  current = number;

  document.getElementById('p' + current)
    .classList.add('active');

  // Update progress bar
  const progress = ((current - 1) / 6) * 100;

  document.getElementById('progress')
    .style.width = progress + '%';

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

}

// PHOTO LIGHTBOX
const lightbox = document.getElementById("photoLightbox");
const lightboxImage = document.getElementById("lightboxImage");

// Semua foto di website
document.addEventListener("click", function (e) {
  const img = e.target.closest("img");

  if (!img || !lightbox || !lightboxImage) return;

  // Jangan zoom gambar dekorasi atau gambar di dalam lightbox
  if (img.closest("#photoLightbox")) return;

  lightboxImage.src = img.currentSrc || img.src;
  lightbox.classList.add("show");
});

function closePhoto() {
  lightbox.classList.remove("show");
  lightboxImage.src = "";
}

lightbox.addEventListener("click", function (e) {
  if (
    e.target === lightbox ||
    e.target.classList.contains("lightbox-close")
  ) {
    closePhoto();
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closePhoto();
});

// FIREWORKS EFFECT
const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");

let particles = [];
let fireworksRunning = false;

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createFirework(x, y) {
  const colors = ["#f5c6aa", "#f8df9b", "#ffffff", "#e9a9b5"];

  for (let i = 0; i < 65; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 4 + 1;

    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 80,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function animateFireworks() {
  if (!fireworksRunning && particles.length === 0) {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    return;
  }

  ctx.clearRect(0, 0, innerWidth, innerHeight);

  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.035;
    p.life--;

    ctx.globalAlpha = Math.max(0, p.life / 80);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();

    if (p.life <= 0) particles.splice(i, 1);
  });

  ctx.globalAlpha = 1;
  requestAnimationFrame(animateFireworks);
}

function launchFireworks(duration = 4000) {
  if (fireworksRunning) return;

  fireworksRunning = true;
  animateFireworks();

  const interval = setInterval(() => {
    createFirework(
      Math.random() * innerWidth,
      Math.random() * innerHeight * 0.55
    );
  }, 450);

  setTimeout(() => {
    clearInterval(interval);
    fireworksRunning = false;
  }, duration);
}