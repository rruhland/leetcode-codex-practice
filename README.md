# LeetCode Codex Practice

This is a zero-dependency prototype for a LeetCode practice workspace that feels like solving problems inside a Codex-style environment.

## Current prototype

- Import a problem by number, title, URL, or pasted text
- Read the prompt in a focused workspace
- Code in a built-in editor surface
- Adjust AI help intensity from `None` to `Full`
- Run mocked tests and inspect AI suggestions that respect the selected help level
- Use a modular app structure with `data`, `core`, `client`, and `tests` layers
- Persist the active practice session in browser local storage so refreshes restore your work
- Track session ids, timestamps, notes, hint history, and test-run history through a dedicated session model
- Add custom test cases to a session and review accumulated run history in the workspace
- Load Monaco from the local project install, with a fallback editor if Monaco fails to initialize
- Import problems through a backend `/api/import-problem` route instead of direct in-browser lookup

## Run locally

Use the bundled Node runtime available in Codex desktop:

```powershell
& "C:\Users\rruhl\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" server.js
```

Then open [http://localhost:3000](http://localhost:3000).

## Run tests

```powershell
& "C:\Users\rruhl\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" src\tests\run.test.js
```

## Next build steps

1. Add a real persistence layer for sessions and notes.
2. Replace the static editor with Monaco.
3. Implement a compliant LeetCode ingestion pipeline with fallback pasted mode.
4. Connect the helper panel to an LLM backend with prompt rules for each help level.
5. Convert the UI shell to Next.js once package installation is available.
