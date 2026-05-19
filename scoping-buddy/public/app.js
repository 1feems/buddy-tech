const projectSelect = document.querySelector("#projectSelect");
const projectRoot = document.querySelector("#projectRoot");
const intent = document.querySelector("#intent");
const contextFile = document.querySelector("#contextFile");
const loadContext = document.querySelector("#loadContext");
const contextPreview = document.querySelector("#contextPreview");
const scopeButton = document.querySelector("#scopeButton");
const saveButton = document.querySelector("#saveButton");
const copyButton = document.querySelector("#copyButton");
const scopeCard = document.querySelector("#scopeCard");
const saveStatus = document.querySelector("#saveStatus");
const cardList = document.querySelector("#cardList");
const refreshCards = document.querySelector("#refreshCards");
const timerState = document.querySelector("#timerState");
const timerDisplay = document.querySelector("#timerDisplay");
const timerProgress = document.querySelector("#timerProgress");
const startTimer = document.querySelector("#startTimer");
const pauseTimer = document.querySelector("#pauseTimer");
const resetTimer = document.querySelector("#resetTimer");

let currentContext = { file: "", text: "" };
let currentScope = null;
let currentMarkdown = "";
let currentProject = "buddy";
let timer = {
  duration: 0,
  remaining: 0,
  running: false,
  warned: false,
  interval: null
};

