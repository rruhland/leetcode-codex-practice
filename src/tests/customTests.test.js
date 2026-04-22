import test from "node:test";
import assert from "node:assert/strict";
import { addCustomTest, createPracticeSession, mergePracticeSession } from "../core/practiceSession.js";

const problem = {
  key: "1",
  title: "Two Sum",
  difficulty: "Easy",
  tags: ["Array", "Hash Table"],
  starterCode: {
    javascript: "function twoSum() {}\n"
  }
};

test("adds custom test cases to the session model", () => {
  let session = createPracticeSession(problem, {
    language: "javascript",
    now: new Date("2026-04-22T17:00:00.000Z")
  });

  session = addCustomTest(
    session,
    {
      label: "Empty array",
      input: "nums = []",
      expected: "[]"
    },
    new Date("2026-04-22T17:01:00.000Z")
  );

  assert.equal(session.customTests.length, 1);
  assert.equal(session.customTests[0].label, "Empty array");
  assert.match(session.customTests[0].id, /^custom-/);
  assert.match(session.coachHistory.at(-1), /Custom test saved/);
});

test("sanitizes custom test persistence data", () => {
  const merged = mergePracticeSession({
    customTests: [
      {
        id: "custom-1",
        label: "Good",
        input: "x",
        expected: "y",
        createdAt: "2026-04-22T17:02:00.000Z"
      },
      {
        bad: true
      }
    ]
  });

  assert.equal(merged.customTests.length, 1);
  assert.equal(merged.customTests[0].label, "Good");
});
