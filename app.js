const STORAGE_OPENED_KEY = "adviento_novia_2026_opened_v3";
const STORAGE_SCRATCHED_KEY = "adviento_novia_2026_scratched_v3";
const STORAGE_QUIZ_KEY = "adviento_novia_2026_quiz_solved_v3";
const STORAGE_FINALE_CELEBRATED_KEY = "adviento_novia_2026_finale_celebrated_v3";

const BGM_SRC = (typeof CONFIG !== "undefined" && CONFIG.bgmSrc) || "audio/hilo_musical.mp3";
const BGM_VOLUME = 0.18;

const urlParams = new URLSearchParams(window.location.search);
const isAdmin = urlParams.get("admin") === CONFIG.adminSecret;

let openedDays = JSON.parse(localStorage.getItem(STORAGE_OPENED_KEY) || "[]");
let scratchedDays = JSON.parse(localStorage.getItem(STORAGE_SCRATCHED_KEY) || "[]");
let quizSolved = JSON.parse(localStorage.getItem(STORAGE_QUIZ_KEY) || "false");
let finaleCelebrated = JSON.parse(localStorage.getItem(STORAGE_FINALE_CELEBRATED_KEY) || "false");
let soundEnabled = true;
let bgmEnabled = true;
let audioCtx = null;
let currentSongAudio = null;
let audioInterval = null;

const bgmAudio = new Audio(BGM_SRC);
bgmAudio.loop = true;
bgmAudio.volume = BGM_VOLUME;

const gridEl = document.getElementById("calendar-grid");
const modalOverlay = document.getElementById("modal-overlay");
const closeModalBtn = document.getElementById("close-modal");
const modalDayBadge = document.getElementById("modal-day-badge");
const modalTypeIcon = document.getElementById("modal-type-icon");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");
const toastEl = document.getElementById("toast");
const bgmToggleBtn = document.getElementById("bgm-toggle");
const soundToggleBtn = document.getElementById("sound-toggle");
const adminResetBtn = document.getElementById("admin-reset-btn");
const welcomeScreen = document.getElementById("welcome-screen");
const heartBtn = document.getElementById("heart-btn");
const progressTextEl = document.getElementById("progress-text");
const progressFillEl = document.getElementById("progress-fill");
const completionBannerEl = document.getElementById("completion-banner");
const openFinaleBtn = document.getElementById("open-finale-btn");

function syncBgmState(forcePauseForSong = false) {
  if (!bgmEnabled || forcePauseForSong) {
    bgmAudio.pause();
    return;
  }
  bgmAudio.play().catch(() => {});
}

function updateBgmButtonUI() {
  if (!bgmToggleBtn) return;
  bgmToggleBtn.classList.toggle("muted", !bgmEnabled);
  bgmToggleBtn.title = bgmEnabled
    ? "Hilo musical activo (pulsar para pausar)"
    : "Hilo musical pausado (pulsar para activar)";
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function stopCurrentSong() {
  if (audioInterval) {
    clearInterval(audioInterval);
    audioInterval = null;
  }
  if (currentSongAudio) {
    currentSongAudio.pause();
    currentSongAudio.currentTime = 0;
    currentSongAudio = null;
  }
  syncBgmState(false);
}

function closeModal() {
  stopCurrentSong();
  modalOverlay.classList.add("hidden");
}

if (bgmToggleBtn) {
  bgmToggleBtn.addEventListener("click", () => {
    bgmEnabled = !bgmEnabled;
    updateBgmButtonUI();
    if (bgmEnabled) {
      const songPlaying = Boolean(currentSongAudio && !currentSongAudio.paused);
      syncBgmState(songPlaying);
      showToast("Hilo musical activado");
    } else {
      syncBgmState(true);
      showToast("Hilo musical pausado");
    }
  });
}

if (adminResetBtn) {
  if (isAdmin) {
    adminResetBtn.classList.remove("hidden");
  }
  adminResetBtn.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_OPENED_KEY);
    localStorage.removeItem(STORAGE_SCRATCHED_KEY);
    localStorage.removeItem(STORAGE_QUIZ_KEY);
    localStorage.removeItem(STORAGE_FINALE_CELEBRATED_KEY);
    openedDays = [];
    scratchedDays = [];
    quizSolved = false;
    finaleCelebrated = false;
    renderGrid();
    updateProgress();
    showToast("Progreso local reseteado");
  });
}

