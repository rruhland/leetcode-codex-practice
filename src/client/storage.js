import { createPersistedSnapshot, mergePersistedState, STORAGE_KEY } from "../core/persistence.js";

function hasStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadPersistedSession() {
  if (!hasStorage()) {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }

    return mergePersistedState(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function savePersistedSession(state) {
  if (!hasStorage()) {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(createPersistedSnapshot(state)));
  } catch {
    // Ignore storage failures in the prototype. The app remains usable without persistence.
  }
}
