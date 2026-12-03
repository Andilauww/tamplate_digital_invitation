/**
 * ============================================================================
 * UNDANGAN_25 — TUSCAN CONSERVATORY (LOCKED VIDEO INTRO & PARTICLE CONTROLLER)
 * ============================================================================
 */
(function () {
  "use strict";

  const STORAGE_KEY = "undangan25_tuscan_vintage_rsvp_v1";

  const DEFAULT_WISHES = [
    {
      name: "Raka & Sinta",
      status: "Hadir",
      message: "Selamat menempuh hidup baru Habib & Adiba! Semoga menjadi keluarga sakinah, mawaddah, warahmah."
    },
    {
      name: "Keluarga Besar Wates",
      status: "Hadir",
      message: "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fii khair. Sampai jumpa di hari bahagia!"
    }
  ];

  // 1. Guest Name Parser (?to= / ?u= / ?tamu= / ?guest=)
  const params = new URLSearchParams(window.location.search);
  const rawGuest = params.get("to") || params.get("u") || params.get("tamu") || params.get("guest");
  const guestEl = document.getElementById("guest-name");
  const rsvpNameInput = document.getElementById("rsvp-name");

  if (rawGuest && rawGuest.trim() !== "") {
    const cleanName = rawGuest.trim();
    if (guestEl) guestEl.textContent = cleanName;
    if (rsvpNameInput) rsvpNameInput.value = cleanName;
  }

  // 2. Ambient Particles (Floating Petals & Gold Motes, ref: undangan_14)
  const particleHost = document.getElementById("tuscan-particles");
  if (particleHost && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (let i = 0; i < 12; i++) {
      const petal = document.createElement("span");
      petal.className = "petal-mote";
      const size = 8 + (i % 4) * 3;
      petal.style.width = `${size}px`;
      petal.style.height = `${Math.round(size * 0.72)}px`;
      petal.style.left = `${(i * 8.3 + 4) % 96}%`;
      petal.style.setProperty("--dur", `${12 + (i % 5)}s`);
      petal.style.setProperty("--delay", `${(i * 1.1) % 7}s`);
      petal.style.setProperty("--sway", `${i % 2 === 0 ? 34 : -30}px`);
      particleHost.appendChild(petal);
    }
    for (let j = 0; j < 10; j++) {
      const mote = document.createElement("span");
      mote.className = "gold-mote";
      const mSize = 4 + (j % 3) * 2;
      mote.style.width = `${mSize}px`;
      mote.style.height = `${mSize}px`;
      mote.style.left = `${(j * 9.7 + 5) % 94}%`;
      mote.style.setProperty("--dur", `${9 + (j % 4)}s`);
      mote.style.setProperty("--delay", `${(j * 0.9) % 5}s`);
      mote.style.setProperty("--sway", `${j % 2 === 0 ? -22 : 24}px`);
      particleHost.appendChild(mote);
    }
  }

  // 3. Audio Controller (Bermuara — start at 15s, volume 0.8, fade-in)
  const audio = document.getElementById("bg-audio");
  const musicBox = document.getElementById("music-box");
  const musicToggle = document.getElementById("music-toggle");
  const preweddingVideo = document.getElementById("prewedding-video");
  let audioStarted = false;

  function setMusicPlayingState(playing) {
    if (!musicBox) return;
    musicBox.classList.toggle("idb-rotating", playing);
  }

  function startAudio() {
    if (!audio) return;
    try {
      if (!audioStarted) {
        audio.currentTime = 15;
        audio.volume = 0;
        audioStarted = true;
      }
      const p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          setMusicPlayingState(true);
          let v = 0;
          const fade = setInterval(() => {
            v = Math.min(0.8, v + 0.08);
            audio.volume = v;
            if (v >= 0.8) clearInterval(fade);
          }, 60);
        }).catch(() => setMusicPlayingState(false));
      }
    } catch (_) {
      setMusicPlayingState(false);
    }
  }

  if (musicToggle && audio) {
    musicToggle.addEventListener("click", () => {
      if (audio.paused) {
        startAudio();
      } else {
        audio.pause();
        setMusicPlayingState(false);
      }
    });
  }

  if (preweddingVideo && audio) {
    preweddingVideo.addEventListener("volumechange", () => {
      audio.volume = (!preweddingVideo.muted && !preweddingVideo.paused) ? 0.15 : 0.8;
    });
  }

  // 4. Strict Scroll Lock Until Opening Video Finishes
  let isVideoIntroLocked = true;

  function preventLockedScroll(e) {
    if (!isVideoIntroLocked) return;
    e.preventDefault();
  }

  function preventLockedKeys(e) {
    if (!isVideoIntroLocked) return;
    const blocked = ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Space", " "];
    if (blocked.includes(e.key) || blocked.includes(e.code)) {
      e.preventDefault();
    }
  }

  window.addEventListener("wheel", preventLockedScroll, { passive: false });
  window.addEventListener("touchmove", preventLockedScroll, { passive: false });
  window.addEventListener("keydown", preventLockedKeys, { passive: false });

  const secCover = document.getElementById("sec");
  const btnOpen = document.getElementById("open");
  const heroVideo = document.getElementById("hero-video");
  const heroCard = document.getElementById("hero-card");
  const heroScrollHint = document.getElementById("hero-scroll-hint");
  let heroRevealed = false;
  let scrollUnlocked = false;

  function revealHeroCard() {
    if (heroRevealed || !heroCard) return;
    heroRevealed = true;
    heroCard.classList.add("is-active");
  }

  function unlockScrolling() {
    if (scrollUnlocked) return;
    scrollUnlocked = true;
    isVideoIntroLocked = false;
    document.documentElement.classList.remove("is-locked");
    document.body.classList.remove("is-locked");
    if (heroScrollHint) heroScrollHint.classList.add("is-unlocked");
  }

  if (heroVideo) {
    heroVideo.addEventListener("timeupdate", () => {
      if (heroVideo.currentTime >= 8.0) {
        revealHeroCard();
      }
    });
    heroVideo.addEventListener("ended", () => {
      revealHeroCard();
      unlockScrolling();
    });
  }

  function openInvitation(skipChoreography) {
    if (secCover) {
      secCover.classList.add("is-opened");
      setTimeout(() => {
        secCover.classList.add("is-hidden");
      }, 950);
    }

    if (skipChoreography) {
      if (heroVideo) {
        try { heroVideo.currentTime = 9.8; } catch (_) {}
        heroVideo.play().catch(() => {});
      }
      revealHeroCard();
      unlockScrolling();
    } else {
      window.scrollTo(0, 0);
      if (heroVideo) {
        try { heroVideo.currentTime = 0; } catch (_) {}
        heroVideo.play().catch(() => {});
      }
      // Fallback timers in case video playback stalls or is throttled
      setTimeout(revealHeroCard, 8200);
      setTimeout(unlockScrolling, 10800);
    }
  }

  if (window.location.hash === "#date") {
    openInvitation(true);
    const dateTarget = document.getElementById("date");
    if (dateTarget) {
      setTimeout(() => dateTarget.scrollIntoView({ behavior: "auto" }), 80);
    }
  } else if (btnOpen) {
    btnOpen.addEventListener("click", () => {
      openInvitation(false);
      startAudio();
    });
  }

  // 5. Scroll Reveal Observer
  const revealEls = Array.from(document.querySelectorAll(".reveal-el"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 6. Countdown Timer (Target: 2026-12-28T03:00:00+00:00)
  const targetTime = new Date("2026-12-28T03:00:00+00:00").getTime();
  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMins = document.getElementById("cd-mins");
  const cdSecs = document.getElementById("cd-secs");

  function updateCountdown() {
    const diff = Math.max(0, targetTime - Date.now());
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    if (cdDays) cdDays.textContent = String(d).padStart(2, "0");
    if (cdHours) cdHours.textContent = String(h).padStart(2, "0");
    if (cdMins) cdMins.textContent = String(m).padStart(2, "0");
    if (cdSecs) cdSecs.textContent = String(s).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 7. Gallery Lightbox (<dialog id="lightbox-dialog">)
  const galleryLinks = Array.from(document.querySelectorAll(".bento-item"));
  const lbDialog = document.getElementById("lightbox-dialog");
  const lbImg = document.getElementById("lightbox-img");
  const lbCounter = document.getElementById("lb-counter");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  const lbClose = document.getElementById("lb-close");
  let currentIdx = 0;

  function showLightbox(idx) {
    if (!lbDialog || !lbImg || galleryLinks.length === 0) return;
    currentIdx = (idx + galleryLinks.length) % galleryLinks.length;
    lbImg.src = galleryLinks[currentIdx].getAttribute("href");
    if (lbCounter) lbCounter.textContent = `${currentIdx + 1} / ${galleryLinks.length}`;
    if (!lbDialog.open) lbDialog.showModal();
  }

  galleryLinks.forEach((link, idx) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      showLightbox(idx);
    });
  });

  if (lbPrev) lbPrev.addEventListener("click", () => showLightbox(currentIdx - 1));
  if (lbNext) lbNext.addEventListener("click", () => showLightbox(currentIdx + 1));
  if (lbClose && lbDialog) lbClose.addEventListener("click", () => lbDialog.close());
  if (lbDialog) {
    lbDialog.addEventListener("click", (e) => {
      if (e.target === lbDialog) lbDialog.close();
    });
  }

  // 8. Amplop Digital Toggle (#klik -> #amplop) & Copy Buttons
  const btnKlik = document.getElementById("klik");
  const amplopBox = document.getElementById("amplop");
  if (btnKlik && amplopBox) {
    btnKlik.addEventListener("click", () => {
      const open = amplopBox.classList.toggle("is-open");
      btnKlik.setAttribute("aria-expanded", String(open));
    });
  }

  document.querySelectorAll(".copy-pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const text = btn.getAttribute("data-copy") || "";
      const toastId = btn.getAttribute("data-toast");
      navigator.clipboard?.writeText(text).catch(() => {});
      const toast = toastId ? document.getElementById(toastId) : null;
      if (toast) {
        toast.classList.add("is-show");
        setTimeout(() => toast.classList.remove("is-show"), 1800);
      }
    });
  });

  // 9. RSVP & Wishes (localStorage + Live Counters + Monogram Avatars)
  const rsvpForm = document.getElementById("rsvp-form");
  const rsvpMessage = document.getElementById("rsvp-message");
  const rsvpNameErr = document.getElementById("rsvp-name-err");
  const rsvpList = document.getElementById("rsvp-list");
  const statHadir = document.getElementById("stat-hadir");
  const statTidak = document.getElementById("stat-tidak");
  const pills = Array.from(document.querySelectorAll(".rsvp-pill"));
  let selectedStatus = "Hadir";

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      selectedStatus = pill.getAttribute("data-status") || "Hadir";
    });
  });

  function loadWishes() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch (_) {}
    return DEFAULT_WISHES.slice();
  }

  function renderWishes(items) {
    if (!rsvpList) return;
    rsvpList.innerHTML = "";
    let hadirCount = 0;
    let tidakCount = 0;

    items.forEach((item) => {
      const isHadir = item.status === "Hadir";
      if (isHadir) hadirCount++;
      else tidakCount++;

      const li = document.createElement("li");
      li.className = "rsvp-item";
      const initial = (item.name || "T").trim().charAt(0).toUpperCase();
      li.innerHTML = `
        <div class="rsvp-ava"></div>
        <div class="rsvp-body">
          <div class="rsvp-headline">
            <span class="rsvp-name"></span>
            <span class="rsvp-status-label ${isHadir ? "rsvp-status-hadir" : "rsvp-status-tidak"}"></span>
          </div>
          <div class="rsvp-msg"></div>
        </div>
      `;
      li.querySelector(".rsvp-ava").textContent = initial;
      li.querySelector(".rsvp-name").textContent = item.name;
      li.querySelector(".rsvp-status-label").textContent = item.status;
      li.querySelector(".rsvp-msg").textContent = item.message;
      rsvpList.appendChild(li);
    });

    if (statHadir) statHadir.textContent = String(hadirCount);
    if (statTidak) statTidak.textContent = String(tidakCount);
  }

  let wishes = loadWishes();
  renderWishes(wishes);

  if (rsvpForm) {
    rsvpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameVal = (rsvpNameInput?.value || "").trim();
      const msgVal = (rsvpMessage?.value || "").trim();

      if (!nameVal) {
        if (rsvpNameErr) rsvpNameErr.classList.add("is-visible");
        rsvpNameInput?.focus();
        return;
      }
      if (rsvpNameErr) rsvpNameErr.classList.remove("is-visible");
      if (!msgVal) {
        rsvpMessage?.focus();
        return;
      }

      wishes.unshift({
        name: nameVal,
        status: selectedStatus,
        message: msgVal
      });
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
      } catch (_) {}
      renderWishes(wishes);
      if (rsvpMessage) rsvpMessage.value = "";
    });
  }
})();