soundToggleBtn.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundToggleBtn.textContent = soundEnabled ? "🔊" : "🔇";
  if (!soundEnabled) {
    bgmEnabled = false;
    updateBgmButtonUI();
    syncBgmState(true);
  }
  showToast(soundEnabled ? "Sonidos activados" : "Sonidos silenciados");
});

function playTone(type) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === "open") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === "locked") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(165, now + 0.14);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === "win") {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.connect(g);
        g.connect(audioCtx.destination);
        o.type = "sine";
        o.frequency.setValueAtTime(freq, now + idx * 0.08);
        g.gain.setValueAtTime(0.07, now + idx * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
        o.start(now + idx * 0.08);
        o.stop(now + idx * 0.08 + 0.26);
      });
    }
  } catch (_) {}
}

function getDecemberDateInfo() {
  const now = new Date();
  return {
    y: now.getFullYear(),
    m: now.getMonth(),
    d: now.getDate()
  };
}

function isDayUnlocked(dayNumber) {
  if (isAdmin) return true;
  const { y, m, d } = getDecemberDateInfo();

  if (y > CONFIG.year) return true;
  if (y === CONFIG.year && m > CONFIG.month) return true;
  if (y === CONFIG.year && m === CONFIG.month && d >= dayNumber) return true;
  return false;
}

function isTodayDecember(dayNumber) {
  const { y, m, d } = getDecemberDateInfo();
  return y === CONFIG.year && m === CONFIG.month && d === dayNumber;
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 2800);
}

function openFinaleModal() {
  stopCurrentSong();
  modalDayBadge.textContent = "Calendario Completado";
  modalTypeIcon.textContent = "💖";
  modalTitle.textContent = "Un mes entero contigo";
  modalBody.innerHTML = `
    <p>Has completado las 24 sorpresas de este calendario, y cada una de ellas tenía un pedacito de lo que siento por ti. Gracias por cada rato compartido, por tu forma de ser y por hacer que estos días hayan sido tan especiales.</p>
    <p>Se cierra el calendario de diciembre, pero nosotros seguimos sumando momentos. Te amo muchísimo, mi niña.</p>
  `;
  modalOverlay.classList.remove("hidden");
  playTone("win");
  launchConfetti();
}

if (openFinaleBtn) {
  openFinaleBtn.addEventListener("click", openFinaleModal);
}

function updateProgress() {
  const validDays = openedDays.filter((n) => typeof n === "number" && n >= 1 && n <= 24);
  const uniqueCount = new Set(validDays).size;
  const pct = Math.min(100, Math.max(0, (uniqueCount / 24) * 100));

  if (progressTextEl) {
    progressTextEl.textContent = `${uniqueCount} / 24 sorpresas abiertas`;
  }
  if (progressFillEl) {
    progressFillEl.style.width = `${pct}%`;
  }

  if (completionBannerEl) {
    if (uniqueCount >= 24) {
      completionBannerEl.classList.remove("hidden");
      if (!finaleCelebrated) {
        finaleCelebrated = true;
        localStorage.setItem(STORAGE_FINALE_CELEBRATED_KEY, JSON.stringify(true));
        playTone("win");
        launchConfetti();
      }
    } else {
      completionBannerEl.classList.add("hidden");
    }
  }
}

function renderGrid() {
  gridEl.innerHTML = "";
  DAYS_DATA.forEach((item) => {
    const unlocked = isDayUnlocked(item.day);
    const opened = openedDays.includes(item.day);
    const today = isTodayDecember(item.day);

    const card = document.createElement("div");
    card.className = "day-card";
    if (today) card.classList.add("today");
    if (opened) card.classList.add("opened");
    else if (unlocked) card.classList.add("available");
    else card.classList.add("locked");

    const statusIcon = opened ? item.icon : unlocked ? "🎁" : "🔒";

    card.innerHTML = `
      <span class="day-number">${item.day}</span>
      <span class="day-status">${statusIcon}</span>
    `;

    card.addEventListener("click", () => {
      if (!unlocked) {
        playTone("locked");
        showToast(`¡Eh, impaciente! 😉 Todavía falta para el ${item.day} de diciembre`);
        return;
      }
      playTone("open");
      openDayModal(item);
    });

    gridEl.appendChild(card);
  });
  updateProgress();
}

