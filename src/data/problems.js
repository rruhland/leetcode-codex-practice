export const problemLibrary = [
  {
    key: "1",
    title: "Two Sum",
    difficulty: "Easy",
    tags: ["Array", "Hash Table"],
    sourceMatches: ["1", "two sum", "https://leetcode.com/problems/two-sum/"],
    description: `
<p>Given an array of integers <code>nums</code> and an integer <code>target</code>, return the indices of the two numbers such that they add up to <code>target</code>.</p>
<h3>Example</h3>
<pre>Input: nums = [2,7,11,15], target = 9
Output: [0,1]</pre>
<h3>Constraints</h3>
<ul>
  <li>Exactly one valid answer exists.</li>
  <li>You may not use the same element twice.</li>
</ul>
`,
    starterCode: {
      javascript: `function twoSum(nums, target) {\n  // Write your solution here\n}\n`,
      python: `def two_sum(nums, target):\n    # Write your solution here\n    pass\n`,
      typescript: `function twoSum(nums: number[], target: number): number[] {\n  // Write your solution here\n  return [];\n}\n`
    },
    hints: [
      "Start by asking what information you wish you remembered from earlier elements.",
      "A one-pass hash map can let you check for the needed complement before storing the current value.",
      "Track each number's index as you iterate. For each value, compute target - value and see if that complement already exists.",
      "Implementation outline: loop through nums, check the map for complement, return the saved index and current index when found.",
      "A direct solution uses a map from value to index and returns as soon as the complement is seen."
    ],
    tests: [
      { name: "Example 1", result: "PASS", detail: "nums=[2,7,11,15], target=9 -> [0,1]" },
      { name: "Duplicate values", result: "PASS", detail: "nums=[3,3], target=6 -> [0,1]" }
    ]
  },
  {
    key: "20",
    title: "Valid Parentheses",
    difficulty: "Easy",
    tags: ["String", "Stack"],
    sourceMatches: ["20", "valid parentheses", "https://leetcode.com/problems/valid-parentheses/"],
    description: `
<p>Given a string <code>s</code> containing only the characters <code>()[]{}</code>, determine if the input string is valid.</p>
<h3>Example</h3>
<pre>Input: s = "()[]{}"
Output: true</pre>
<h3>Constraints</h3>
<ul>
  <li>Open brackets must be closed by the same type of brackets.</li>
  <li>Open brackets must be closed in the correct order.</li>
</ul>
`,
    starterCode: {
      javascript: `function isValid(s) {\n  // Write your solution here\n}\n`,
      python: `def is_valid(s):\n    # Write your solution here\n    pass\n`,
      typescript: `function isValid(s: string): boolean {\n  // Write your solution here\n  return false;\n}\n`
    },
    hints: [
      "Think about which opening brackets are still waiting to be matched as you scan left to right.",
      "A stack is useful because the most recent opening bracket must be the next one closed.",
      "Push openings, and when you see a closing bracket, confirm it matches the top of the stack before popping.",
      "Implementation outline: keep a closing-to-opening map, reject on mismatch, and ensure the stack is empty at the end.",
      "The common solution uses a stack plus a map of closing to opening bracket pairs."
    ],
    tests: [
      { name: "Balanced", result: "PASS", detail: "\"()[]{}\" -> true" },
      { name: "Wrong order", result: "PASS", detail: "\"(]\" -> false" }
    ]
  }
];
