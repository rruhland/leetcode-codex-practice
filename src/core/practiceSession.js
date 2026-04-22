const HELP_LEVEL_MIN = 0;
const HELP_LEVEL_MAX = 4;

function generateSessionId() {
  return `session-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function createTimestamp(now = new Date()) {
  return now instanceof Date ? now.toISOString() : new Date(now).toISOString();
}

export function createEmptySession(now = new Date()) {
  const timestamp = createTimestamp(now);

  return {
    id: generateSessionId(),
    status: "idle",
    createdAt: timestamp,
    updatedAt: timestamp,
    language: "javascript",
    helpLevel: 1,
    hintIndex: 0,
    coachHistory: [
      "Import a problem first. I'll keep hints aligned with the selected help level."
    ],
    notes: ["Import a problem to create your practice session."],
    testOutput: "No tests run yet.",
    codeDraft: "",
    runHistory: [],
    hintHistory: [],
    customTests: [],
    problemMeta: null,
    source: {
      query: "",
      pastedProblemText: ""
    }
  };
}

export function createSessionNotes(problemTitle, language) {
  return [
    `Session created for ${problemTitle}.`,
    `Language set to ${language}.`,
    "AI help panel is ready and will respect the current help level.",
    "Next upgrade: real execution sandbox and persistent drafts."
  ];
}

export function createPracticeSession(problem, options = {}) {
  const now = options.now || new Date();
  const timestamp = createTimestamp(now);
  const language = options.language || "javascript";
  const query = options.query || "";
  const pastedProblemText = options.pastedProblemText || "";

  return {
    id: generateSessionId(),
    status: "active",
    createdAt: timestamp,
    updatedAt: timestamp,
    language,
    helpLevel: 1,
    hintIndex: 0,
    coachHistory: [
      `Problem imported: ${problem.title}. Ask for a hint whenever you want support.`
    ],
    notes: createSessionNotes(problem.title, language),
    testOutput: "No tests run yet.",
    codeDraft: problem.starterCode[language],
    runHistory: [],
    hintHistory: [],
    customTests: [],
    problemMeta: {
      key: problem.key,
      title: problem.title,
      difficulty: problem.difficulty,
      tags: problem.tags
    },
    source: {
      query,
      pastedProblemText
    }
  };
}

export function formatMockTests(problem) {
  return problem.tests
    .map((test) => `${test.result}  ${test.name}\n${test.detail}`)
    .join("\n\n");
}

export function touchSession(session, now = new Date()) {
  return {
    ...session,
    updatedAt: createTimestamp(now)
  };
}

export function updateSessionLanguage(session, language, problem, now = new Date()) {
  const nextSession = touchSession(
    {
      ...session,
      language,
      notes: createSessionNotes(problem.title, language),
      coachHistory: [
        ...session.coachHistory,
        `Language switched to ${language}. Starter template refreshed.`
      ],
      codeDraft: problem.starterCode[language]
    },
    now
  );

  return nextSession;
}

export function updateSessionHelpLevel(session, helpLevel, label, now = new Date()) {
  return touchSession(
    {
      ...session,
      helpLevel,
      coachHistory: [...session.coachHistory, `Help level changed to ${label}.`]
    },
    now
  );
}

export function appendCoachMessage(session, message, now = new Date()) {
  return touchSession(
    {
      ...session,
      coachHistory: [...session.coachHistory, message]
    },
    now
  );
}

export function recordHint(session, hint, now = new Date()) {
  return touchSession(
    {
      ...session,
      hintIndex: session.helpLevel > HELP_LEVEL_MIN ? session.hintIndex + 1 : session.hintIndex,
      coachHistory: [...session.coachHistory, hint],
      hintHistory: [...session.hintHistory, { at: createTimestamp(now), text: hint }]
    },
    now
  );
}

export function recordCodeDraft(session, codeDraft, now = new Date()) {
  return touchSession(
    {
      ...session,
      codeDraft
    },
    now
  );
}

export function recordTestRun(session, output, summary, now = new Date()) {
  const runRecord = {
    id: `run-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    at: createTimestamp(now),
    output,
    summary
  };

  return touchSession(
    {
      ...session,
      testOutput: output,
      runHistory: [...session.runHistory, runRecord],
      coachHistory: [...session.coachHistory, summary]
    },
    now
  );
}

