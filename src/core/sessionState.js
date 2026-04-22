import { createEmptySession } from "./practiceSession.js";

export function createInitialState() {
  return {
    currentProblem: null,
    importQuery: "",
    pastedProblemText: "",
    session: createEmptySession()
  };
}
