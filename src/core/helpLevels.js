export const helpModes = [
  {
    label: "None",
    description: "No help: preserve the full challenge and hide hints."
  },
  {
    label: "Light",
    description: "Light help: gentle nudges, no direct algorithm reveal."
  },
  {
    label: "Medium",
    description: "Medium help: mention the pattern and point out key edge cases."
  },
  {
    label: "Strong",
    description: "Strong help: give a concrete approach and pseudocode-level guidance."
  },
  {
    label: "Full",
    description: "Full help: nearly complete solution coaching and implementation direction."
  }
];

export function describeHelpLevel(level) {
  return helpModes[level] || helpModes[1];
}

export function getHintForLevel(problem, helpLevel, hintIndex) {
  if (!problem) {
    return "Import a problem first so I can tailor the hint.";
  }

  if (helpLevel === 0) {
    return "Help is set to None. I’m staying quiet so you get the full practice rep.";
  }

  const hintCap = helpLevel;
  const availableIndex = Math.min(hintIndex, hintCap - 1);
  return problem.hints[availableIndex] || problem.hints[problem.hints.length - 1];
}