export function addCustomTest(session, testCase, now = new Date()) {
  const nextCase = {
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    label: testCase.label || "Untitled custom case",
    input: testCase.input,
    expected: testCase.expected,
    createdAt: createTimestamp(now)
  };

  return touchSession(
    {
      ...session,
      customTests: [...session.customTests, nextCase],
      notes: [...session.notes, `Added custom test: ${nextCase.label}.`],
      coachHistory: [
        ...session.coachHistory,
        `Custom test saved: ${nextCase.label}. Use it to pressure-test your approach.`
      ]
    },
    now
  );
}

export function resetSessionCode(session, problem, now = new Date()) {
  return touchSession(
    {
      ...session,
      codeDraft: problem.starterCode[session.language],
      coachHistory: [...session.coachHistory, "Editor reset to the starter template for this problem."]
    },
    now
  );
}

function isStringArray(value) {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function sanitizeRunHistory(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter(
    (item) =>
      item &&
      typeof item === "object" &&
      typeof item.id === "string" &&
      typeof item.at === "string" &&
      typeof item.output === "string" &&
      typeof item.summary === "string"
  );
}

function sanitizeHintHistory(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter(
    (item) =>
      item &&
      typeof item === "object" &&
      typeof item.at === "string" &&
      typeof item.text === "string"
  );
}

function sanitizeCustomTests(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter(
    (item) =>
      item &&
      typeof item === "object" &&
      typeof item.id === "string" &&
      typeof item.label === "string" &&
      typeof item.input === "string" &&
      typeof item.expected === "string" &&
      typeof item.createdAt === "string"
  );
}

export function mergePracticeSession(snapshot) {
  const initialSession = createEmptySession();

  if (!snapshot || typeof snapshot !== "object") {
    return initialSession;
  }

  return {
    id: typeof snapshot.id === "string" && snapshot.id ? snapshot.id : initialSession.id,
    status: typeof snapshot.status === "string" && snapshot.status ? snapshot.status : initialSession.status,
    createdAt:
      typeof snapshot.createdAt === "string" && snapshot.createdAt
        ? snapshot.createdAt
        : initialSession.createdAt,
    updatedAt:
      typeof snapshot.updatedAt === "string" && snapshot.updatedAt
        ? snapshot.updatedAt
        : initialSession.updatedAt,
    language:
      typeof snapshot.language === "string" && snapshot.language
        ? snapshot.language
        : initialSession.language,
    helpLevel:
      Number.isInteger(snapshot.helpLevel) &&
      snapshot.helpLevel >= HELP_LEVEL_MIN &&
      snapshot.helpLevel <= HELP_LEVEL_MAX
        ? snapshot.helpLevel
        : initialSession.helpLevel,
    hintIndex:
      Number.isInteger(snapshot.hintIndex) && snapshot.hintIndex >= 0
        ? snapshot.hintIndex
        : initialSession.hintIndex,
    coachHistory: isStringArray(snapshot.coachHistory)
      ? snapshot.coachHistory
      : initialSession.coachHistory,
    notes: isStringArray(snapshot.notes) ? snapshot.notes : initialSession.notes,
    testOutput:
      typeof snapshot.testOutput === "string" ? snapshot.testOutput : initialSession.testOutput,
    codeDraft: typeof snapshot.codeDraft === "string" ? snapshot.codeDraft : initialSession.codeDraft,
    runHistory: sanitizeRunHistory(snapshot.runHistory),
    hintHistory: sanitizeHintHistory(snapshot.hintHistory),
    customTests: sanitizeCustomTests(snapshot.customTests),
    problemMeta:
      snapshot.problemMeta && typeof snapshot.problemMeta === "object"
        ? snapshot.problemMeta
        : initialSession.problemMeta,
    source:
      snapshot.source && typeof snapshot.source === "object"
        ? {
            query:
              typeof snapshot.source.query === "string"
                ? snapshot.source.query
                : initialSession.source.query,
            pastedProblemText:
              typeof snapshot.source.pastedProblemText === "string"
                ? snapshot.source.pastedProblemText
                : initialSession.source.pastedProblemText
          }
        : initialSession.source
  };
}
