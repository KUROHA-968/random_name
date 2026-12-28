'use strict';

const TEXT = {
    th: {
        heading: 'อัปโหลดไฟล์ excel หรือพิมพ์รายชื่อเพื่อสร้างข้อมูล',
        fileLabel: 'ไฟล์ excel',
        manualLabel: 'หรือพิมพ์รายชื่อ (บรรทัดละ 1 ชื่อ)',
        add: 'เพิ่มรายชื่อ',
        clear: 'ล้างทั้งหมด',
        count: 'ทั้งหมด {value} รายการ',
        spin: 'หมุน',
        selected: 'ผู้ที่ได้รับเลือก: {value}',
        delete: 'ลบ',
        cancel: 'ยกเลิก',
        errorEmpty: 'ไม่พบข้อมูลในไฟล์ (แถวแรกต้องเป็นหัวตาราง)',
        errorRead: 'อ่านไฟล์ไม่สำเร็จ กรุณาเลือกไฟล์ .xlsx หรือ .xls',
    },
    en: {
        heading: 'Upload an Excel file or type names',
        fileLabel: 'Excel file',
        manualLabel: 'Or type names (one per line)',
        add: 'Add names',
        clear: 'Clear all',
        count: 'Total: {value}',
        spin: 'Spin',
        selected: 'Selected: {value}',
        delete: 'Delete',
        cancel: 'Cancel',
        errorEmpty: 'No names found in the file (the first row must be the header)',
        errorRead: 'Could not read the file. Please choose an .xlsx or .xls file.',
    },
};
const DEFAULT_LANGUAGE = 'th';
const LANGUAGE_KEY = 'random_name.language';

let language = DEFAULT_LANGUAGE;

function t(key, value = '') {
    // A function replacement keeps "$" in names from being treated as a pattern.
    return TEXT[language][key].replace('{value}', () => value);
}

function loadLanguage() {
    try {
        const saved = localStorage.getItem(LANGUAGE_KEY);
        if (Object.hasOwn(TEXT, saved)) language = saved;
    } catch {
        // Storage can be blocked by the browser; keep the default.
    }
}

function saveLanguage(newLanguage) {
    language = newLanguage;
    try {
        localStorage.setItem(LANGUAGE_KEY, newLanguage);
    } catch {
        // The choice still applies until the page is closed.
    }
}

// Fills every element marked with data-i18n (text) or data-i18n-label (accessible name).
function translatePage() {
    document.documentElement.lang = language;
    for (const element of document.querySelectorAll('[data-i18n]')) {
        element.textContent = t(element.dataset.i18n);
    }
    for (const element of document.querySelectorAll('[data-i18n-label]')) {
        element.setAttribute('aria-label', t(element.dataset.i18nLabel));
    }
}
