/* =====================================================================
   Our Love Story — Interactive Script
   - Password Gate: "22062023"
   - Live Counter since: 22 June 2023 – 12:00 PM
   - Ambient Stars Canvas & Subtle Floating Hearts
   - YouTube Music Player (Ya Asal - Hamza Namira: I6mcMPoOvo8)
   - Graceful Placeholders for Missing Images
   - Lightbox Gallery Modal with Keyboard & Swipe Navigation
   - Interactive Final Letter Envelope
   ===================================================================== */

const CORRECT_PASSWORD = "22062023";
const START_DATE = new Date("2023-06-22T12:00:00");
const YOUTUBE_VIDEO_ID = "I6mcMPoOvo8";

let ytPlayer = null;
let isPlayerReady = false;
let pendingPlayOnReady = false;
let isPlaying = false;
let lastVolume = 70;

/* ---------------------------------------------------------------------
   1. AMBIENT STARS & GLOWING HEARTS CANVAS
   --------------------------------------------------------------------- */
(function initStarCanvas() {
  const canvas = document.getElementById("bgCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let stars = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(110, Math.floor((width * height) / 14000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.4,
      alpha: Math.random() * 0.7 + 0.2,
      speed: Math.random() * 0.012 + 0.004,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() > 0.3 ? "#f0d78c" : "#f2b6c1"
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const s of stars) {
      s.phase += s.speed;
      const a = Math.max(0.12, Math.min(0.95, s.alpha + Math.sin(s.phase) * 0.28));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.color;
      ctx.globalAlpha = a;
      ctx.shadowBlur = 8;
      ctx.shadowColor = s.color;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
})();

/* Subtle Floating Hearts */
function spawnFloatingHeart() {
  const layer = document.getElementById("floatingHeartsLayer");
  if (!layer) return;

  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.25 ? "❤" : "✦";
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.fontSize = `${Math.random() * 14 + 10}px`;
  heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 90}px`);
  const duration = Math.random() * 6 + 9;
  heart.style.animationDuration = `${duration}s`;

  layer.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
}

setInterval(spawnFloatingHeart, 1600);

/* ---------------------------------------------------------------------
   2. YOUTUBE IFRAME API MUSIC PLAYER
   --------------------------------------------------------------------- */
window.onYouTubeIframeAPIReady = function () {
  if (!window.YT || !window.YT.Player) return;
  ytPlayer = new YT.Player("ytPlayer", {
    height: "1",
    width: "1",
    videoId: YOUTUBE_VIDEO_ID,
    playerVars: {
      autoplay: 0,
      controls: 0,
      loop: 1,
      playlist: YOUTUBE_VIDEO_ID,
      modestbranding: 1,
      rel: 0,
      playsinline: 1
    },
    events: {
      onReady: (event) => {
        isPlayerReady = true;
        event.target.setVolume(lastVolume);
        if (pendingPlayOnReady) {
          pendingPlayOnReady = false;
          playMusic();
        }
      },
      onStateChange: (event) => {
        if (event.data === YT.PlayerState.PLAYING) {
          isPlaying = true;
          updateMusicUI();
        } else if (
          event.data === YT.PlayerState.PAUSED ||
          event.data === YT.PlayerState.ENDED
        ) {
          isPlaying = false;
          updateMusicUI();
        }
      }
    }
  });
};

function playMusic() {
  const statusEl = document.getElementById("musicStatus");
  if (!isPlayerReady || !ytPlayer) {
    pendingPlayOnReady = true;
    if (statusEl) statusEl.textContent = "جاري التحميل...";
    return;
  }
  try {
    ytPlayer.playVideo();
    isPlaying = true;
    updateMusicUI();
  } catch (err) {
    if (statusEl) statusEl.textContent = "اضغط تشغيل 🎵";
  }
}

function pauseMusic() {
  if (!isPlayerReady || !ytPlayer) return;
  try {
    ytPlayer.pauseVideo();
    isPlaying = false;
    updateMusicUI();
  } catch (err) {
    /* ignore */
  }
}

function updateMusicUI() {
  const icon = document.getElementById("musicPlayIcon");
  const status = document.getElementById("musicStatus");
  const wave = document.getElementById("musicWave");

  if (icon) icon.textContent = isPlaying ? "⏸" : "▶";
  if (status) status.textContent = isPlaying ? "قيد التشغيل الآن 🎵" : "متوقفة مؤقتًا";
  if (wave) wave.classList.toggle("playing", isPlaying);
}

/* ---------------------------------------------------------------------
   3. PASSWORD SCREEN UNLOCK FLOW
   --------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  const passwordForm = document.getElementById("passwordForm");
  const passwordInput = document.getElementById("passwordInput");
  const passwordError = document.getElementById("passwordError");
  const togglePwdBtn = document.getElementById("togglePasswordVisibility");
  const passwordScreen = document.getElementById("passwordScreen");
  const mainContent = document.getElementById("mainContent");
  const musicPlayer = document.getElementById("musicPlayer");

  if (togglePwdBtn && passwordInput) {
    togglePwdBtn.addEventListener("click", () => {
      const isPwd = passwordInput.type === "password";
      passwordInput.type = isPwd ? "text" : "password";
    });
  }

  if (passwordForm) {
    passwordForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const entered = (passwordInput.value || "").trim();

      if (entered === CORRECT_PASSWORD) {
        passwordError.textContent = "";
        passwordScreen.classList.add("fade-out");
        document.body.classList.remove("locked");

        mainContent.classList.remove("hidden-site");
        mainContent.setAttribute("aria-hidden", "false");
        setTimeout(() => {
          mainContent.classList.add("visible-site");
        }, 120);

        // Reveal fixed music player & start music on user gesture
        if (musicPlayer) musicPlayer.classList.remove("hidden-player");
        playMusic();

        // Trigger initial scroll reveals
        setTimeout(checkReveals, 350);
      } else {
        passwordError.textContent = "كلمة المرور غير صحيحة… حاولي تاني يا أجمل صدفة ❤️";
        const card = passwordScreen.querySelector(".password-card");
        if (card) {
          card.classList.remove("shake");
          void card.offsetWidth;
          card.classList.add("shake");
        }
      }
    });
  }

  /* Music player controls */
  const musicToggleBtn = document.getElementById("musicToggleBtn");
  const volumeSlider = document.getElementById("volumeSlider");
  const volIcon = document.getElementById("volIcon");

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener("click", () => {
      if (isPlaying) pauseMusic();
      else playMusic();
    });
  }

  if (volumeSlider) {
    volumeSlider.addEventListener("input", (e) => {
      const val = Number(e.target.value);
      lastVolume = val;
      if (isPlayerReady && ytPlayer && typeof ytPlayer.setVolume === "function") {
        ytPlayer.setVolume(val);
        if (val > 0 && ytPlayer.isMuted && ytPlayer.isMuted()) {
          ytPlayer.unMute();
        }
      }
      if (volIcon) volIcon.textContent = val === 0 ? "🔇" : val < 40 ? "🔉" : "🔊";
    });
  }

  if (volIcon) {
    volIcon.addEventListener("click", () => {
      if (!isPlayerReady || !ytPlayer) return;
      if (ytPlayer.isMuted()) {
        ytPlayer.unMute();
        if (volumeSlider) volumeSlider.value = lastVolume || 70;
        volIcon.textContent = "🔊";
      } else {
        ytPlayer.mute();
        if (volumeSlider) volumeSlider.value = 0;
        volIcon.textContent = "🔇";
      }
    });
  }

  /* -------------------------------------------------------------------
     4. LIVE COUNTER SINCE 22 JUNE 2023 – 12:00 PM
     ------------------------------------------------------------------- */
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  function updateCounter() {
    const now = new Date();
    const diffMs = Math.max(0, now - START_DATE);

    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (daysEl) daysEl.textContent = days.toLocaleString("en-US");
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, "0");
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, "0");
  }

  updateCounter();
  setInterval(updateCounter, 1000);

  /* -------------------------------------------------------------------
     5. GRACEFUL PLACEHOLDERS FOR MISSING IMAGES
     ------------------------------------------------------------------- */
  const frames = Array.from(document.querySelectorAll(".photo-frame"));
  frames.forEach((frame) => {
    const img = frame.querySelector("img");
    if (!img) return;

    function attachPlaceholder() {
      if (frame.querySelector(".img-placeholder")) return;
      img.style.display = "none";
      const ph = document.createElement("div");
      ph.className = "img-placeholder";
      const srcPath = img.getAttribute("src") || "";
      ph.innerHTML = `
        <div class="ph-icon">📸</div>
        <div class="ph-title">أضف صورتك هنا</div>
        <div class="ph-path">${srcPath}</div>
      `;
      frame.appendChild(ph);
      frame.dataset.missing = "true";
    }

    img.addEventListener("error", attachPlaceholder);
    if (img.complete && img.naturalWidth === 0) {
      attachPlaceholder();
    }
  });

  /* -------------------------------------------------------------------
     6. LIGHTBOX GALLERY MODAL
     ------------------------------------------------------------------- */
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxPlaceholder = document.getElementById("lightboxPlaceholder");
  const lightboxPlaceholderText = document.getElementById("lightboxPlaceholderText");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = (index + frames.length) % frames.length;
    const frame = frames[currentIndex];
    const src = frame.getAttribute("data-lightbox-src");
    const caption = frame.getAttribute("data-lightbox-caption") || "";

    lightboxCaption.textContent = caption;

    if (frame.dataset.missing === "true") {
      lightboxImg.style.display = "none";
      lightboxPlaceholder.style.display = "flex";
      lightboxPlaceholderText.textContent = `ضع الصورة في المسار: ${src}`;
    } else {
      lightboxPlaceholder.style.display = "none";
      lightboxImg.style.display = "block";
      lightboxImg.src = src;
    }

    lightboxModal.classList.add("active");
    lightboxModal.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightboxModal.classList.remove("active");
    lightboxModal.setAttribute("aria-hidden", "true");
  }

  frames.forEach((frame, idx) => {
    frame.addEventListener("click", () => openLightbox(idx));
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => openLightbox(currentIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => openLightbox(currentIndex + 1));

  if (lightboxModal) {
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!lightboxModal || !lightboxModal.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") openLightbox(currentIndex - 1);
    if (e.key === "ArrowLeft") openLightbox(currentIndex + 1);
  });

  /* -------------------------------------------------------------------
     7. INTERACTIVE FINAL LETTER ENVELOPE
     ------------------------------------------------------------------- */
  const envelopeWrapper = document.getElementById("envelopeWrapper");
  const toggleLetterBtn = document.getElementById("toggleLetterBtn");
  const envelopeHint = document.getElementById("envelopeHint");

  function toggleEnvelope() {
    const isOpen = envelopeWrapper.classList.toggle("open");
    if (toggleLetterBtn) {
      toggleLetterBtn.textContent = isOpen ? "إغلاق الرسالة 💌" : "افتحي الرسالة 💌";
    }
    if (envelopeHint) {
      envelopeHint.textContent = isOpen
        ? "رسالة من قلبي لقلبك ❤️"
        : "اضغطي على الظرف عشان تفتحي الرسالة ❤️";
    }
  }

  if (envelopeWrapper) {
    envelopeWrapper.addEventListener("click", toggleEnvelope);
    envelopeWrapper.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleEnvelope();
      }
    });
  }

  if (toggleLetterBtn) {
    toggleLetterBtn.addEventListener("click", toggleEnvelope);
  }

  /* -------------------------------------------------------------------
     8. SCROLL REVEAL & LIGHT PARALLAX
     ------------------------------------------------------------------- */
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  const heroBgAccent = document.querySelector(".hero-bg-accent");

  function checkReveals() {
    const triggerBottom = window.innerHeight * 0.88;
    for (const el of reveals) {
      const rect = el.getBoundingClientRect();
      if (rect.top < triggerBottom) {
        el.classList.add("visible");
      }
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      checkReveals();
      if (heroBgAccent && window.scrollY < window.innerHeight * 1.2) {
        heroBgAccent.style.setProperty("--parallax-y", `${window.scrollY * 0.2}px`);
      }
    },
    { passive: true }
  );

  checkReveals();
});
