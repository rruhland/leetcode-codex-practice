function difficultyClass(difficulty) {
  return difficulty.toLowerCase();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function renderHelpDescriptor(elements, mode) {
  elements.helpDescriptor.textContent = `${mode.label} help: ${mode.description.replace(
    `${mode.label} help: `,
    ""
  )}`;
}

export function renderCoachHistory(elements, messages) {
  elements.coachHistory.innerHTML = "";
  messages.forEach((message) => appendCoachMessage(elements, message));
}

export function appendCoachMessage(elements, message) {
  const item = document.createElement("div");
  item.className = "coach-message";
  item.textContent = message;
  elements.coachHistory.appendChild(item);
}

export function renderProblem(elements, problem, language) {
  elements.problemTitle.textContent = problem.title;
  elements.problemBadge.textContent = problem.key === "custom" ? "Custom" : `#${problem.key}`;
  elements.problemBadge.className = "badge";
  elements.problemDifficulty.textContent = problem.difficulty;
  elements.problemDifficulty.className = `difficulty ${difficultyClass(problem.difficulty)}`;
  elements.problemTags.textContent = problem.tags.join(" • ");
  elements.problemDescription.innerHTML = problem.description;
}

export function renderSessionNotes(elements, notes) {
  elements.sessionNotes.innerHTML = "";
  notes.forEach((note) => {
    const item = document.createElement("li");
    item.textContent = note;
    elements.sessionNotes.appendChild(item);
  });
}

export function renderStatus(elements, message) {
  elements.importStatus.textContent = message;
}

export function renderTestOutput(elements, output) {
  elements.testOutput.textContent = output;
}

export function renderCustomTests(elements, customTests) {
  elements.customTestList.innerHTML = "";

  if (!customTests.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No custom test cases yet. Add one to shape your own practice loop.";
    elements.customTestList.appendChild(empty);
    return;
  }

  customTests.forEach((testCase, index) => {
    const item = document.createElement("div");
    item.className = "custom-test-item";

    item.innerHTML = `
      <div class="custom-test-head">
        <span class="custom-test-title">${escapeHtml(testCase.label || `Custom Case ${index + 1}`)}</span>
        <span class="test-chip">Expected manually</span>
      </div>
      <div class="custom-test-body">
        <div>
          <span class="output-label">Input</span>
          <pre>${escapeHtml(testCase.input)}</pre>
        </div>
        <div>
          <span class="output-label">Expected</span>
          <pre>${escapeHtml(testCase.expected)}</pre>
        </div>
      </div>
    `;

    elements.customTestList.appendChild(item);
  });
}

export function renderRunHistory(elements, runHistory) {
  elements.runHistory.innerHTML = "";

  if (!runHistory.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No runs yet. Test results will accumulate here.";
    elements.runHistory.appendChild(empty);
    return;
  }

  [...runHistory].reverse().forEach((run, index) => {
    const item = document.createElement("div");
    item.className = "run-history-item";

    item.innerHTML = `
      <div class="run-history-head">
        <span class="run-history-title">Run ${runHistory.length - index}</span>
        <span class="test-chip">${escapeHtml(run.at)}</span>
      </div>
      <div class="run-history-body">
        <div>${escapeHtml(run.summary)}</div>
        <pre>${escapeHtml(run.output)}</pre>
      </div>
    `;

    elements.runHistory.appendChild(item);
  });
}
