const scopeCard = document.querySelector("#scopeCard");
const timerFace = document.querySelector("#timerFace");
const timerState = document.querySelector("#timerState");
const timerDisplay = document.querySelector("#timerDisplay");
const timerProgress = document.querySelector("#timerProgress");
const analogClock = document.querySelector(".analog-clock");

let currentScope = null;
let timer = {
  duration: 0,
  remaining: 0,
  running: false,
  warned: false,
  interval: null
};

async function api(path, options) {
  const response = await fetch(path, {
    headers: { "content-type": "application/json" },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function list(items) {
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function renderScope(scope) {
  scopeCard.innerHTML = `
    <p class="paper-label">Current Scope</p>
    <h3>${escapeHtml(scope.title)}<span class="caret">|</span></h3>
    <div class="meta">
      <span class="badge">${escapeHtml(scope.status)}</span>
      <span class="badge">${scope.timebox} min</span>
      ${scope.context.length ? `<span class="badge">from ${escapeHtml(scope.context[0])}</span>` : ""}
    </div>
    <div class="scope-section">
      <h4>You asked for</h4>
      <p>${escapeHtml(scope.goal)}</p>
    </div>
    <div class="scope-section">
      <h4>Do</h4>
      <ol class="typed-list">${scope.actions.map((item, index) => `<li><button class="checkbox" type="button" aria-label="Mark step ${index + 1} done"></button><span>${escapeHtml(item)}</span></li>`).join("")}</ol>
    </div>
    <div class="scope-section">
      <h4>Stop when</h4>
      <p>${escapeHtml(scope.doneEnough)}</p>
    </div>
    <div class="scope-section">
      <h4>Do not drift into</h4>
      ${list(scope.outOfScope)}
    </div>
  `;

  scopeCard.querySelectorAll(".checkbox").forEach((checkbox) => {
    checkbox.addEventListener("click", () => {
      checkbox.closest("li").classList.toggle("done");
    });
  });
}

function setTimer(seconds) {
  clearInterval(timer.interval);
  timer = {
    duration: seconds,
    remaining: seconds,
    running: false,
    warned: false,
    interval: null
  };
  document.body.classList.remove("timer-warn", "timer-done");
  drawTimer();
}

function formatClock(seconds) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${secs}`;
}

function drawTimer() {
  timerDisplay.textContent = formatClock(timer.remaining);
  const elapsed = timer.duration - timer.remaining;
  const progress = timer.duration ? Math.min(100, Math.max(0, (elapsed / timer.duration) * 100)) : 0;
  timerProgress.style.width = `${progress}%`;
  timerState.textContent = timer.running ? "Running" : timer.remaining === 0 ? "Done" : "Idle";

  const elapsedRatio = timer.duration ? elapsed / timer.duration : 0;
  const seconds = timer.remaining % 60;
  analogClock.style.setProperty("--hour-angle", `${elapsedRatio * 360}deg`);
  analogClock.style.setProperty("--minute-angle", `${elapsedRatio * 360}deg`);
  analogClock.style.setProperty("--second-angle", `${seconds * 6}deg`);
}

function chime() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  const audio = new AudioContext();
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.frequency.value = 740;
  gain.gain.setValueAtTime(0.001, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.14, audio.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.45);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.start();
  oscillator.stop(audio.currentTime + 0.5);
}

function sendNotice(title, body) {
  chime();
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification(title, { body });
  }
}

async function startTimer() {
  if (!timer.duration || timer.running) return;
  if ("Notification" in window && Notification.permission === "default") {
    await Notification.requestPermission();
  }
  timer.running = true;
  document.body.classList.remove("timer-done");
  timer.interval = setInterval(() => {
    if (!timer.running) return;
    timer.remaining = Math.max(0, timer.remaining - 1);

    if (!timer.warned && timer.remaining <= 60 && timer.remaining > 0) {
      timer.warned = true;
      document.body.classList.add("timer-warn");
      sendNotice("Almost up", "One minute left. Stop at the scoped paper.");
    }

    if (timer.remaining === 0) {
      timer.running = false;
      clearInterval(timer.interval);
      document.body.classList.remove("timer-warn");
      document.body.classList.add("timer-done");
      sendNotice("Timebox done", "Stop, note what changed, and choose the next tiny step.");
    }

    drawTimer();
  }, 1000);
  drawTimer();
}

function pauseTimer() {
  timer.running = false;
  drawTimer();
}

function toggleTimer() {
  if (!timer.duration) return;
  if (timer.remaining === 0) {
    setTimer(currentScope ? currentScope.timebox * 60 : 0);
    return;
  }
  if (timer.running) pauseTimer();
  else startTimer();
}

async function loadCurrentScope() {
  const data = await api("/api/current-scope?project=buddy");
  if (!data.scope) {
    scopeCard.innerHTML = '<p class="empty">Activate Scoping Buddy in chat.</p>';
    setTimer(0);
    return;
  }
  currentScope = data.scope;
  renderScope(currentScope);
  setTimer(currentScope.timebox * 60);
}

timerFace.addEventListener("click", toggleTimer);
timerFace.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    toggleTimer();
  }
});

loadCurrentScope().catch((error) => {
  scopeCard.innerHTML = `<p class="empty">${escapeHtml(error.message)}</p>`;
});
