const API_URL = "http://127.0.0.1:4322/api/sources";

const RUST_LESSONS = ["Lesson 1","Lesson 2","Lesson 3","Lesson 4","Lesson 5","Lesson 6","Lesson 7","Lesson 8","Lesson 9","Lesson 10","Lesson 11","Lesson 12","Lesson 13","Lesson 14","Lesson 15","Lesson 16","Lesson 17","General"];
const TYPES        = ["YouTube Video","Article","X Post","PDF"];
const COURSES      = ["Rust + Solana","AI Tooling"];
const CONTENT_OPTS = ["Lesson Plan","Explainer","Exercise","Term Library"];

let rowCount = 0;

function makeRow(id) {
  return `
  <tr data-id="${id}">
    <td class="col-url"><input type="url" placeholder="https://..." autocomplete="off" data-field="url"></td>
    <td class="col-title"><input type="text" placeholder="optional" data-field="title"></td>
    <td class="col-type">
      <select data-field="type"><option value="">—</option>${TYPES.map(v=>`<option>${v}</option>`).join("")}</select>
    </td>
    <td class="col-course">
      <select data-field="course" class="course-sel"><option value="">—</option>${COURSES.map(v=>`<option>${v}</option>`).join("")}</select>
    </td>
    <td class="col-lesson">
      <select data-field="lesson"><option value="">—</option>${RUST_LESSONS.map(v=>`<option>${v}</option>`).join("")}</select>
    </td>
    <td class="col-what"><input type="text" placeholder="one line description" data-field="whatIsIt"></td>
    <td class="col-content">
      <div class="content-checks">
        ${CONTENT_OPTS.map(c => `<label><input type="checkbox" value="${c}" data-field="content"> ${c}</label>`).join("")}
      </div>
    </td>
    <td class="col-notes"><input type="text" placeholder="optional" data-field="notes"></td>
    <td class="col-del"><button class="del-btn" data-del="${id}" title="Remove row">×</button></td>
  </tr>`;
}

function addRow() {
  const id = ++rowCount;
  document.getElementById("tableBody").insertAdjacentHTML("beforeend", makeRow(id));
  updateRowCount();
}

function updateRowCount() {
  const n = document.getElementById("tableBody").querySelectorAll("tr").length;
  document.getElementById("rowCount").textContent = `${n} row${n === 1 ? "" : "s"}`;
}

function collectRows() {
  const rows = [];
  document.getElementById("tableBody").querySelectorAll("tr").forEach(row => {
    const url = row.querySelector("[data-field='url']").value.trim();
    if (!url) return;
    rows.push({
      url,
      title:         row.querySelector("[data-field='title']").value.trim() || null,
      type:          row.querySelector("[data-field='type']").value || null,
      course:        row.querySelector("[data-field='course']").value || null,
      lesson:        row.querySelector("[data-field='lesson']").value || null,
      what_is_it:    row.querySelector("[data-field='whatIsIt']").value.trim() || null,
      content_tags:  Array.from(row.querySelectorAll("[data-field='content']:checked")).map(el => el.value),
      notes:         row.querySelector("[data-field='notes']").value.trim() || null,
      transcript_status: row.querySelector("[data-field='type']").value === "YouTube Video" ? "Not Pulled" : "N/A",
    });
  });
  return rows;
}

function showReview() {
  const rows = collectRows();
  const msgEl = document.getElementById("copyMsg");
  if (!rows.length) { setMsg(msgEl, "Add at least one URL first.", "error"); return; }

  document.getElementById("reviewCount").textContent = `${rows.length} row${rows.length !== 1 ? "s" : ""}`;
  document.getElementById("reviewBody").innerHTML = rows.map((s, i) => `
    <tr>
      <td class="num">${i + 1}</td>
      <td class="src-title">${s.title || '<span class="empty">—</span>'}</td>
      <td class="src-url">${s.url ? `<a href="${s.url}" target="_blank">${s.url.replace(/https?:\/\/(www\.)?/, "")}</a>` : "—"}</td>
      <td>${s.course || "—"}</td>
      <td>${s.lesson || "—"}</td>
      <td class="src-what">${s.what_is_it || '<span class="empty">—</span>'}</td>
      <td>${s.notes || '<span class="empty">—</span>'}</td>
    </tr>`).join("");

  document.querySelector(".table-wrap").style.display = "none";
  document.querySelector(".footer-bar").style.display = "none";
  document.getElementById("reviewPanel").classList.remove("hidden");
}

async function submit() {
  const rows = collectRows();
  const msgEl = document.getElementById("copyMsg");
  setMsg(msgEl, `Saving ${rows.length} link${rows.length === 1 ? "" : "s"}…`, "");
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(rows),
    });
    if (!res.ok) { setMsg(msgEl, `Error ${res.status}`, "error"); return; }
    setMsg(msgEl, `✓ ${rows.length} link${rows.length === 1 ? "" : "s"} saved.`, "");
    clearSubmittedRows();
    document.querySelector(".table-wrap").style.display = "";
    document.querySelector(".footer-bar").style.display = "";
    document.getElementById("reviewPanel").classList.add("hidden");
    loadSources();
  } catch (e) {
    setMsg(msgEl, `Network error: ${e.message}`, "error");
  }
}

