'use strict';

// Reads the first sheet of an .xlsx or .xls file. The first non-empty row is the header;
// every later non-empty row becomes one entry, with its cells joined by ", ".
function readExcelNames(buffer) {
    // SheetJS would read any other file as text, so check for a real Excel signature (zip or OLE).
    const bytes = new Uint8Array(buffer);
    const startsWith = (...signature) => signature.every((byte, i) => bytes[i] === byte);
    if (!startsWith(0x50, 0x4b, 0x03, 0x04) && !startsWith(0xd0, 0xcf, 0x11, 0xe0)) {
        throw new Error('Not an Excel file');
    }

    const workbook = XLSX.read(bytes, { dense: true, cellNF: true });
    const rows = workbook.Sheets[workbook.SheetNames[0]]['!data'] ?? [];

    return Array.from(rows, row => Array.from(row ?? [], formatCell).filter(Boolean).join(', '))
        .filter(Boolean)
        .slice(1);
}

function formatCell(cell) {
    if (cell?.v == null) return '';
    if (cell.t === 'e') return cell.w ?? '';
    if (cell.t === 'n' && XLSX.SSF.is_date(cell.z ?? '')) {
        return XLSX.SSF.format(cell.v % 1 ? 'yyyy-mm-dd hh:mm' : 'yyyy-mm-dd', cell.v);
    }
    // Use the raw value: Excel's display text shortens long numbers such as ID numbers.
    return String(cell.v).trim();
}
