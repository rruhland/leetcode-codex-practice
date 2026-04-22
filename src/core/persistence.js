import { mergePracticeSession } from "./practiceSession.js";
import { createInitialState } from "./sessionState.js";

export const STORAGE_KEY = "leetcode-codex-practice.session";

function isNonNegativeInteger(value) {
  return Number.isInteger(value) && value >= 0;
}

export function createPersistedSnapshot(state) {
  return {
    currentProblem: state.currentProblem,
    importQuery: state.importQuery,
    pastedProblemText: state.pastedProblemText,
    session: state.session
  };
}

export function mergePersistedState(snapshot) {
  const initialState = createInitialState();

  if (!snapshot || typeof snapshot !== "object") {
    return initialState;
  }

  return {
    currentProblem:
      snapshot.currentProblem && typeof snapshot.currentProblem === "object"
        ? snapshot.currentProblem
        : initialState.currentProblem,
    importQuery: typeof snapshot.importQuery === "string" ? snapshot.importQuery : initialState.importQuery,
    pastedProblemText:
      typeof snapshot.pastedProblemText === "string"
        ? snapshot.pastedProblemText
        : initialState.pastedProblemText,
    session: mergePracticeSession(snapshot.session)
  };
}
