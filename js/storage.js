'use strict';

// Data kept in this browser so it survives a refresh. Other pages on the same github.io address share
// localStorage, so every key has a prefix and only these keys are ever removed.
const STORAGE_PREFIX = 'random_name.';
const STORAGE_KEYS = ['names', 'draft', 'language'];

function loadSaved(key) {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_PREFIX + key));
    } catch {
        return null; // Storage is blocked or the value is damaged.
    }
}

function save(key, value) {
    try {
        localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    } catch (error) {
        console.warn('Could not save', key, error); // Storage is blocked or full; the page still works.
    }
}

function clearSaved() {
    try {
        for (const key of STORAGE_KEYS) localStorage.removeItem(STORAGE_PREFIX + key);
    } catch (error) {
        console.warn('Could not clear saved data', error);
    }
}
