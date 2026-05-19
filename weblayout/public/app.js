const RUST_LESSONS = ["Lesson 1","Lesson 2","Lesson 3","Lesson 4","Lesson 5","Lesson 6","Lesson 7","Lesson 8","Lesson 9","Lesson 10","Lesson 11","Lesson 12","Lesson 13","Lesson 14","Lesson 15","Lesson 16","General"];
const TYPES        = ["YouTube Video","Article","X Post","PDF"];
const COURSES      = ["Rust + Solana","AI Tooling"];
const CONTENT_OPTS = ["Lesson Plan","Explainer","Exercise","Term Library"];

let rowCount = 0;

function options(arr, blank = true) {
  const blankOpt = blank ? `<option value="">—</option>` : "";
  return blankOpt + arr.map(v => `<option value="${v}">${v}</option>`).join("");
}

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
    const course = row.querySelector("[data-field='course']").value;
    rows.push({
      url,
      title:    row.querySelector("[data-field='title']").value.trim(),
      type:     row.querySelector("[data-field='type']").value,
      course,
      lesson:   row.querySelector("[data-field='lesson']").value,
      whatIsIt: row.querySelector("[data-field='whatIsIt']").value.trim(),
      content:  Array.from(row.querySelectorAll("[data-field='content']:checked")).map(el => el.value),
      notes:    row.querySelector("[data-field='notes']").value.trim(),
    });
  });
  return rows;
}

function submit() {
  const rows = collectRows();
  const msgEl = document.getElementById("copyMsg");
  const output = document.getElementById("submitOutput");
  const textarea = document.getElementById("outputText");

  if (!rows.length) {
    msgEl.textContent = "Add at least one URL first.";
    msgEl.className = "copy-msg error";
    setTimeout(() => (msgEl.textContent = ""), 2500);
    return;
  }

  const payload = rows.map(r => ({
    url:      r.url,
    title:    r.title || "",
    type:     r.type,
    course:   r.course,
    lesson:   r.lesson,
    whatIsIt: r.whatIsIt,
    content:  r.content,
    notes:    r.notes,
  }));

  const text =
`Process these links and add them to the right Notion source table using MCP:

${JSON.stringify(payload, null, 2)}

Rules:
- course "Rust + Solana" → Rust + Solana Sources (collection://7d74cab6-5b22-4792-9144-b35cc1ffd59a)
- course "AI Tooling"    → AI Tooling Sources    (collection://573e2191-5445-41d1-a07f-213aad6fa6ee)
- Set Status = "Unread" for all new rows
- Use url as Title if title is blank
- Map fields: url→URL, type→Type, whatIsIt→"What is it", content→Content, lesson→Lesson, topic→Topic, tool→Tool, notes→Notes`;

  textarea.value = text;
  output.classList.add("visible");
  textarea.select();

  navigator.clipboard.writeText(text).then(() => {
    msgEl.textContent = `${rows.length} link${rows.length === 1 ? "" : "s"} ready — copied and shown below.`;
    msgEl.className = "copy-msg";
  }).catch(() => {
    msgEl.textContent = `${rows.length} link${rows.length === 1 ? "" : "s"} ready — select all and copy below.`;
    msgEl.className = "copy-msg";
  });

  output.scrollIntoView({ behavior: "smooth", block: "nearest" });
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
