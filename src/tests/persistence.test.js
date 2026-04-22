import test from "node:test";
import assert from "node:assert/strict";
import { createPersistedSnapshot, mergePersistedState } from "../core/persistence.js";
import { createEmptySession } from "../core/practiceSession.js";

test("creates a persistence snapshot with a nested session model", () => {
  const state = {
    currentProblem: { key: "1", title: "Two Sum" },
    importQuery: "1",
    pastedProblemText: "",
    session: {
      ...createEmptySession(new Date("2026-04-22T15:00:00.000Z")),
      language: "python",
      codeDraft: "print('hi')"
    }
  };

  const snapshot = createPersistedSnapshot(state);

  assert.equal(snapshot.session.language, "python");
  assert.equal(snapshot.session.codeDraft, "print('hi')");
  assert.equal(snapshot.currentProblem.title, "Two Sum");
});

test("merges invalid persisted session data back to safe defaults", () => {
  const merged = mergePersistedState({
    importQuery: "20",
    session: {
      language: "",
      helpLevel: 99,
      hintIndex: -1,
      coachHistory: ["good", 4],
      notes: "bad",
      codeDraft: 123,
      runHistory: [{ bad: true }]
    }
  });

  assert.equal(merged.importQuery, "20");
  assert.equal(merged.session.language, "javascript");
  assert.equal(merged.session.helpLevel, 1);
  assert.equal(merged.session.hintIndex, 0);
  assert.deepEqual(merged.session.coachHistory, ["Import a problem first. I'll keep hints aligned with the selected help level."]);
  assert.equal(merged.session.codeDraft, "");
  assert.deepEqual(merged.session.runHistory, []);
});