function markAsOpened(dayNumber) {
  if (!openedDays.includes(dayNumber)) {
    openedDays.push(dayNumber);
    localStorage.setItem(STORAGE_OPENED_KEY, JSON.stringify(openedDays));
    renderGrid();
  }
}

function markAsScratched(dayNumber) {
  if (!scratchedDays.includes(dayNumber)) {
    scratchedDays.push(dayNumber);
    localStorage.setItem(STORAGE_SCRATCHED_KEY, JSON.stringify(scratchedDays));
  }
}

function openDayModal(item) {
  stopCurrentSong();
  markAsOpened(item.day);
  if (item.day === 24) launchConfetti();

  modalDayBadge.textContent = `Día ${item.day} de Diciembre`;
  modalTypeIcon.textContent = item.icon;
  modalTitle.textContent = item.title;
  modalBody.innerHTML = "";

  if (item.type === "letter") {
    modalBody.innerHTML = `<p>${item.text}</p>`;
  } else if (item.type === "song") {
    modalBody.innerHTML = `
      <div class="song-meta">🎤 ${item.artist}</div>
      <p>${item.text}</p>
      <div class="audio-player-box">
        <div class="audio-controls-row">
          <button id="mini-play-btn" class="mini-play-btn" type="button" aria-label="Reproducir">▶</button>
          <span id="audio-time" class="audio-time">0:00 / 0:00</span>
        </div>
        <input id="audio-seek" class="audio-seek" type="range" min="0" max="100" value="0" step="0.1" />
      </div>
    `;

    const miniPlayBtn = document.getElementById("mini-play-btn");
    const audioTimeEl = document.getElementById("audio-time");
    const audioSeekEl = document.getElementById("audio-seek");

    currentSongAudio = new Audio(item.audioSrc);
    currentSongAudio.preload = "metadata";

    const syncAudioUI = () => {
      if (!currentSongAudio) return;
      const cur = currentSongAudio.currentTime || 0;
      const dur = currentSongAudio.duration || 0;
      audioTimeEl.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
      if (dur > 0) {
        audioSeekEl.value = (cur / dur) * 100;
      }
    };

    currentSongAudio.addEventListener("loadedmetadata", syncAudioUI);

    miniPlayBtn.addEventListener("click", () => {
      if (!currentSongAudio) return;
      if (currentSongAudio.paused) {
        syncBgmState(true);
        currentSongAudio.play().then(() => {
          miniPlayBtn.textContent = "⏸";
          audioInterval = setInterval(syncAudioUI, 250);
        }).catch(() => {
          syncBgmState(false);
          showToast("Revisa que el archivo exista en la carpeta audio/");
        });
      } else {
        currentSongAudio.pause();
        miniPlayBtn.textContent = "▶";
        clearInterval(audioInterval);
        syncBgmState(false);
      }
    });

    audioSeekEl.addEventListener("input", () => {
      if (!currentSongAudio || !currentSongAudio.duration) return;
      const targetTime = (audioSeekEl.value / 100) * currentSongAudio.duration;
      currentSongAudio.currentTime = targetTime;
      syncAudioUI();
    });

    currentSongAudio.addEventListener("ended", () => {
      miniPlayBtn.textContent = "↻";
      clearInterval(audioInterval);
      syncAudioUI();
      syncBgmState(false);
    });
  } else if (item.type === "scratch") {
    const waText = encodeURIComponent(
      `¡Hola amor! Acabo de rascar mi sorpresa del Día ${item.day} y quiero canjear mi vale: "${item.prize}" ❤️`
    );
    const waLink = `https://wa.me/${CONFIG.whatsappPhone}?text=${waText}`;
    const alreadyScratched = scratchedDays.includes(item.day);

    modalBody.innerHTML = `
      <p>${item.text}</p>
      <p style="font-size: 0.85rem; color: var(--gold);">✨ Rasca la tarjeta dorada para descubrir tu vale:</p>
      <div class="scratch-wrapper">
        <div class="scratch-prize">${item.prize}</div>
        <canvas id="scratch-canvas" class="${alreadyScratched ? "revealed" : ""}"></canvas>
      </div>
      <a href="${waLink}" target="_blank" rel="noopener" class="action-btn btn-whatsapp">
        💌 Canjear vale por WhatsApp
      </a>
    `;
    if (!alreadyScratched) {
      setTimeout(() => initScratchCard(item.day), 50);
    }
  } else if (item.type === "quiz") {
    modalBody.innerHTML = `
      <p>${item.question}</p>
      <input type="text" id="quiz-answer" class="quiz-input" placeholder="Escribe tu respuesta..." />
      <button id="quiz-submit" class="action-btn btn-quiz">Comprobar respuesta</button>
      <div id="quiz-feedback" class="quiz-secret ${quizSolved ? "" : "hidden"}">${item.secretMessage}</div>
    `;

    document.getElementById("quiz-submit").addEventListener("click", () => {
      const val = document.getElementById("quiz-answer").value.trim().toLowerCase();
      const feedback = document.getElementById("quiz-feedback");
      if (item.acceptedAnswers.some((ans) => val.includes(ans))) {
        feedback.classList.remove("hidden");
        quizSolved = true;
        localStorage.setItem(STORAGE_QUIZ_KEY, JSON.stringify(true));
        playTone("win");
        launchConfetti();
      } else {
        playTone("locked");
        showToast("Casi, casi... ¡piénsalo un segundo más! 😉");
      }
    });
  }

  modalOverlay.classList.remove("hidden");
}

