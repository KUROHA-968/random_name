'use strict';

const TEXT = {
    th: {
        heading: 'อัปโหลดไฟล์ excel หรือพิมพ์รายชื่อเพื่อสร้างข้อมูล',
        fileLabel: 'ไฟล์ excel',
        manualLabel: 'หรือพิมพ์รายชื่อ (บรรทัดละ 1 ชื่อ)',
        add: 'เพิ่มรายชื่อ',
        clear: 'ล้างทั้งหมด',
        clearCache: 'ล้างแคช',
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
        clearCache: 'Clear cache',
        count: 'Total: {value}',
        spin: 'Spin',
        selected: 'Selected: {value}',
        delete: 'Delete',
        cancel: 'Cancel',
        errorEmpty: 'No names found in the file (the first row must be the header)',
        errorRead: 'Could not read the file. Please choose an .xlsx or .xls file.',
    },
};
const FALLBACK_LANGUAGE = 'en';

let language = FALLBACK_LANGUAGE;

function t(key, value = '') {
    // A function replacement keeps "$" in names from being treated as a pattern.
    return TEXT[language][key].replace('{value}', () => value);
}

// Uses the visitor's saved choice, or else the browser's preferred language.
function loadLanguage() {
    const saved = loadSaved('language');
    language = Object.hasOwn(TEXT, saved) ? saved : browserLanguage();
}

// Picks the first language in the browser's settings that the page supports; "th-TH" counts as "th".
function browserLanguage() {
    return navigator.languages
        .map(tag => tag.toLowerCase().split('-')[0])
        .find(code => Object.hasOwn(TEXT, code)) ?? FALLBACK_LANGUAGE;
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