async function api(path, options) {
  const separator = path.includes("?") ? "&" : "?";
  const scopedPath = path.startsWith("/api/") ? `${path}${separator}project=${encodeURIComponent(currentProject)}` : path;
  const response = await fetch(scopedPath, {
    headers: { "content-type": "application/json" },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data;
}

async function init() {
  const registry = await api("/api/projects");
  projectSelect.innerHTML = "";
  registry.projects.forEach((project) => {
    const option = document.createElement("option");
    option.value = project.id;
    option.textContent = project.name;
    projectSelect.append(option);
  });
  currentProject = projectSelect.value || "buddy";
  await loadProject();
}

async function loadProject() {
  const project = await api("/api/project");
  projectRoot.textContent = project.root;
  contextFile.innerHTML = '<option value="">No context file</option>';

  project.files.forEach((file) => {
    const option = document.createElement("option");
    option.value = file;
    option.textContent = file;
    contextFile.append(option);
  });

  const autoContext = project.files.find((file) => /^context\.md$/i.test(file))
    || project.files.find((file) => /handoff/i.test(file));
  if (autoContext) {
    contextFile.value = autoContext;
    await readContext();
    intent.value = "Continue from the handoff without overbuilding.";
  }

  await renderCards();
}

function clearActiveScope() {
  currentContext = { file: "", text: "" };
  currentScope = null;
  currentMarkdown = "";
  scopeCard.innerHTML = '<p class="empty">Write what you want to do, then scope it. The output becomes the shared card for Codex, Claude, Hermes, or you.</p>';
  saveStatus.textContent = "Not saved yet";
  saveButton.disabled = true;
  copyButton.disabled = true;
  contextPreview.textContent = "Pick a handoff or notes file if this session should continue from prior work.";
  setTimer(0);
  startTimer.disabled = true;
  resetTimer.disabled = true;
}

async function readContext() {
  const file = contextFile.value;
  if (!file) {
    currentContext = { file: "", text: "" };
    contextPreview.textContent = "No context selected. Scoping Buddy will use only your session intent.";
    return;
  }

  const data = await api(`/api/context?file=${encodeURIComponent(file)}`);
  currentContext = { file: data.file, text: data.text };
  contextPreview.textContent = data.text;
}

function list(items) {
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderScope(scope) {
  scopeCard.innerHTML = `
    <h3>${escapeHtml(scope.title)}</h3>
    <div class="meta">
      <span class="badge">${escapeHtml(scope.status)}</span>
      <span class="badge">${scope.timebox} min</span>
    </div>
    <div class="scope-section">
      <h4>Goal</h4>
      <p>${escapeHtml(scope.goal)}</p>
    </div>
    <div class="scope-section">
      <h4>Do</h4>
      ${list(scope.actions)}
    </div>
    <div class="scope-section">
      <h4>Done Enough</h4>
      <p>${escapeHtml(scope.doneEnough)}</p>
    </div>
    <div class="scope-section">
      <h4>Out Of Scope</h4>
      ${list(scope.outOfScope)}
    </div>
    <div class="scope-section">
      <h4>Agent Prompt</h4>
      <p>Read this card. Confirm the scope and timebox. Work only the listed actions. If I drift, point back to the out-of-scope list.</p>
    </div>
  `;
  setTimer(scope.timebox * 60);
}

async function scopeSession() {
  if (!intent.value.trim()) {
    intent.focus();
    return;
  }

  if (contextFile.value && !currentContext.text) {
    await readContext();
  }

  const data = await api("/api/scope", {
    method: "POST",
    body: JSON.stringify({
      intent: intent.value,
      contextFile: currentContext.file,
      contextText: currentContext.text
    })
  });

  currentScope = data.scope;
  currentMarkdown = data.markdown;
  renderScope(currentScope);
  saveButton.disabled = false;
  copyButton.disabled = false;
  saveStatus.textContent = "Not saved yet";
}

async function saveCard() {
  if (!currentScope) return;
  const data = await api("/api/cards", {
    method: "POST",
    body: JSON.stringify({ scope: currentScope })
  });
  currentMarkdown = data.markdown;
  saveStatus.textContent = `Saved ${data.fileName}`;
  await renderCards();
}

async function copyPrompt() {
  if (!currentMarkdown) return;
  await navigator.clipboard.writeText(currentMarkdown);
  copyButton.textContent = "Copied";
  setTimeout(() => {
    copyButton.textContent = "Copy prompt";
  }, 1200);
}

async function renderCards() {
  const data = await api("/api/cards");
  cardList.innerHTML = "";

  if (!data.cards.length) {
    const item = document.createElement("li");
    item.innerHTML = "<span>No cards yet. Save your first scope card to create the shared board.</span>";
    cardList.append(item);
    return;
  }

  data.cards.forEach((card) => {
    const item = document.createElement("li");
    item.innerHTML = `
      <strong>${escapeHtml(card.title)}</strong>
      <span>${escapeHtml(card.status)} · ${escapeHtml(card.timebox)} · ${escapeHtml(card.fileName)}</span>
    `;
    cardList.append(item);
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
  startTimer.disabled = false;
  pauseTimer.disabled = true;
  resetTimer.disabled = false;
  pauseTimer.textContent = "Pause";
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

async function beginTimer() {
  if (!timer.duration) return;
  if ("Notification" in window && Notification.permission === "default") {
    await Notification.requestPermission();
  }
  timer.running = true;
  startTimer.disabled = true;
  pauseTimer.disabled = false;
  document.body.classList.remove("timer-done");
  timer.interval = setInterval(() => {
    if (!timer.running) return;
    timer.remaining = Math.max(0, timer.remaining - 1);

    if (!timer.warned && timer.remaining <= 60 && timer.remaining > 0) {
      timer.warned = true;
      document.body.classList.add("timer-warn");
      sendNotice("Almost up", "One minute left. Stop at the card, not the whole universe.");
    }

    if (timer.remaining === 0) {
      timer.running = false;
      clearInterval(timer.interval);
      document.body.classList.remove("timer-warn");
      document.body.classList.add("timer-done");
      startTimer.disabled = false;
      pauseTimer.disabled = true;
      sendNotice("Timebox done", "Write what changed and the next tiny step.");
    }

    drawTimer();
  }, 1000);
  drawTimer();
}

function toggleTimer() {
  timer.running = !timer.running;
  pauseTimer.textContent = timer.running ? "Pause" : "Resume";
  startTimer.disabled = timer.running;
  drawTimer();
}

function restartTimer() {
  setTimer(timer.duration || (currentScope ? currentScope.timebox * 60 : 0));
}

loadContext.addEventListener("click", readContext);
contextFile.addEventListener("change", readContext);
scopeButton.addEventListener("click", scopeSession);
saveButton.addEventListener("click", saveCard);
copyButton.addEventListener("click", copyPrompt);
refreshCards.addEventListener("click", renderCards);
startTimer.addEventListener("click", beginTimer);
pauseTimer.addEventListener("click", toggleTimer);
resetTimer.addEventListener("click", restartTimer);
projectSelect.addEventListener("change", async () => {
  currentProject = projectSelect.value;
  clearActiveScope();
  await loadProject();
});

init().catch((error) => {
  scopeCard.innerHTML = `<p class="empty">${escapeHtml(error.message)}</p>`;
});
