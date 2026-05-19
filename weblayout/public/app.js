const SUPABASE_URL = "https://sjpocroqycxdcwunuxch.supabase.co";
const SUPABASE_KEY = "sb_publishable_wQiZcW0nuUFXNqdXKokVdA_FDmCiW0W";

const RUST_LESSONS = ["Lesson 1","Lesson 2","Lesson 3","Lesson 4","Lesson 5","Lesson 6","Lesson 7","Lesson 8","Lesson 9","Lesson 10","Lesson 11","Lesson 12","Lesson 13","Lesson 14","Lesson 15","Lesson 16","General"];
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
      transcript_status: "Not Pulled",
    });
  });
  return rows;
}

async function submit() {
  const rows = collectRows();
  const msgEl = document.getElementById("copyMsg");

  if (!rows.length) {
    setMsg(msgEl, "Add at least one URL first.", "error");
    return;
  }

  setMsg(msgEl, `Saving ${rows.length} link${rows.length === 1 ? "" : "s"}…`, "");

  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/sources`, {
      method: "POST",
      headers: {
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        "Prefer": "return=minimal",
      },
      body: JSON.stringify(rows),
    });

    if (!res.ok) {
      const err = await res.text();
      setMsg(msgEl, `Error ${res.status}: ${err}`, "error");
      return;
    }

    setMsg(msgEl, `✓ ${rows.length} link${rows.length === 1 ? "" : "s"} saved to Supabase.`, "");
    clearSubmittedRows();
  } catch (e) {
    setMsg(msgEl, `Network error: ${e.message}`, "error");
  }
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

// Events
document.getElementById("tableBody").addEventListener("click", e => {
  const btn = e.target.closest("[data-del]");
  if (!btn) return;
  document.querySelector(`tr[data-id="${btn.dataset.del}"]`)?.remove();
  updateRowCount();
});

["addRowBtn","addRowBtn2"].forEach(id => document.getElementById(id).addEventListener("click", addRow));
["copyBtn","copyBtn2"].forEach(id => document.getElementById(id).addEventListener("click", submit));

// Start with 5 rows
for (let i = 0; i < 5; i++) addRow();
