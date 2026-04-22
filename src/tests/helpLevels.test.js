import test from "node:test";
import assert from "node:assert/strict";
import { getHintForLevel } from "../core/helpLevels.js";

const problem = {
  hints: ["hint-1", "hint-2", "hint-3", "hint-4", "hint-5"]
};

test("returns quiet guidance when help is disabled", () => {
  assert.equal(
    getHintForLevel(problem, 0, 0),
    "Help is set to None. I’m staying quiet so you get the full practice rep."
  );
});

test("caps hint depth at the current help level", () => {
  assert.equal(getHintForLevel(problem, 2, 0), "hint-1");
  assert.equal(getHintForLevel(problem, 2, 1), "hint-2");
  assert.equal(getHintForLevel(problem, 2, 4), "hint-2");
});
