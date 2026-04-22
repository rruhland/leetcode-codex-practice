# TODO

This file is the shared working backlog for the LeetCode Codex Practice app.

## Active Backlog

1. `[done]` Add persistent local session storage so problem state, code, and hint history survive refreshes.
2. `[done]` Create a real domain model for a practice session with ids, timestamps, language, help level, notes, and run history.
3. `[done]` Add custom test case entry and richer test result panels.
4. `[done]` Replace the plain textarea with Monaco or another real code editor.
5. `[done]` Add a backend import service layer so number/title lookup is not hardcoded.
6. `[todo]` Design the real LeetCode ingestion strategy, including a compliant fallback to pasted prompts.
7. `[todo]` Add an LLM-backed coach service that strictly follows the selected help level.
8. `[todo]` Define prompt policies for `None`, `Light`, `Medium`, `Strong`, and `Full`.
9. `[todo]` Add AI-generated example test creation for each imported problem instead of relying on scraped LeetCode test suites.
10. `[todo]` Add an AI review-and-judge submit flow that inspects the user's code and decides whether it is a true solution.
11. `[todo]` When the AI judges a solution as incorrect, generate a concrete failing test case and add it into the session as a new example to test against.
12. `[todo]` Add a real execution harness for at least one language first, probably Python.
13. `[todo]` Store completed attempts, retries, hint usage, AI-generated failing cases, and submit outcomes so practice quality can be tracked over time.
14. `[todo]` Convert the UI shell into a proper framework app like Next.js once package installs are approved.
15. `[todo]` Add a cleaner app navigation model: import screen, active session, history/review.
16. `[todo]` Add solution review mode after completion so AI feedback changes once the user is done.
17. `[todo]` Expand bundled sample data to support more prototype scenarios while the real importer is being built.
18. `[todo]` Add more tests around session behavior, help-level enforcement, and AI judging flows.

## How We’ll Use This

- I will treat this file and the chat thread as the same source of truth.
- You can ask me to add, remove, reorder, or mark items done.
- I can also recommend the next best step when you want help prioritizing.
