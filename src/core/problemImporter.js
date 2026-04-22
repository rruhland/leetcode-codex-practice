import { problemLibrary } from "../data/problems.js";

function normalize(value) {
  return value.trim().toLowerCase();
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function findProblem(query) {
  const cleaned = normalize(query);
  if (!cleaned) {
    return null;
  }

  return problemLibrary.find((problem) =>
    problem.sourceMatches.some((candidate) => cleaned.includes(candidate))
  );
}

export function createCustomProblem(pastedText) {
  return {
    key: "custom",
    title: "Custom Pasted Problem",
    difficulty: "Medium",
    tags: ["Manual Import", "Custom Session"],
    description: `<p>This session was created from pasted text.</p><pre>${escapeHtml(
      pastedText
    )}</pre>`,
    starterCode: {
      javascript: `function solve(input) {\n  // Translate the pasted prompt into a solution here\n}\n`,
      python: `def solve(input_data):\n    # Translate the pasted prompt into a solution here\n    pass\n`,
      typescript: `function solve(input: unknown): unknown {\n  // Translate the pasted prompt into a solution here\n  return input;\n}\n`
    },
    hints: [
      "Restate the prompt in your own words before picking a data structure.",
      "List inputs, outputs, and constraints. That usually narrows the approach quickly.",
      "Turn the examples into a small manual test plan before writing the full implementation.",
      "Sketch pseudocode first, then map it to your chosen language.",
      "Once you are stuck, compare your current code against the examples and constraints line by line."
    ],
    tests: [
      {
        name: "Prototype mode",
        result: "INFO",
        detail: "Custom pasted problems do not have auto-generated tests yet."
      }
    ]
  };
}

export function importProblem({ query, pastedText }) {
  const matchedProblem = findProblem(query);

  if (matchedProblem) {
    return {
      ok: true,
      problem: matchedProblem,
      status: `Imported ${matchedProblem.title}.`
    };
  }

  if (pastedText.trim()) {
    return {
      ok: true,
      problem: createCustomProblem(pastedText.trim()),
      status: "Custom practice session created from pasted text."
    };
  }

  return {
    ok: false,
    problem: null,
    status: "I couldn't match that yet. Try a known sample like '1' or paste the full prompt."
  };
}
