function createFallbackTextarea() {
  const textarea = document.createElement("textarea");
  textarea.id = "codeEditor";
  textarea.className = "code-editor";
  textarea.spellcheck = false;
  return textarea;
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Failed to load script: ${src}`));
    document.head.appendChild(script);
  });
}

function loadText(url) {
  return fetch(url).then((response) => {
    if (!response.ok) {
      throw new Error(`Failed to load text asset: ${url}`);
    }

    return response.text();
  });
}

function monacoLanguage(language) {
  if (language === "typescript") {
    return "typescript";
  }

  if (language === "python") {
    return "python";
  }

  return "javascript";
}

function getEditorMetrics(textarea) {
  const styles = window.getComputedStyle(textarea);
  const fontSize = Number.parseFloat(styles.fontSize) || 16;
  const lineHeight = Number.parseFloat(styles.lineHeight) || Math.round(fontSize * 1.5);

  return {
    fontFamily: styles.fontFamily || "monospace",
    fontSize,
    lineHeight
  };
}

export function createEditor(elements) {
  const textarea = createFallbackTextarea();
  const listeners = new Set();
  let currentLanguage = "javascript";
  let monacoEditor = null;
  let monacoApi = null;
  let shadowRoot = null;

  elements.editorHost.innerHTML = "";
  elements.editorHost.appendChild(textarea);

  textarea.addEventListener("input", () => {
    listeners.forEach((listener) => listener(textarea.value));
  });

  const api = {
    mode: "fallback",
    getValue() {
      return monacoEditor ? monacoEditor.getValue() : textarea.value;
    },
    setValue(value) {
      if (monacoEditor) {
        monacoEditor.setValue(value);
        return;
      }

      textarea.value = value;
    },
    setLanguage(language) {
      currentLanguage = language;
      elements.editorModeBadge.textContent = monacoEditor ? `Monaco ${language}` : `Fallback ${language}`;

      if (monacoApi && monacoEditor) {
        monacoApi.editor.setModelLanguage(monacoEditor.getModel(), monacoLanguage(language));
      }
    },
    onChange(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    focus() {
      if (monacoEditor) {
        monacoEditor.focus();
        return;
      }

      textarea.focus();
    }
  };

  async function upgradeToMonaco() {
    try {
      elements.editorStatus.textContent = "Loading Monaco editor from the local project install.";
      await loadScript("/vendor/monaco/vs/loader.js");

      await new Promise((resolve, reject) => {
        window.require.config({ paths: { vs: "/vendor/monaco/vs" } });
        window.require(["vs/editor/editor.main"], resolve, reject);
      });

      monacoApi = window.monaco;
      const initialValue = textarea.value;
      const metrics = getEditorMetrics(textarea);
      elements.editorHost.innerHTML = "";

      const shadowHost = document.createElement("div");
      shadowHost.className = "monaco-shadow-host";
      elements.editorHost.appendChild(shadowHost);
      shadowRoot = shadowHost.attachShadow({ mode: "open" });

      const monacoCss = await loadText("/vendor/monaco/vs/editor/editor.main.css");
      const style = document.createElement("style");
      style.textContent = `
        :host {
          all: initial;
          display: block;
          color-scheme: dark;
        }

        *, *::before, *::after {
          box-sizing: content-box;
        }

        .monaco-host {
          height: 360px;
          font-family: ${metrics.fontFamily};
        }

        ${monacoCss}
      `;
      shadowRoot.appendChild(style);

      const host = document.createElement("div");
      host.className = "monaco-host";
      shadowRoot.appendChild(host);

      monacoEditor = monacoApi.editor.create(host, {
        value: initialValue,
        language: monacoLanguage(currentLanguage),
        automaticLayout: true,
        minimap: { enabled: false },
        fontFamily: metrics.fontFamily,
        fontSize: metrics.fontSize,
        lineHeight: metrics.lineHeight,
        fontWeight: "400",
        letterSpacing: 0,
        fontLigatures: false,
        disableMonospaceOptimizations: false,
        experimentalWhitespaceRendering: "font",
        scrollBeyondLastLine: false,
        theme: "vs-dark",
        roundedSelection: false
      });

      monacoEditor.onDidChangeModelContent(() => {
        listeners.forEach((listener) => listener(monacoEditor.getValue()));
      });

      requestAnimationFrame(() => {
        monacoApi.editor.remeasureFonts();
        monacoEditor.layout();
      });

      api.mode = "monaco";
      elements.editorModeBadge.textContent = `Monaco ${currentLanguage}`;
      elements.editorStatus.textContent = "Monaco editor active in isolated shadow-root mode.";
    } catch (error) {
      elements.editorModeBadge.textContent = `Fallback ${currentLanguage}`;
      elements.editorStatus.textContent =
        "Monaco could not be loaded, so the fallback editor is still active.";
      console.error(error);
    }
  }

  upgradeToMonaco();

  return api;
}
