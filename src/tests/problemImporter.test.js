import test from "node:test";
import assert from "node:assert/strict";
import {
  createCustomProblem,
  findProblem,
  importProblem
} from "../core/problemImporter.js";

test("finds a bundled problem by title or number", () => {
  assert.equal(findProblem("1").title, "Two Sum");
  assert.equal(findProblem("Valid Parentheses").key, "20");
});

test("creates a custom problem from pasted text when lookup fails", () => {
  const custom = createCustomProblem("Solve a graph problem");
  assert.equal(custom.key, "custom");
  assert.match(custom.description, /Solve a graph problem/);
});

test("returns a failure result when no query or pasted text is provided", () => {
  const result = importProblem({ query: "", pastedText: "" });
  assert.equal(result.ok, false);
});
