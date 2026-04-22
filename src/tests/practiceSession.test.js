import test from "node:test";
import assert from "node:assert/strict";
import {
  createPracticeSession,
  recordHint,
  recordTestRun,
  updateSessionHelpLevel
} from "../core/practiceSession.js";

const problem = {
  key: "1",
  title: "Two Sum",
  difficulty: "Easy",
  tags: ["Array", "Hash Table"],
  starterCode: {
    javascript: "function twoSum() {}\n"
  }
};

test("creates a practice session with id, timestamps, and problem metadata", () => {
  const session = createPracticeSession(problem, {
    language: "javascript",
    query: "1",
    now: new Date("2026-04-22T16:00:00.000Z")
  });

  assert.match(session.id, /^session-/);
  assert.equal(session.createdAt, "2026-04-22T16:00:00.000Z");
  assert.equal(session.updatedAt, "2026-04-22T16:00:00.000Z");
  assert.equal(session.problemMeta.title, "Two Sum");
  assert.equal(session.source.query, "1");
  assert.deepEqual(session.runHistory, []);
});

test("records hint and test-run history on the session", () => {
  let session = createPracticeSession(problem, {
    language: "javascript",
    now: new Date("2026-04-22T16:00:00.000Z")
  });

  session = updateSessionHelpLevel(
    session,
    2,
    "Medium",
    new Date("2026-04-22T16:01:00.000Z")
  );
  session = recordHint(session, "Try a hash map.", new Date("2026-04-22T16:02:00.000Z"));
  session = recordTestRun(
    session,
    "PASS  Example 1",
    "Tests ran. Review the output and decide what to inspect next.",
    new Date("2026-04-22T16:03:00.000Z")
  );

  assert.equal(session.hintIndex, 1);
  assert.equal(session.hintHistory.length, 1);
  assert.equal(session.runHistory.length, 1);
  assert.equal(session.runHistory[0].summary, "Tests ran. Review the output and decide what to inspect next.");
  assert.equal(session.updatedAt, "2026-04-22T16:03:00.000Z");
});
