import { importProblem } from "../core/problemImporter.js";

export function importProblemFromRequest(payload = {}) {
  return importProblem({
    query: typeof payload.query === "string" ? payload.query : "",
    pastedText: typeof payload.pastedText === "string" ? payload.pastedText : ""
  });
}
