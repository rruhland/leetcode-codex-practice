import test from "node:test";
import assert from "node:assert/strict";
import { importProblemFromRequest } from "../server/importService.js";

test("imports a known problem through the backend service wrapper", () => {
  const result = importProblemFromRequest({ query: "Two Sum", pastedText: "" });

  assert.equal(result.ok, true);
  assert.equal(result.problem.title, "Two Sum");
});

test("creates a custom problem when the backend service receives pasted text", () => {
  const result = importProblemFromRequest({
    query: "unknown-problem",
    pastedText: "Solve this custom graph problem"
  });

  assert.equal(result.ok, true);
  assert.equal(result.problem.key, "custom");
});