function editBack() {
  document.querySelector(".table-wrap").style.display = "";
  document.querySelector(".footer-bar").style.display = "";
  document.getElementById("reviewPanel").classList.add("hidden");
}

function setMsg(el, text, cls) {
  el.textContent = text;
  el.className = "copy-msg" + (cls ? " " + cls : "");
  if (cls === "" && text.startsWith("✓")) {
    setTimeout(() => (el.textContent = ""), 4000);
  }
  if (cls === "error") {
    setTimeout(() => (el.textContent = ""), 5000);
  }
}

function clearSubmittedRows() {
  document.getElementById("tableBody").innerHTML = "";
  rowCount = 0;
  for (let i = 0; i < 3; i++) addRow();
}

// Auto-fetch YouTube title on URL paste
document.getElementById("tableBody").addEventListener("change", async e => {
  const input = e.target.closest("[data-field='url']");
  if (!input) return;
  const url = input.value.trim();
  if (!url.includes("youtube.com") && !url.includes("youtu.be")) return;
  const row = input.closest("tr");
  const titleInput = row.querySelector("[data-field='title']");
  const typeSelect = row.querySelector("[data-field='type']");
  if (titleInput.value.trim()) return; // don't overwrite if already filled
  titleInput.placeholder = "fetching…";
  try {
    const res = await fetch(`/api/youtube-meta?url=${encodeURIComponent(url)}`);
    const data = await res.json();
    if (data.title) {
      titleInput.value = data.title;
      if (typeSelect) typeSelect.value = "YouTube Video";
      const whatInput = row.querySelector("[data-field='whatIsIt']");
      if (whatInput && !whatInput.value.trim() && data.description) {
        whatInput.value = data.description.slice(0, 120);
      }
    }
  } catch {}
  titleInput.placeholder = "optional";
});

// Events
document.getElementById("tableBody").addEventListener("click", e => {
  const btn = e.target.closest("[data-del]");
  if (!btn) return;
  document.querySelector(`tr[data-id="${btn.dataset.del}"]`)?.remove();
  updateRowCount();
});

["addRowBtn","addRowBtn2"].forEach(id => document.getElementById(id).addEventListener("click", addRow));
document.getElementById("reviewBtn").addEventListener("click", showReview);
document.getElementById("submitBtn").addEventListener("click", submit);
document.getElementById("editBtn").addEventListener("click", editBack);

// DB status indicator
async function checkStatus() {
  try {
    const res = await fetch("/api/status");
    const { supabase, mode } = await res.json();
    const el = document.getElementById("dbStatus");
    el.textContent = supabase ? "● Supabase" : "● CSV";
    el.className = "db-status " + (supabase ? "live" : "offline");
  } catch {}
}

// Sources table
async function loadSources() {
  try {
    const res = await fetch("/api/sources");
    const { sources, mode } = await res.json();
    const tbody = document.getElementById("sourcesBody");
    const count = document.getElementById("sourceCount");
    if (!sources.length) {
      tbody.innerHTML = `<tr><td colspan="8" class="empty-row">No sources yet.</td></tr>`;
      count.textContent = "";
      return;
    }
    count.textContent = `(${sources.length})`;
    tbody.innerHTML = sources.map((s, i) => `
      <tr data-id="${s.id || ""}">
        <td class="num">${i + 1}</td>
        <td class="src-title">${s.title || '<span class="empty">—</span>'}</td>
        <td class="src-url">${s.url ? `<a href="${s.url}" target="_blank">${s.url.replace(/https?:\/\/(www\.)?/, "")}</a>` : "—"}</td>
        <td>${s.course || "—"}</td>
        <td>${s.lesson || "—"}</td>
        <td class="src-what">${s.what_is_it || '<span class="empty">—</span>'}</td>
        <td><span class="badge ${s.transcript_status === "Pulled" ? "pulled" : s.transcript_status === "Failed" ? "failed" : "not-pulled"}">${s.transcript_status || "Not Pulled"}</span></td>
        <td>${s.id && !s.id.startsWith("csv-") ? `<button class="del-btn" data-del-id="${s.id}" title="Delete">×</button>` : ""}</td>
      </tr>`).join("");
  } catch {}
}

document.getElementById("sourcesBody").addEventListener("click", async e => {
  const btn = e.target.closest("[data-del-id]");
  if (!btn) return;
  const id = btn.dataset.delId;
  if (!confirm("Delete this source?")) return;
  try {
    await fetch(`/api/sources/${id}`, { method: "DELETE" });
    loadSources();
  } catch {}
});

document.getElementById("refreshBtn").addEventListener("click", loadSources);

// Start with 5 rows
for (let i = 0; i < 5; i++) addRow();
checkStatus();
loadSources();
