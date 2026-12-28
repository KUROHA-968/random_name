# random_name

Random name picker: upload an Excel file or type names, spin the wheel, and get a random entry.
Plain HTML, CSS and JavaScript with no build step. Everything runs in the browser, so the file is never uploaded to a
server.

Live site: https://kuroha-968.github.io/random_name/

## Run

Open `index.html` in a browser.

## Excel format

The first sheet of an `.xlsx` or `.xls` file is used. The first row is the header, and each row after it becomes one
entry on the wheel.

## Typing names

Type or paste names into the box, one per line, and add them to the wheel. They are added to whatever is already there.
Uploading an Excel file replaces the whole list.

## Saved data

The names on the wheel, any text typed but not added yet, and the language are saved in the browser, so they are still
there after a refresh or when the page is opened again. "Clear all" empties the wheel; "Clear cache" removes everything
saved and resets the page.

## Language

The menu at the top right switches the page between Thai and English, and the browser remembers the choice.
Until a choice is made, the page follows the browser's language setting, or English if it is neither of these.
To change the wording or add a language, edit `TEXT` in `js/i18n.js`; a new language also needs an `<option>` in
`index.html`.

## Icon

To set the browser tab icon, add a square `icon.png` next to `index.html`. Without it, the browser shows its default icon.

## Files

- `index.html`: the page
- `css/style.css`: styling
- `js/app.js`: buttons, inputs and popup
- `js/storage.js`: saving data in the browser
- `js/i18n.js`: Thai and English text
- `js/wheel.js`: drawing the wheel and working out where it stops
- `js/excel.js`: reading Excel files
- `lib/sheetjs/`: [SheetJS](https://sheetjs.com) 0.20.3, the library that parses Excel files (Apache 2.0)

## Publish

GitHub Pages serves the files straight from `main`. In Settings > Pages, **Source** must be **Deploy from a branch**, with
`main` and `/ (root)` selected.