function initScratchCard(dayNumber) {
  const canvas = document.getElementById("scratch-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;

  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, "#d4a24c");
  grad.addColorStop(0.5, "#f5c76b");
  grad.addColorStop(1, "#c79238");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#241322";
  ctx.font = "bold 15px 'Plus Jakarta Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("✨ RASCA AQUÍ ✨", canvas.width / 2, canvas.height / 2 + 5);

  let isDrawing = false;
  let completed = false;

  function checkScratchProgress() {
    if (completed) return;
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    const step = 16;
    for (let i = 3; i < pixels.length; i += 4 * step) {
      if (pixels[i] === 0) transparent++;
    }
    const totalSampled = Math.floor(pixels.length / (4 * step));
    if (transparent / totalSampled > 0.5) {
      completed = true;
      canvas.classList.add("revealed");
      markAsScratched(dayNumber);
      playTone("win");
    }
  }

  function scratch(x, y) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
    checkScratchProgress();
  }

  function getPos(e) {
    const r = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - r.left, y: clientY - r.top };
  }

  canvas.addEventListener("mousedown", (e) => { isDrawing = true; const p = getPos(e); scratch(p.x, p.y); });
  canvas.addEventListener("mousemove", (e) => { if (!isDrawing) return; const p = getPos(e); scratch(p.x, p.y); });
  window.addEventListener("mouseup", () => { isDrawing = false; });

  canvas.addEventListener("touchstart", (e) => { isDrawing = true; const p = getPos(e); scratch(p.x, p.y); }, { passive: true });
  canvas.addEventListener("touchmove", (e) => { if (!isDrawing) return; const p = getPos(e); scratch(p.x, p.y); }, { passive: true });
  window.addEventListener("touchend", () => { isDrawing = false; });
}

function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#f5c76b", "#e86f8c", "#ffffff", "#ff9ebb", "#ffd98e"];
  const pieces = Array.from({ length: 75 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 120,
    w: Math.random() * 8 + 5,
    h: Math.random() * 5 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    vy: Math.random() * 3 + 2,
    vx: (Math.random() - 0.5) * 2.5,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.15
  }));

  let frames = 0;
  function step() {
    frames++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (frames < 140) {
      requestAnimationFrame(step);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  step();
}

closeModalBtn.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});

function initSnow() {
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const flakes = Array.from({ length: 45 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.5 + 1,
    speed: Math.random() * 0.7 + 0.3
  }));

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
    ctx.beginPath();
    flakes.forEach((f) => {
      ctx.moveTo(f.x, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      f.y += f.speed;
      if (f.y > height) {
        f.y = -5;
        f.x = Math.random() * width;
      }
    });
    ctx.fill();
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  draw();
}

if (welcomeScreen && heartBtn) {
  heartBtn.addEventListener("click", () => {
    playTone("win");
    launchConfetti();
    syncBgmState(false);
    welcomeScreen.classList.add("fade-out");
    setTimeout(() => {
      welcomeScreen.remove();
    }, 680);
  });
}

updateBgmButtonUI();
renderGrid();
initSnow();