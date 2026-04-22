import { getElements } from "./dom.js";
import {
  renderCoachHistory,
  renderCustomTests,
  renderHelpDescriptor,
  renderProblem,
  renderRunHistory,
  renderSessionNotes,
  renderStatus,
  renderTestOutput
} from "./render.js";
import { createEditor } from "./editor.js";
import { describeHelpLevel, getHintForLevel } from "../core/helpLevels.js";
import { requestProblemImport } from "./importApi.js";
import { createInitialState } from "../core/sessionState.js";
import {
  addCustomTest,
  createPracticeSession,
  formatMockTests,
  recordCodeDraft,
  recordHint,
  recordTestRun,
  resetSessionCode,
  updateSessionHelpLevel,
  updateSessionLanguage
} from "../core/practiceSession.js";
import { loadPersistedSession, savePersistedSession } from "./storage.js";

export function createApp() {
  const elements = getElements();
  const state = loadPersistedSession() || createInitialState();
  const editor = createEditor(elements);

  function persistState() {
    savePersistedSession(state);
  }

  function syncHelpDescriptor() {
    renderHelpDescriptor(elements, describeHelpLevel(state.session.helpLevel));
  }

  function syncCoachHistory() {
    renderCoachHistory(elements, state.session.coachHistory);
  }

  function syncSessionPanels() {
    renderSessionNotes(elements, state.session.notes);
    renderTestOutput(elements, state.session.testOutput);
    renderCustomTests(elements, state.session.customTests);
    renderRunHistory(elements, state.session.runHistory);
  }

  function loadProblem(problem) {
    state.currentProblem = problem;
    state.session = createPracticeSession(problem, {
      language: state.session.language,
      query: state.importQuery,
      pastedProblemText: state.pastedProblemText
    });

    renderProblem(elements, problem, state.session.language);
    editor.setLanguage(state.session.language);
    editor.setValue(state.session.codeDraft);
    syncSessionPanels();
    syncCoachHistory();
    persistState();
  }

  async function handleImport() {
    state.session.language = elements.languageSelect.value;
    state.importQuery = elements.query.value;
    state.pastedProblemText = elements.paste.value;

    try {
      renderStatus(elements, "Importing problem through the backend service...");
      const result = await requestProblemImport({
        query: elements.query.value,
        pastedText: elements.paste.value
      });

      renderStatus(elements, result.status);

      if (!result.ok) {
        persistState();
        return;
      }

      loadProblem(result.problem);
    } catch (error) {
      renderStatus(
        elements,
        error instanceof Error ? error.message : "Problem import failed."
      );
      persistState();
    }
  }

  function handleLanguageChange(event) {
    const nextLanguage = event.target.value;
    state.session.language = nextLanguage;

    if (!state.currentProblem) {
      persistState();
      return;
    }

    state.session = updateSessionLanguage(state.session, nextLanguage, state.currentProblem);
    editor.setLanguage(state.session.language);
    editor.setValue(state.session.codeDraft);
    syncSessionPanels();
    syncCoachHistory();
    persistState();
  }

  function handleHelpLevelChange(event) {
    const helpLevel = Number(event.target.value);
    state.session = updateSessionHelpLevel(
      state.session,
      helpLevel,
      describeHelpLevel(helpLevel).label
    );
    syncHelpDescriptor();
    syncCoachHistory();
    persistState();
  }

  function handleNextHint() {
    const hint = getHintForLevel(
      state.currentProblem,
      state.session.helpLevel,
      state.session.hintIndex
    );
    state.session = recordHint(state.session, hint);
    syncCoachHistory();
    persistState();
  }

  function handleRunTests() {
    if (!state.currentProblem) {
      state.session = recordTestRun(
        state.session,
        "Import a problem first.",
        "Tests could not run because no problem is loaded."
      );
      syncSessionPanels();
      syncCoachHistory();
      persistState();
      return;
    }

    const bundledSection = [
      "Bundled cases",
      formatMockTests(state.currentProblem)
    ].join("\n");

    const customSection = state.session.customTests.length
      ? [
          "Custom cases",
          ...state.session.customTests.map(
            (testCase, index) =>
              `INFO  ${testCase.label || `Custom Case ${index + 1}`}\nInput: ${testCase.input}\nExpected: ${testCase.expected}`
          )
        ].join("\n\n")
      : "Custom cases\nNo custom cases added.";

    const output = `${bundledSection}\n\n${customSection}`;
    const summary =
      state.session.customTests.length > 0
        ? `Tests ran with ${state.session.customTests.length} custom case(s) queued for manual comparison.`
        : state.session.helpLevel >= 2
          ? "Test output is ready. If one case failed, compare your branching logic against the examples and constraints."
          : "Tests ran. Review the output and decide what to inspect next.";

    state.session = recordTestRun(state.session, output, summary);
    syncSessionPanels();
    syncCoachHistory();
    persistState();
  }

  function handleResetCode() {
    if (!state.currentProblem) {
      return;
    }

    state.session = resetSessionCode(state.session, state.currentProblem);
    editor.setValue(state.session.codeDraft);
    syncCoachHistory();
    persistState();
  }

  function handleCodeInput(value) {
    state.session = recordCodeDraft(state.session, value);
    persistState();
  }

  function handleAddCustomTest() {
    const label = elements.customTestLabel.value.trim();
    const input = elements.customTestInput.value.trim();
    const expected = elements.customTestExpected.value.trim();

    if (!input || !expected) {
      renderStatus(elements, "Add both a custom input and expected result before saving the test case.");
      return;
    }

    state.session = addCustomTest(state.session, { label, input, expected });
    syncSessionPanels();
    syncCoachHistory();
    persistState();

    elements.customTestLabel.value = "";
    elements.customTestInput.value = "";
    elements.customTestExpected.value = "";
    renderStatus(elements, "Custom test case added to this practice session.");
  }

  elements.importButton.addEventListener("click", handleImport);
  elements.loadSampleButton.addEventListener("click", () => {
    elements.query.value = "1";
    elements.paste.value = "";
    elements.languageSelect.value = "javascript";
    handleImport();
  });
  elements.languageSelect.addEventListener("change", handleLanguageChange);
  elements.helpLevel.addEventListener("input", handleHelpLevelChange);
  elements.nextHintButton.addEventListener("click", handleNextHint);
  elements.runTestsButton.addEventListener("click", handleRunTests);
  elements.resetCodeButton.addEventListener("click", handleResetCode);
  elements.addCustomTestButton.addEventListener("click", handleAddCustomTest);
  editor.onChange(handleCodeInput);

  elements.languageSelect.value = state.session.language;
  elements.helpLevel.value = String(state.session.helpLevel);
  elements.query.value = state.importQuery;
  elements.paste.value = state.pastedProblemText;
  editor.setLanguage(state.session.language);

  syncHelpDescriptor();
  syncSessionPanels();
  syncCoachHistory();

  if (state.currentProblem) {
    renderProblem(elements, state.currentProblem, state.session.language);
    editor.setValue(state.session.codeDraft || state.currentProblem.starterCode[state.session.language]);
    renderStatus(elements, "Restored your last practice session from local storage.");
  } else {
    editor.setValue(state.session.codeDraft);
  }

  persistState();
}
