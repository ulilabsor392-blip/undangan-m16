/**
 * =====================================================================
 *  UNDANGAN PERNIKAHAN DIGITAL — TEMA 3D MOTION MAROON (M16)
 *  Interaktivitas, Animasi 3D Motion, Musik, RSVP, Amplop Digital,
 *  Panel Edit Langsung & Generator Link Tamu WhatsApp
 * =====================================================================
 */

(() => {
  const STORAGE_KEY_CONFIG = "undangan_m16_config_v1";
  const STORAGE_KEY_WISHES = "undangan_m16_wishes_v1";

  const DEFAULT_CONFIG = deepClone(window.WEDDING_CONFIG || {});
  let config = loadConfig();
  let wishes = loadWishes();
  let selectedAttendance = "Hadir";
  let countdownTimer = null;
  let slideshowIntervals = [];
  let currentLightboxIndex = 0;

  // Web Audio soft romantic piano fallback state
  let audioCtx = null;
  let synthTimer = null;
  let isMusicPlaying = false;

  // Pending uploaded image Data URLs inside the editor
  const pendingPhotos = {
    cover: null,
    bride: null,
    groom: null,
  };

  /* -------------------------------------------------------------------
     UTILITY HELPERS
     ------------------------------------------------------------------- */
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function deepMerge(target, source) {
    if (!source || typeof source !== "object") return target;
    const out = deepClone(target);
    Object.keys(source).forEach((key) => {
      if (
        source[key] &&
        typeof source[key] === "object" &&
        !Array.isArray(source[key]) &&
        out[key] &&
        typeof out[key] === "object" &&
        !Array.isArray(out[key])
      ) {
        out[key] = deepMerge(out[key], source[key]);
      } else {
        out[key] = source[key];
      }
    });
    return out;
  }

  function loadConfig() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CONFIG);
      if (saved) return deepMerge(DEFAULT_CONFIG, JSON.parse(saved));
    } catch (e) {
      console.warn("Gagal memuat konfigurasi tersimpan:", e);
    }
    return deepClone(DEFAULT_CONFIG);
  }

  function saveConfig() {
    try {
      localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(config));
    } catch (e) {
      showToast("Penyimpanan browser penuh. Unduh config.js untuk menyimpan permanen.");
    }
  }

  function loadWishes() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_WISHES);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
    return deepClone(config.wishes?.initialMessages || []);
  }

  function saveWishes() {
    try {
      localStorage.setItem(STORAGE_KEY_WISHES, JSON.stringify(wishes));
    } catch (e) {
      // ignore
    }
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getGuestNameFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const to = params.get("to") || params.get("kepada") || params.get("guest");
    if (!to) return "";
    return to.replace(/\+/g, " ").trim();
  }

  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function copyText(text, successMsg = "Berhasil disalin!") {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (e) {
      showToast("Gagal menyalin teks.");
    }
    ta.remove();
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value ?? "";
  }

  function setHref(id, value) {
    const el = document.getElementById(id);
    if (el && value) el.setAttribute("href", value);
  }

  function setSrc(id, value) {
    const el = document.getElementById(id);
    if (el && value) el.setAttribute("src", value);
  }

  function darkenHex(hex, factor = 0.72) {
    const clean = hex.replace("#", "");
    if (clean.length !== 6) return "#380000";
    const r = Math.max(0, Math.round(parseInt(clean.slice(0, 2), 16) * factor));
    const g = Math.max(0, Math.round(parseInt(clean.slice(2, 4), 16) * factor));
    const b = Math.max(0, Math.round(parseInt(clean.slice(4, 6), 16) * factor));
    return `#${[r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
  }

  function lightenHex(hex, amount = 0.25) {
    const clean = hex.replace("#", "");
    if (clean.length !== 6) return "#820000";
    const r = Math.min(255, Math.round(parseInt(clean.slice(0, 2), 16) + (255 - parseInt(clean.slice(0, 2), 16)) * amount * 0.6));
    const g = Math.min(255, Math.round(parseInt(clean.slice(2, 4), 16) + 22 * amount));
    const b = Math.min(255, Math.round(parseInt(clean.slice(4, 6), 16) + 22 * amount));
    return `#${[r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
  }

  /* -------------------------------------------------------------------
     RENDER / HYDRATE ALL SECTIONS FROM CONFIG
     ------------------------------------------------------------------- */
  function applyTheme() {
    const t = config.theme || {};
    const root = document.documentElement;
    if (t.primaryMaroon) {
      const secondary = t.secondaryMaroon || lightenHex(t.primaryMaroon, 0.35);
      const dark = darkenHex(t.primaryMaroon, 0.68);
      root.style.setProperty("--maroon-primary", t.primaryMaroon);
      root.style.setProperty("--maroon-secondary", secondary);
      root.style.setProperty("--maroon-dark", dark);
      root.style.setProperty(
        "--maroon-gradient",
        `linear-gradient(75deg, ${secondary} 0%, ${t.primaryMaroon} 100%)`
      );
    }
    if (t.blushBg) root.style.setProperty("--blush-bg", t.blushBg);
  }

  function renderAll() {
    applyTheme();

    // Document meta
    document.title = config.meta?.title || "Undangan Pernikahan";
    const descEl = document.getElementById("meta-description");
    if (descEl) descEl.setAttribute("content", config.meta?.description || "");

    const guestName = getGuestNameFromUrl() || config.cover.defaultGuestName || "Tamu Undangan";

    // Desktop Left Showcase
    setText("showcase-subtitle", config.cover.subtitle);
    setText("showcase-names", config.cover.coupleTitle);
    setText("showcase-date", config.cover.dateDisplay);
    setText("showcase-hashtag", config.meta?.hashtag || "");

    // Cover
    setText("cover-subtitle", config.cover.subtitle);
    setText("cover-names", config.cover.coupleTitle);
    setText("cover-greeting", config.cover.greetingLabel);
    setText("cover-recipient-sub", config.cover.recipientSublabel);
    setText("cover-guest-name", guestName);
    setText("cover-disclaimer", config.cover.disclaimer);
    setText("cover-btn-text", config.cover.buttonText);
    setSrc("cover-photo", config.cover.coverPhoto);

    // Hero
    setText("hero-subtitle", config.cover.subtitle);
    setText("hero-bride-name", (config.couple.bride.nickname || "Putri").toUpperCase());
    setText("hero-groom-name", (config.couple.groom.nickname || "Andika").toUpperCase());
    setText("hero-date", config.cover.dateDisplay);

    // Quote
    setText("monogram-left", config.quote.monogramLeft || config.couple.bride.nickname[0] || "P");
    setText("monogram-right", config.quote.monogramRight || config.couple.groom.nickname[0] || "A");
    setText("quote-text", config.quote.text);
    setText("quote-source", config.quote.source);

    // Couple
    setText("couple-section-title", config.couple.sectionTitle);
    setText("couple-salam", config.couple.salam);
    setText("couple-intro", config.couple.intro);

    setSrc("bride-photo", config.couple.bride.photo);
    setText("bride-nickname", config.couple.bride.nickname);
    setText("bride-fullname", config.couple.bride.fullName);
    setText("bride-child-order", config.couple.bride.childOrder);
    setText("bride-parents", config.couple.bride.parents);
    setText("bride-ig-handle", `@${(config.couple.bride.instagramHandle || "").replace(/^@/, "")}`);
    setHref("bride-ig-link", config.couple.bride.instagramUrl);

    setSrc("groom-photo", config.couple.groom.photo);
    setText("groom-nickname", config.couple.groom.nickname);
    setText("groom-fullname", config.couple.groom.fullName);
    setText("groom-child-order", config.couple.groom.childOrder);
    setText("groom-parents", config.couple.groom.parents);
    setText("groom-ig-handle", `@${(config.couple.groom.instagramHandle || "").replace(/^@/, "")}`);
    setHref("groom-ig-link", config.couple.groom.instagramUrl);

    // Countdown & Calendar
    setText("countdown-title", config.countdown.title);
    setText("calendar-btn-text", config.countdown.buttonText);
    const calUrl = new URL("https://calendar.google.com/calendar/render");
    calUrl.searchParams.set("action", "TEMPLATE");
    calUrl.searchParams.set("text", config.countdown.calendarTitle);
    calUrl.searchParams.set("details", config.countdown.calendarDetails);
    calUrl.searchParams.set("location", config.countdown.calendarLocation);
    calUrl.searchParams.set(
      "dates",
      `${config.countdown.calendarStartUtc}/${config.countdown.calendarEndUtc}`
    );
    setHref("btn-save-calendar", calUrl.toString());
    startCountdown();

    // Events
    renderEvents();

    // Dresscode & Live Streaming
    setText("dresscode-title", config.dresscode.title);
    setText("dresscode-desc", config.dresscode.description);
    renderDresscodeSwatches();

    setText("live-title", config.liveStreaming.title);
    setText("live-desc", config.liveStreaming.description);
    setText("live-btn-text", config.liveStreaming.buttonText);

    // Love Story
    setText("story-title", config.loveStory.title);
    renderStoryTimeline();

    // Video
    renderVideo();

    // Gallery
    setText("gallery-title", config.gallery.title);
    renderGallery();

    // Gift
    setText("gift-title", config.gift.title);
    setText("gift-desc", config.gift.description);
    setText("gift-btn-text", config.gift.buttonText);
    renderGiftAccounts();

    // Wishes
    setText("wishes-title", config.wishes.title);
    setText("wishes-subtitle", config.wishes.subtitle);
    const nameInput = document.getElementById("wish-name-input");
    if (nameInput) {
      nameInput.placeholder = config.wishes.namePlaceholder || "Nama";
      if (getGuestNameFromUrl() && !nameInput.value) {
        nameInput.value = getGuestNameFromUrl();
      }
    }
    const msgInput = document.getElementById("wish-message-input");
    if (msgInput) msgInput.placeholder = config.wishes.messagePlaceholder || "Ucapan";
    setText("attendance-label", config.wishes.attendanceLabel);
    setText("wish-submit-btn", config.wishes.submitText);
    renderWishes();

    // Closing & Footer
    setText("closing-title", config.closing.title);
    setText("closing-message", config.closing.message);
    setText("closing-salam", config.closing.salam);
    setText("closing-family", config.closing.familyLabel);
    setText("closing-names", config.closing.coupleNames);

    const brandName = config.footer.brandName || "Undangan M16";
    setText("footer-brand-name", brandName);
    setText("footer-brand-initial", brandName.trim().charAt(0).toUpperCase() || "M");
    setHref("footer-ig", config.footer.instagramUrl);
    setHref("footer-wa", config.footer.whatsappUrl);
    setHref("footer-tiktok", config.footer.tiktokUrl);
    setHref("footer-contact-link", config.footer.whatsappUrl);

    // Slideshows
    resetSlideshows();
    initSlideshow("quote-slideshow", config.quote.slides || []);
    initSlideshow("countdown-slideshow", config.countdown.slides || []);
    initSlideshow("closing-slideshow", config.closing.slides || []);

    // Refresh reveal observer
    observeReveals();
    updateTimelineProgress();
  }

  function renderEvents() {
    const container = document.getElementById("section-events");
    if (!container) return;
    container.innerHTML = (config.events || [])
      .map(
        (ev) => `
        <article class="event-card reveal zoom">
          <svg class="songket-corner"><use href="#songket-corner-svg"></use></svg>
          <svg class="songket-corner top-right"><use href="#songket-corner-svg"></use></svg>
          <h3 class="event-title">${escapeHtml(ev.title)}</h3>
          <div class="event-divider"></div>
          <p class="event-day">${escapeHtml(ev.dayName)}</p>
          <p class="event-date-num">${escapeHtml(ev.dateNumber)}</p>
          <p class="event-month-year">${escapeHtml(ev.monthYear)}</p>
          <div class="event-time">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span>${escapeHtml(ev.time)}</span>
          </div>
          <p class="event-location-label">${escapeHtml(ev.locationLabel || "Lokasi Acara")}</p>
          <p class="event-venue">${escapeHtml(ev.venueName)}</p>
          <p class="event-address">${escapeHtml(ev.venueAddress)}</p>
          <a href="${escapeHtml(ev.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn-maroon">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>${escapeHtml(ev.buttonText || "Google Maps")}</span>
          </a>
          <img src="assets/floral-border.png" alt="" class="floral-bottom" aria-hidden="true" />
        </article>`
      )
      .join("");
  }

  function renderDresscodeSwatches() {
    const el = document.getElementById("dresscode-swatches");
    if (!el) return;
    el.innerHTML = (config.dresscode.colors || [])
      .map(
        (c) => `
        <div class="swatch-item">
          <span class="swatch-circle" style="background:${escapeHtml(c.hex)}"></span>
          <span class="swatch-label">${escapeHtml(c.label)}</span>
        </div>`
      )
      .join("");
  }

  function renderStoryTimeline() {
    const el = document.getElementById("story-timeline");
    if (!el) return;
    el.innerHTML =
      '<div class="timeline-progress" id="timeline-progress"></div>' +
      (config.loveStory.items || [])
        .map(
          (item) => `
        <div class="timeline-item reveal">
          <div class="timeline-marker" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <div class="timeline-card">
            <img src="${escapeHtml(item.photo)}" alt="${escapeHtml(item.date)}" />
            <div class="timeline-card-body">
              <h3 class="timeline-date">${escapeHtml(item.date)}</h3>
              <p class="timeline-text">${escapeHtml(item.text)}</p>
            </div>
          </div>
        </div>`
        )
        .join("");
  }

  function renderVideo() {
    const el = document.getElementById("video-container");
    if (!el) return;
    const ytId = (config.video.youtubeId || "").trim();
    if (ytId) {
      el.innerHTML = `<iframe
        src="https://www.youtube.com/embed/${encodeURIComponent(ytId)}?rel=0"
        title="${escapeHtml(config.video.title || "Video Prewedding")}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
        loading="lazy"
      ></iframe>`;
    } else {
      el.innerHTML = `
        <div class="video-poster" id="video-poster-trigger">
          <img src="${escapeHtml(config.video.poster || "assets/forest-wide.jpg")}" alt="${escapeHtml(config.video.title)}" />
          <div class="video-poster-overlay">
            <div class="play-ring" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style="margin-left:3px;">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </div>
            <p class="video-poster-title">${escapeHtml(config.video.title || "PREWEDDING VIDEO")}</p>
            <p class="video-poster-caption">${escapeHtml(config.video.caption || "Tambahkan ID YouTube via Panel Edit")}</p>
          </div>
        </div>`;
      const trigger = document.getElementById("video-poster-trigger");
      if (trigger) {
        trigger.addEventListener("click", () => {
          openEditor("data");
          showToast("Masukkan ID Video YouTube di panel edit.");
        });
      }
    }
  }

  function renderGallery() {
    const el = document.getElementById("gallery-grid");
    if (!el) return;
    const images = config.gallery.images || [];
    el.innerHTML = images
      .map(
        (img, idx) => `
        <figure class="gallery-item reveal zoom" data-index="${idx}">
          <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt || "Momen Bahagia")}" />
        </figure>`
      )
      .join("");

    el.querySelectorAll(".gallery-item").forEach((item) => {
      item.addEventListener("click", () => {
        openLightbox(parseInt(item.dataset.index, 10) || 0);
      });
    });
  }

  function renderGiftAccounts() {
    const el = document.getElementById("gift-accounts-list");
    if (!el) return;
    el.innerHTML = (config.gift.accounts || [])
      .map((acc) => {
        const isGift = acc.type === "gift";
        const copyVal = isGift
          ? `${acc.holderName} (${acc.accountNumber}) - ${acc.address || ""}`
          : acc.accountNumber;
        return `
        <div class="atm-card">
          <div class="atm-card-top">
            <span class="atm-bank-logo">
              ${
                isGift
                  ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>`
                  : ""
              }
              ${escapeHtml(acc.bank)}
            </span>
            ${
              isGift
                ? `<span style="font-size:11px;opacity:.85;font-family:var(--font-ui);">Kirim Hadiah</span>`
                : `<svg width="42" height="31"><use href="#chip-svg"></use></svg>`
            }
          </div>
          <div class="atm-number">${escapeHtml(acc.accountNumber)}</div>
          <div class="atm-card-bottom">
            <div>
              <div class="atm-holder">a.n. ${escapeHtml(acc.holderName)}</div>
              ${acc.address ? `<div class="atm-address">${escapeHtml(acc.address)}</div>` : ""}
            </div>
            <button type="button" class="btn-copy-pill" data-copy="${escapeHtml(copyVal)}">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              <span>Salin</span>
            </button>
          </div>
        </div>`;
      })
      .join("");

    el.querySelectorAll(".btn-copy-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyText(btn.dataset.copy, "Berhasil disalin ke clipboard!");
      });
    });
  }

  function renderWishes() {
    const feed = document.getElementById("wishes-feed");
    if (!feed) return;

    const countYes = wishes.filter((w) => w.attendance === "Hadir").length;
    const countNo = wishes.filter((w) => w.attendance === "Tidak Hadir").length;
    setText("stat-hadir", `Hadir: ${countYes}`);
    setText("stat-tidak", `Tidak Hadir: ${countNo}`);

    if (!wishes.length) {
      feed.innerHTML = `<div class="wish-card" style="text-align:center;color:#776;">Jadilah yang pertama memberikan ucapan &amp; doa.</div>`;
      return;
    }

    feed.innerHTML = wishes
      .map(
        (w) => `
        <article class="wish-card">
          <div class="wish-card-head">
            <span class="wish-author">${escapeHtml(w.name)}</span>
            <span class="wish-badge ${w.attendance === "Tidak Hadir" ? "absent" : ""}">
              ${escapeHtml(w.attendance || "Hadir")}
            </span>
          </div>
          <p class="wish-message">${escapeHtml(w.message)}</p>
          <span class="wish-time">${escapeHtml(w.createdAt || "Baru saja")}</span>
        </article>`
      )
      .join("");
  }

  /* -------------------------------------------------------------------
     SLIDESHOWS (Ken Burns Fade)
     ------------------------------------------------------------------- */
  function resetSlideshows() {
    slideshowIntervals.forEach((id) => clearInterval(id));
    slideshowIntervals = [];
  }

  function initSlideshow(containerId, images) {
    const el = document.getElementById(containerId);
    if (!el || !images.length) return;
    el.innerHTML = images
      .map(
        (src, i) =>
          `<img src="${escapeHtml(src)}" alt="Foto Mempelai" class="slide-img ${i === 0 ? "active" : ""}" />`
      )
      .join("");

    if (images.length < 2) return;
    let idx = 0;
    const imgs = el.querySelectorAll(".slide-img");
    const timer = setInterval(() => {
      imgs[idx].classList.remove("active");
      idx = (idx + 1) % imgs.length;
      imgs[idx].classList.add("active");
    }, 4500);
    slideshowIntervals.push(timer);
  }

  /* -------------------------------------------------------------------
     COUNTDOWN TIMER
     ------------------------------------------------------------------- */
  function startCountdown() {
    if (countdownTimer) clearInterval(countdownTimer);
    const target = new Date(config.countdown.targetDate).getTime();

    function tick() {
      const now = Date.now();
      const diff = Math.max(0, target - now);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setText("cd-days", String(days).padStart(2, "0"));
      setText("cd-hours", String(hours).padStart(2, "0"));
      setText("cd-minutes", String(minutes).padStart(2, "0"));
      setText("cd-seconds", String(seconds).padStart(2, "0"));
    }
    tick();
    countdownTimer = setInterval(tick, 1000);
  }

  /* -------------------------------------------------------------------
     AUDIO PLAYER (Custom MP3 OR Gentle Synthesized Romantic Arpeggio)
     ------------------------------------------------------------------- */
  function playSoftPianoLoop() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    // Warm romantic Cmaj7 - Am7 - Fmaj7 - G6 chord progression frequencies
    const notes = [
      261.63, 329.63, 392.0, 493.88, 392.0, 329.63,
      220.0, 261.63, 329.63, 392.0, 329.63, 261.63,
      174.61, 220.0, 261.63, 329.63, 261.63, 220.0,
      196.0, 246.94, 293.66, 392.0, 329.63, 293.66,
    ];
    let step = 0;

    function playNote() {
      if (!isMusicPlaying || !audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(notes[step % notes.length], now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.65);
      step++;
    }

    playNote();
    clearInterval(synthTimer);
    synthTimer = setInterval(playNote, 680);
  }

  function startMusic() {
    const audioEl = document.getElementById("bg-audio");
    const btn = document.getElementById("floating-audio-btn");
    const url = (config.music?.audioUrl || "").trim();

    isMusicPlaying = true;
    if (btn) btn.classList.add("playing");

    if (url && audioEl) {
      clearInterval(synthTimer);
      if (audioEl.getAttribute("src") !== url) {
        audioEl.setAttribute("src", url);
      }
      audioEl.volume = config.music?.volume ?? 0.45;
      audioEl.play().catch(() => {
        playSoftPianoLoop();
      });
    } else {
      playSoftPianoLoop();
    }
  }

  function stopMusic() {
    const audioEl = document.getElementById("bg-audio");
    const btn = document.getElementById("floating-audio-btn");
    isMusicPlaying = false;
    if (btn) btn.classList.remove("playing");
    if (audioEl) audioEl.pause();
    clearInterval(synthTimer);
  }

  /* -------------------------------------------------------------------
     COVER OPEN / 3D MOTION TRANSITION
     ------------------------------------------------------------------- */
  function openInvitation() {
    const cover = document.getElementById("cover-overlay");
    const curtain = document.getElementById("motion-curtain");
    const audioBtn = document.getElementById("floating-audio-btn");

    if (curtain) curtain.classList.add("active");
    if (cover) cover.classList.add("opening");
    document.body.classList.remove("cover-locked");
    document.body.classList.add("invitation-open");
    if (audioBtn) audioBtn.classList.add("visible");

    setTimeout(() => {
      if (curtain) curtain.classList.remove("active");
    }, 520);

    if (config.music?.autoPlay !== false) {
      startMusic();
    }
  }

  function showCoverAgain() {
    const cover = document.getElementById("cover-overlay");
    const audioBtn = document.getElementById("floating-audio-btn");
    window.scrollTo({ top: 0, behavior: "instant" });
    if (cover) cover.classList.remove("opening");
    document.body.classList.add("cover-locked");
    document.body.classList.remove("invitation-open");
    if (audioBtn) audioBtn.classList.remove("visible");
  }

  /* -------------------------------------------------------------------
     SCROLL REVEALS & TIMELINE PROGRESS
     ------------------------------------------------------------------- */
  let revealObserver = null;

  function observeReveals() {
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.14 }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
  }

  function updateTimelineProgress() {
    const timeline = document.getElementById("story-timeline");
    const progress = document.getElementById("timeline-progress");
    if (!timeline || !progress) return;

    const items = timeline.querySelectorAll(".timeline-item");
    const triggerY = window.innerHeight * 0.68;
    const tlRect = timeline.getBoundingClientRect();
    let maxH = 0;

    items.forEach((item) => {
      const rect = item.getBoundingClientRect();
      if (rect.top + 32 < triggerY) {
        item.classList.add("active");
        maxH = Math.max(maxH, rect.top - tlRect.top + 32);
      } else {
        item.classList.remove("active");
      }
    });

    progress.style.height = `${Math.min(maxH, Math.max(0, tlRect.height - 24))}px`;
  }

  /* -------------------------------------------------------------------
     LIGHTBOX
     ------------------------------------------------------------------- */
  function openLightbox(index) {
    const images = config.gallery.images || [];
    if (!images.length) return;
    currentLightboxIndex = (index + images.length) % images.length;
    const modal = document.getElementById("lightbox-modal");
    const img = document.getElementById("lightbox-img");
    const counter = document.getElementById("lightbox-counter");
    img.src = images[currentLightboxIndex].src;
    img.alt = images[currentLightboxIndex].alt || "Foto Galeri";
    counter.textContent = `${currentLightboxIndex + 1} / ${images.length}`;
    modal.classList.add("open");
  }

  function closeLightbox() {
    document.getElementById("lightbox-modal").classList.remove("open");
  }

  /* -------------------------------------------------------------------
     LIVE EDITOR DRAWER & GUEST LINK GENERATOR
     ------------------------------------------------------------------- */
  function populateEditor() {
    const b = config.couple.bride;
    const g = config.couple.groom;
    document.getElementById("ed-bride-nick").value = b.nickname || "";
    document.getElementById("ed-bride-full").value = b.fullName || "";
    document.getElementById("ed-bride-parents").value = b.parents || "";
    document.getElementById("ed-bride-ig").value = b.instagramHandle || "";

    document.getElementById("ed-groom-nick").value = g.nickname || "";
    document.getElementById("ed-groom-full").value = g.fullName || "";
    document.getElementById("ed-groom-parents").value = g.parents || "";
    document.getElementById("ed-groom-ig").value = g.instagramHandle || "";

    document.getElementById("ed-date-display").value = config.cover.dateDisplay || "";
    const ev0 = config.events[0] || {};
    document.getElementById("ed-day-name").value = ev0.dayName || "";
    document.getElementById("ed-venue").value = ev0.venueName || "";
    document.getElementById("ed-address").value = ev0.venueAddress || "";
    document.getElementById("ed-maps").value = ev0.mapsUrl || "";

    const iso = (config.countdown.targetDate || "").slice(0, 16);
    document.getElementById("ed-target-date").value = iso;

    document.getElementById("ed-primary-color").value = config.theme.primaryMaroon || "#550000";
    document.getElementById("ed-music-url").value = config.music.audioUrl || "";
    document.getElementById("ed-youtube-id").value = config.video.youtubeId || "";
    document.getElementById("ed-live-url").value = config.liveStreaming.url || "";

    const accs = config.gift.accounts || [];
    if (accs[0]) {
      document.getElementById("ed-bank1").value = `${accs[0].bank} | ${accs[0].accountNumber} | ${accs[0].holderName}`;
    }
    if (accs[1]) {
      document.getElementById("ed-bank2").value = `${accs[1].bank} | ${accs[1].accountNumber} | ${accs[1].holderName}`;
    }
    const giftAcc = accs.find((a) => a.type === "gift");
    document.getElementById("ed-gift-addr").value = giftAcc?.address || "";
  }

  function openEditor(tabName = "data") {
    populateEditor();
    const drawer = document.getElementById("editor-drawer");
    drawer.classList.add("open");
    switchEditorTab(tabName);
  }

  function closeEditor() {
    document.getElementById("editor-drawer").classList.remove("open");
  }

  function switchEditorTab(tabName) {
    document.querySelectorAll(".editor-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.tab === tabName);
    });
    document.querySelectorAll(".editor-pane").forEach((p) => {
      p.classList.toggle("active", p.id === `pane-${tabName}`);
    });
  }

  function parseBankInput(raw, fallback) {
    const parts = (raw || "").split("|").map((s) => s.trim());
    if (parts.length < 3) return fallback;
    return {
      ...fallback,
      bank: parts[0],
      accountNumber: parts[1],
      holderName: parts[2],
      type: "bank",
    };
  }

  function applyEditorChanges() {
    const brideNick = document.getElementById("ed-bride-nick").value.trim() || "Putri";
    const groomNick = document.getElementById("ed-groom-nick").value.trim() || "Andika";

    config.couple.bride.nickname = brideNick;
    config.couple.bride.fullName = document.getElementById("ed-bride-full").value.trim() || config.couple.bride.fullName;
    config.couple.bride.parents = document.getElementById("ed-bride-parents").value.trim() || config.couple.bride.parents;
    config.couple.bride.instagramHandle = document.getElementById("ed-bride-ig").value.trim().replace(/^@/, "");
    config.couple.bride.instagramUrl = `https://www.instagram.com/${config.couple.bride.instagramHandle}/`;

    config.couple.groom.nickname = groomNick;
    config.couple.groom.fullName = document.getElementById("ed-groom-full").value.trim() || config.couple.groom.fullName;
    config.couple.groom.parents = document.getElementById("ed-groom-parents").value.trim() || config.couple.groom.parents;
    config.couple.groom.instagramHandle = document.getElementById("ed-groom-ig").value.trim().replace(/^@/, "");
    config.couple.groom.instagramUrl = `https://www.instagram.com/${config.couple.groom.instagramHandle}/`;

    if (pendingPhotos.cover) config.cover.coverPhoto = pendingPhotos.cover;
    if (pendingPhotos.bride) config.couple.bride.photo = pendingPhotos.bride;
    if (pendingPhotos.groom) config.couple.groom.photo = pendingPhotos.groom;

    const coupleUpper = `${brideNick.toUpperCase()} & ${groomNick.toUpperCase()}`;
    config.cover.coupleTitle = coupleUpper;
    config.closing.coupleNames = coupleUpper;
    config.quote.monogramLeft = brideNick.charAt(0).toUpperCase();
    config.quote.monogramRight = groomNick.charAt(0).toUpperCase();
    config.meta.title = `The Wedding Of ${brideNick} & ${groomNick}`;

    config.cover.dateDisplay = document.getElementById("ed-date-display").value.trim() || config.cover.dateDisplay;

    const targetInput = document.getElementById("ed-target-date").value;
    if (targetInput) {
      config.countdown.targetDate = `${targetInput}:00+07:00`;
      const d = new Date(config.countdown.targetDate);
      if (!isNaN(d.getTime())) {
        const months = ["JANUARI","FEBRUARI","MARET","APRIL","MEI","JUNI","JULI","AGUSTUS","SEPTEMBER","OKTOBER","NOVEMBER","DESEMBER"];
        const dayNum = String(d.getDate()).padStart(2, "0");
        const monthYear = `${months[d.getMonth()]} ${d.getFullYear()}`;
        config.events.forEach((ev) => {
          ev.dateNumber = dayNum;
          ev.monthYear = monthYear;
        });
      }
    }

    const dayName = document.getElementById("ed-day-name").value.trim();
    const venue = document.getElementById("ed-venue").value.trim();
    const address = document.getElementById("ed-address").value.trim();
    const maps = document.getElementById("ed-maps").value.trim();

    config.events.forEach((ev) => {
      if (dayName) ev.dayName = dayName;
      if (venue) ev.venueName = venue;
      if (address) ev.venueAddress = address;
      if (maps) ev.mapsUrl = maps;
    });

    const primary = document.getElementById("ed-primary-color").value;
    if (primary) {
      config.theme.primaryMaroon = primary;
      config.theme.secondaryMaroon = lightenHex(primary, 0.35);
      config.dresscode.colors[0].hex = primary;
    }

    config.music.audioUrl = document.getElementById("ed-music-url").value.trim();
    config.video.youtubeId = document.getElementById("ed-youtube-id").value.trim();
    config.liveStreaming.url = document.getElementById("ed-live-url").value.trim();

    if (config.gift.accounts[0]) {
      config.gift.accounts[0] = parseBankInput(
        document.getElementById("ed-bank1").value,
        config.gift.accounts[0]
      );
    }
    if (config.gift.accounts[1]) {
      config.gift.accounts[1] = parseBankInput(
        document.getElementById("ed-bank2").value,
        config.gift.accounts[1]
      );
    }
    const giftAcc = config.gift.accounts.find((a) => a.type === "gift");
    if (giftAcc) giftAcc.address = document.getElementById("ed-gift-addr").value.trim();

    saveConfig();
    renderAll();
    if (isMusicPlaying) startMusic();
    showToast("Perubahan berhasil diterapkan!");
  }

  function bindFileUpload(inputId, key) {
    const el = document.getElementById(inputId);
    if (!el) return;
    el.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        pendingPhotos[key] = reader.result;
        showToast(`Foto "${file.name}" siap diterapkan!`);
      };
      reader.readAsDataURL(file);
    });
  }

  function generateGuestLinks() {
    const raw = document.getElementById("guest-names-bulk").value || "";
    const list = document.getElementById("guest-link-list");
    const names = raw
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    if (!names.length) {
      list.innerHTML = `<p style="font-size:12px;color:#777;">Masukkan minimal 1 nama tamu.</p>`;
      return;
    }

    const baseUrl = window.location.href.split("?")[0].split("#")[0];
    const coupleLabel = `${config.couple.bride.nickname} & ${config.couple.groom.nickname}`;

    list.innerHTML = names
      .map((name) => {
        const url = `${baseUrl}?to=${encodeURIComponent(name)}`;
        const waMessage = `Assalamu'alaikum Warahmatullahi Wabarakatuh\n\nKepada Yth.\n*${name}*\n\nTanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami *${coupleLabel}*.\n\nBerikut link undangan kami:\n${url}\n\nMerupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.\n\nTerima kasih.`;
        const waUrl = `https://wa.me/?text=${encodeURIComponent(waMessage)}`;
        return `
        <div class="guest-link-item">
          <div class="guest-link-name">${escapeHtml(name)}</div>
          <div class="guest-link-url">${escapeHtml(url)}</div>
          <div class="guest-link-actions">
            <button type="button" class="btn-editor-secondary copy-guest-link" data-text="${escapeHtml(url)}" style="padding:6px 10px;font-size:11.5px;">Salin Link</button>
            <button type="button" class="btn-editor-secondary copy-guest-link" data-text="${escapeHtml(waMessage)}" style="padding:6px 10px;font-size:11.5px;">Salin Teks WA</button>
            <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" class="btn-editor-primary" style="padding:6px 10px;font-size:11.5px;text-align:center;">Kirim WA</a>
          </div>
        </div>`;
      })
      .join("");

    list.querySelectorAll(".copy-guest-link").forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.dataset.text, "Tersalin!"));
    });
  }

  function downloadConfigJs() {
    const content = `/**\n * File konfigurasi undangan hasil ekspor panel edit\n * Timpa file config.js lama di folder proyek Anda.\n */\nwindow.WEDDING_CONFIG = ${JSON.stringify(
      config,
      null,
      2
    )};\n`;
    const blob = new Blob([content], { type: "application/javascript" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "config.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    showToast("File config.js berhasil diunduh!");
  }

  /* -------------------------------------------------------------------
     WIRE EVENT LISTENERS
     ------------------------------------------------------------------- */
  function bindEvents() {
    document.getElementById("btn-open-invitation").addEventListener("click", openInvitation);

    document.getElementById("floating-audio-btn").addEventListener("click", () => {
      if (isMusicPlaying) stopMusic();
      else startMusic();
    });

    // Wedding Gift Accordion Toggle
    const giftBtn = document.getElementById("btn-toggle-gift");
    const giftPanel = document.getElementById("gift-accounts");
    giftBtn.addEventListener("click", () => {
      const open = giftPanel.classList.toggle("open");
      giftBtn.setAttribute("aria-expanded", String(open));
      giftBtn.style.opacity = open ? "0.82" : "1";
    });

    // Live Streaming Button
    document.getElementById("btn-live-stream").addEventListener("click", () => {
      const url = (config.liveStreaming.url || "").trim();
      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
      } else {
        setText(
          "live-modal-text",
          config.liveStreaming.platformNote ||
            "Link siaran langsung belum diatur. Anda dapat menambahkannya melalui tombol Edit Undangan."
        );
        document.getElementById("live-modal").classList.add("open");
      }
    });
    document.getElementById("btn-close-live-modal").addEventListener("click", () => {
      document.getElementById("live-modal").classList.remove("open");
    });

    // Attendance Toggle
    document.querySelectorAll(".attendance-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedAttendance = btn.dataset.value;
        document.querySelectorAll(".attendance-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
      });
    });

    // Wishes Form Submit
    document.getElementById("wishes-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const nameEl = document.getElementById("wish-name-input");
      const msgEl = document.getElementById("wish-message-input");
      const name = nameEl.value.trim();
      const message = msgEl.value.trim();
      if (!name || !message) return;

      wishes.unshift({
        id: `w_${Date.now()}`,
        name,
        message,
        attendance: selectedAttendance,
        createdAt: "Baru saja",
      });
      saveWishes();
      renderWishes();
      msgEl.value = "";
      showToast("Terima kasih atas doa & ucapannya!");
    });

    // Lightbox controls
    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev").addEventListener("click", () => openLightbox(currentLightboxIndex - 1));
    document.getElementById("lightbox-next").addEventListener("click", () => openLightbox(currentLightboxIndex + 1));
    document.getElementById("lightbox-modal").addEventListener("click", (e) => {
      if (e.target.id === "lightbox-modal") closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      const lbOpen = document.getElementById("lightbox-modal").classList.contains("open");
      if (!lbOpen) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(currentLightboxIndex - 1);
      if (e.key === "ArrowRight") openLightbox(currentLightboxIndex + 1);
    });

    // Scroll listener for timeline progress
    window.addEventListener("scroll", updateTimelineProgress, { passive: true });

    // Editor drawer controls
    document.getElementById("btn-open-editor").addEventListener("click", () => openEditor("data"));
    document.getElementById("btn-close-editor").addEventListener("click", closeEditor);
    document.querySelectorAll(".editor-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchEditorTab(tab.dataset.tab));
    });
    document.getElementById("btn-apply-edits").addEventListener("click", applyEditorChanges);
    document.getElementById("btn-preview-cover").addEventListener("click", () => {
      closeEditor();
      showCoverAgain();
    });
    document.getElementById("btn-generate-links").addEventListener("click", generateGuestLinks);
    document.getElementById("btn-download-config").addEventListener("click", downloadConfigJs);
    document.getElementById("btn-reset-default").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY_CONFIG);
      config = deepClone(DEFAULT_CONFIG);
      pendingPhotos.cover = null;
      pendingPhotos.bride = null;
      pendingPhotos.groom = null;
      renderAll();
      populateEditor();
      showToast("Konfigurasi dikembalikan ke default.");
    });
    document.getElementById("btn-clear-wishes").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY_WISHES);
      wishes = deepClone(config.wishes?.initialMessages || []);
      renderWishes();
      showToast("Daftar ucapan dikembalikan ke default.");
    });

    bindFileUpload("ed-cover-photo-file", "cover");
    bindFileUpload("ed-bride-photo-file", "bride");
    bindFileUpload("ed-groom-photo-file", "groom");
  }

  /* -------------------------------------------------------------------
     INIT
     ------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderAll();
    bindEvents();
    generateGuestLinks();
  });
})();
