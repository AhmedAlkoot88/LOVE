(function () {
  "use strict";

  const CORRECT_PASSWORD = "22062023";
  const START_DATE = new Date("2023-06-22T12:00:00");

  const body = document.body;
  const passwordScreen = document.getElementById("passwordScreen");
  const passwordForm = document.getElementById("passwordForm");
  const passwordInput = document.getElementById("passwordInput");
  const togglePasswordVisibility = document.getElementById("togglePasswordVisibility");
  const passwordError = document.getElementById("passwordError");
  const mainContent = document.getElementById("mainContent");
  const musicPlayer = document.getElementById("musicPlayer");

  const bgAudio = document.getElementById("bgAudio");
  const musicToggleBtn = document.getElementById("musicToggleBtn");
  const musicPlayIcon = document.getElementById("musicPlayIcon");
  const musicStatus = document.getElementById("musicStatus");
  const musicWave = document.getElementById("musicWave");
  const volumeSlider = document.getElementById("volumeSlider");
  const volIcon = document.getElementById("volIcon");

  const envelopeWrapper = document.getElementById("envelopeWrapper");
  const toggleLetterBtn = document.getElementById("toggleLetterBtn");
  const envelopeHint = document.getElementById("envelopeHint");

  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxPlaceholder = document.getElementById("lightboxPlaceholder");
  const lightboxPlaceholderText = document.getElementById("lightboxPlaceholderText");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let galleryItems = [];
  let currentLightboxIndex = 0;
  let autoplayUnlockedOnce = false;

  togglePasswordVisibility?.addEventListener("click", () => {
    if (!passwordInput) return;
    passwordInput.type = passwordInput.type === "password" ? "text" : "password";
  });

  async function tryAutoPlay() {
    if (!bgAudio) return false;
    try {
      if (bgAudio.readyState === 0) bgAudio.load();
      await bgAudio.play();
      autoplayUnlockedOnce = true;
      return true;
    } catch (_) {
      if (musicStatus && bgAudio.paused) {
        musicStatus.textContent = "اضغطي تشغيل للصوت";
      }
      return false;
    }
  }

  function unlockSite() {
    body.classList.remove("locked");
    if (passwordScreen) {
      passwordScreen.style.opacity = "0";
      passwordScreen.style.pointerEvents = "none";
      setTimeout(() => {
        passwordScreen.style.display = "none";
      }, 400);
    }
    if (mainContent) {
      mainContent.classList.remove("hidden-site");
      mainContent.setAttribute("aria-hidden", "false");
    }
    if (musicPlayer) {
      musicPlayer.classList.remove("hidden-player");
    }
    if (bgAudio) {
<<<<<<< HEAD
      bgAudio.preload = "auto";
=======
      bgAudio.preload = "metadata";
>>>>>>> 8cae7bfea65e96f30ff5e9f60ffacd2e7def2b3f
      try {
        bgAudio.load();
      } catch (_) {}
      setTimeout(() => {
        tryAutoPlay();
      }, 150);
    }
    initReveals();
    initLightbox();
    updateCounter();
  }

  passwordForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = (passwordInput?.value || "").trim();
    if (val === CORRECT_PASSWORD) {
      if (passwordError) passwordError.textContent = "";
      unlockSite();
    } else if (passwordError) {
      passwordError.textContent = "كلمة المرور غير صحيحة… جرب تاريخ البداية";
    }
  });

  function updateCounter() {
    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    const diff = Math.max(0, new Date() - START_DATE);
    daysEl.textContent = Math.floor(diff / 86400000).toLocaleString("en-US");
    hoursEl.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
    minutesEl.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
    secondsEl.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
  }
  setInterval(updateCounter, 1000);
  updateCounter();

  function syncMusicUI(isPlaying) {
    if (musicPlayIcon) musicPlayIcon.textContent = isPlaying ? "❚❚" : "▶";
    if (musicStatus) musicStatus.textContent = isPlaying ? "شغالة دلوقتي" : "جاهزة للتشغيل";
    if (musicWave) musicWave.classList.toggle("playing", isPlaying);
  }

  if (bgAudio && volumeSlider) {
    bgAudio.volume = Number(volumeSlider.value) / 100;
  }

  bgAudio?.addEventListener("playing", () => syncMusicUI(true));
  bgAudio?.addEventListener("pause", () => syncMusicUI(false));
  bgAudio?.addEventListener("ended", () => syncMusicUI(false));
  bgAudio?.addEventListener("error", () => {
    if (musicPlayIcon) musicPlayIcon.textContent = "▶";
    if (musicStatus) musicStatus.textContent = "تعذر تحميل الملف";
    if (musicWave) musicWave.classList.remove("playing");
  });

  function armFirstInteractionAutoplay() {
    const handler = async () => {
      if (autoplayUnlockedOnce || !bgAudio || !bgAudio.paused) return;
      const ok = await tryAutoPlay();
      if (ok) {
        document.removeEventListener("pointerdown", handler);
        document.removeEventListener("touchstart", handler);
        document.removeEventListener("keydown", handler);
      }
    };
    document.addEventListener("pointerdown", handler, { passive: true });
    document.addEventListener("touchstart", handler, { passive: true });
    document.addEventListener("keydown", handler);
  }
  armFirstInteractionAutoplay();

  musicToggleBtn?.addEventListener("click", async () => {
    if (!bgAudio) return;
    if (bgAudio.paused) {
      if (musicStatus) musicStatus.textContent = "جاري التشغيل...";
      try {
        if (bgAudio.readyState === 0) bgAudio.load();
        await bgAudio.play();
        autoplayUnlockedOnce = true;
      } catch (_) {
        if (musicPlayIcon) musicPlayIcon.textContent = "▶";
        if (musicStatus) musicStatus.textContent = "اضغط تاني للتشغيل";
      }
    } else {
      bgAudio.pause();
    }
  });

  volumeSlider?.addEventListener("input", () => {
    if (!bgAudio) return;
    const val = Number(volumeSlider.value);
    bgAudio.volume = val / 100;
    bgAudio.muted = val === 0;
    if (volIcon) volIcon.textContent = val === 0 ? "🔇" : "🔊";
  });

  volIcon?.addEventListener("click", () => {
    if (!bgAudio) return;
    bgAudio.muted = !bgAudio.muted;
    if (volIcon) volIcon.textContent = bgAudio.muted ? "🔇" : "🔊";
  });

  function toggleEnvelope() {
    if (!envelopeWrapper) return;
    const isOpen = envelopeWrapper.classList.toggle("open");
    if (toggleLetterBtn) {
      toggleLetterBtn.textContent = isOpen ? "إغلاق الرسالة 💌" : "افتحي الرسالة 💌";
    }
    if (envelopeHint) {
      envelopeHint.textContent = isOpen ? "اقرأيها على مهلك ❤️" : "اضغطي على الظرف عشان تفتحي الرسالة ❤️";
    }
  }

  envelopeWrapper?.addEventListener("click", toggleEnvelope);
  envelopeWrapper?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleEnvelope();
    }
  });
  toggleLetterBtn?.addEventListener("click", toggleEnvelope);

  function initReveals() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
  }

  function initLightbox() {
    const frames = Array.from(document.querySelectorAll(".photo-frame[data-lightbox-src]"));
    galleryItems = frames.map((frame) => ({
      src: frame.getAttribute("data-lightbox-src") || "",
      caption: frame.getAttribute("data-lightbox-caption") || "",
    }));

    frames.forEach((frame, idx) => {
      frame.addEventListener("click", () => openLightbox(idx));
    });
  }

  function openLightbox(index) {
    if (!lightboxModal || !galleryItems.length) return;
    currentLightboxIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentLightboxIndex];

    if (lightboxCaption) lightboxCaption.textContent = item.caption;
    if (lightboxPlaceholder) lightboxPlaceholder.style.display = "none";
    if (lightboxImg) {
      lightboxImg.style.display = "block";
      lightboxImg.onerror = () => {
        lightboxImg.style.display = "none";
        if (lightboxPlaceholder) {
          lightboxPlaceholder.style.display = "flex";
          if (lightboxPlaceholderText) {
            lightboxPlaceholderText.textContent = "لم يتم العثور على الصورة: " + item.src;
          }
        }
      };
      lightboxImg.src = item.src;
    }

    lightboxModal.classList.add("active");
    lightboxModal.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove("active");
    lightboxModal.setAttribute("aria-hidden", "true");
  }

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => openLightbox(currentLightboxIndex - 1));
  lightboxNext?.addEventListener("click", () => openLightbox(currentLightboxIndex + 1));
  lightboxModal?.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  const canvas = document.getElementById("bgCanvas");
  const ctx = canvas?.getContext("2d");
  let stars = [];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 18000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.4,
      a: Math.random(),
      da: (Math.random() * 0.015 + 0.005) * (Math.random() < 0.5 ? 1 : -1),
    }));
  }

  function drawStars() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.a += s.da;
      if (s.a <= 0.1 || s.a >= 0.95) s.da *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245, 214, 150, ${s.a.toFixed(2)})`;
      ctx.fill();
    }
    requestAnimationFrame(drawStars);
  }

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
  drawStars();
})();
