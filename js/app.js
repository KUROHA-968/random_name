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

wheel.style.transitionDuration = `${SPIN_MS}ms`;

function render() {
    $('wheel-area').hidden = names.length === 0;
    $('count').textContent = names.length;
    $('clear').disabled = names.length === 0;
    $('add').disabled = !manualNames.value.trim();
    drawWheel(wheel, names);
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
        $('selected').textContent = `Selected: ${names[selected]}`;
        popup.showModal();
    }, SPIN_MS);
}

async function loadFile(file) {
    $('error').textContent = '';
    names = [];
    setLocked(true);
    try {
        names = readExcelNames(await file.arrayBuffer());
        if (names.length === 0) $('error').textContent = 'ไม่พบข้อมูลในไฟล์ (แถวแรกต้องเป็นหัวตาราง)';
    } catch (error) {
        console.warn(error);
        $('error').textContent = 'อ่านไฟล์ไม่สำเร็จ กรุณาเลือกไฟล์ .xlsx หรือ .xls';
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
    $('add').disabled = !manualNames.value.trim();
});

$('add').addEventListener('click', () => {
    $('error').textContent = '';
    names.push(...manualNames.value.split('\n').map(name => name.trim()).filter(Boolean));
    manualNames.value = '';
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

render();
