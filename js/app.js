'use strict';

const SPIN_MS = 4000;
const FULL_TURNS = 5;

const $ = id => document.getElementById(id);
const wheel = $('wheel');
const popup = $('popup');
const manualNames = $('manual-names');
const spinButtons = document.querySelectorAll('.spin');

let names = [];
let rotation = 0;
let selected = -1;
let errorKey = null;

wheel.style.transitionDuration = `${SPIN_MS}ms`;

// Remembers which message is shown so it can be translated when the language changes.
function showError(key) {
    errorKey = key;
    $('error').textContent = key ? t(key) : '';
}

function showCount() {
    $('count').textContent = t('count', names.length);
}

function applyLanguage() {
    $('language').value = language;
    translatePage();
    showError(errorKey);
    showCount();
}

function render() {
    $('wheel-area').hidden = names.length === 0;
    showCount();
    $('clear').disabled = names.length === 0;
    $('add').disabled = !manualNames.value.trim();
    drawWheel(wheel, names);
    save('names', names);
}

// The list is locked during a spin: changing it would move the segments away from the chosen stop angle.
function setLocked(locked) {
    $('inputs').disabled = locked;
    for (const button of spinButtons) button.disabled = locked;
}

function spin() {
    selected = Math.floor(Math.random() * names.length);
    rotation = rotationFor(selected, names.length, rotation, FULL_TURNS);
    wheel.style.transform = `rotate(${rotation}deg)`;
    setLocked(true);

    setTimeout(() => {
        setLocked(false);
        $('selected').textContent = t('selected', names[selected]);
        popup.showModal();
    }, SPIN_MS);
}

async function loadFile(file) {
    showError(null);
    names = [];
    setLocked(true);
    try {
        names = readExcelNames(await file.arrayBuffer());
        if (names.length === 0) showError('errorEmpty');
    } catch (error) {
        console.warn(error);
        showError('errorRead');
    }
    setLocked(false);
    render();
}

// Browsers ignore choosing the same file twice, so forget the last one to allow reloading an edited file.
$('file').addEventListener('click', event => {
    event.target.value = '';
});

$('file').addEventListener('change', event => {
    const file = event.target.files[0];
    if (file) loadFile(file);
});

manualNames.addEventListener('input', () => {
    save('draft', manualNames.value);
    $('add').disabled = !manualNames.value.trim();
});

$('add').addEventListener('click', () => {
    showError(null);
    names.push(...manualNames.value.split('\n').map(name => name.trim()).filter(Boolean));
    manualNames.value = '';
    save('draft', '');
    render();
});

$('clear').addEventListener('click', () => {
    names = [];
    $('file').value = '';
    render();
});

for (const button of spinButtons) button.addEventListener('click', spin);

$('delete').addEventListener('click', () => {
    names.splice(selected, 1);
    popup.close();
    render();
});

$('cancel').addEventListener('click', () => popup.close());

$('language').addEventListener('change', event => {
    language = event.target.value;
    save('language', language);
    applyLanguage();
});

// Forgets everything saved and returns the page to how a new visitor sees it.
$('clear-cache').addEventListener('click', () => {
    clearSaved();
    $('file').value = '';
    showError(null);
    restore();
});

function restore() {
    const savedNames = loadSaved('names');
    names = Array.isArray(savedNames) ? savedNames.filter(name => typeof name === 'string') : [];
    const draft = loadSaved('draft');
    manualNames.value = typeof draft === 'string' ? draft : '';
    loadLanguage();
    applyLanguage();
    render();
}

restore();
