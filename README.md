# the-internet – Playwright Automation Practice


Application under test: [the-internet.herokuapp.com](https://the-internet.herokuapp.com),
a website with typical "tricky" web elements used for test automation practice.

This project complements my main project,
[SauceDemo – Manual & Automated Testing]([https://github.com/meadcatt96-star/SauceDemo_Playwright]): it covers element types that a web shop doesn't have, such as browser pop-ups, iframes, drop-downs and file uploads.

---

## Highlights

- Automated tests for checkboxes, drop-downs, JavaScript alerts, iframes and file upload
- A real bug found with a negative test: uploading without a file returns HTTP 500 Internal Server Error
- Network-level check of the server response in an automated test
- Codegen before/after: recorded tests kept next to the cleaned-up versions
- CI: tests run automatically on every push in Chromium, Firefox and WebKit

---

## Tools

Playwright Test · JavaScript · Node.js · VS Code · Chrome DevTools · GitHub Actions

---

## Test files

| File | Page | What it shows |
|---|---|---|
| `login-manual.spec.js` | Form Authentication | Login written by hand, comparing locator types: CSS, XPath, id and role |
| `login-codegen.spec.js` | Form Authentication | The same login recorded with codegen |
| `checkboxes.spec.js` | Checkboxes | Default state, `check()` / `uncheck()`, `toBeChecked()`; elements without an id selected with `.nth()` |
| `dropdown.spec.js` | Dropdown | `<select>`: default value, selecting by value and by visible text, checking the chosen option with `option:checked` |
| `alerts.spec.js` | JavaScript Alerts | Alert (OK), confirm (Cancel) and prompt (typing text), handled with `page.once('dialog')` |
| `frames.spec.js` | iFrame, Nested Frames | Reading content inside an iframe and inside frames nested in frames, using `frameLocator` |
| `upload.spec.js` | File Upload | Uploading a test file with `setInputFiles`, plus a negative test (upload without a file) |
| `codegen-tests/` | Checkboxes, Dropdown | Raw codegen recordings and their cleaned-up versions |

Test data: `tests/test-data/sample.txt`, a small file used by the upload test.

---

## Bug found: upload without a file returns HTTP 500

| | |
|---|---|
| Steps | Open /upload → don't choose a file → click Upload |
| Expected | A validation message on the upload page (or the Upload button disabled until a file is chosen); no server error |
| Actual | The page shows the heading "Internal Server Error" with the text "No file was chosen. Please choose a file to upload." The request `POST /upload` returns HTTP 500 |
| Severity / Priority | Minor / Low: the user gets a helpful sentence and a link back, but a user input error is reported as a server failure |

The automated test checks the correct behaviour and is marked `test.fail()` as a known bug.
It also verifies the HTTP status code of the server response:

```js
const responsePromise = page.waitForResponse('/upload'); // listen for the upload request
await page.locator('#file-submit').click();                // click Upload without a file
const response = await responsePromise;                    // catch the server's answer
expect(response.status()).not.toBe(500);                   // should not be a server error
```

![Internal Server Error after uploading without a file]([tests/screenshots/500 error.png])

---

## Codegen: recorded vs. cleaned

I recorded the Checkboxes and Dropdown tests with Playwright codegen and then improved them.
Both versions are kept in `tests/codegen-tests/` for comparison.

| Recorded (raw) | Cleaned |
|---|---|
| One long flow starting from the home page | Each test opens its page directly in `beforeEach` and checks one thing |
| `toBeEmpty()` on the drop-down (always false: the list contains option texts) | `toHaveValue('')` = nothing selected yet |
| `toContainText('Please select an option Option 1 Option 2')`: checks all options, not the selection | `option:checked` = checks the option that is actually selected |
| "Select by visible text" test still selecting by value | `selectOption({ label: 'Option 2' })` |

---

## What I practised

- Finding locators in DevTools and checking them with ⌘F, `$$()` and `$x()` before using them
- Selecting elements that have no id (`#checkboxes input` + `.nth()`)
- The difference between HTML attributes (`selected`, `checked`) and the current state (`:checked`)
- Handling browser pop-ups: they must be handled before the click that opens them
- Working inside iframes with `frameLocator`
- Automating file upload with test data instead of the system file picker
- Checking network responses (HTTP status codes) in automated tests
- Writing negative tests, and recognising when a result is a bug

---

## How to run

```bash
git clone https://github.com/meadcatt96-star/herokuapp_playwright.git
cd herokuapp_playwright
npm ci
npx playwright install
```

```bash
npx playwright test                           # all tests, all browsers
npx playwright test alerts --project=chromium # one file, Chrome only
npx playwright test --ui                      # visual test runner
npx playwright show-report                    # open the HTML report
```

---

## CI/CD

Tests run automatically on every push and pull request with GitHub Actions
([workflow](.github/workflows/playwright.yml) · [runs](https://github.com/meadcatt96-star/herokuapp_playwright/actions)).
The HTML report is attached to each run as an artifact (Artifacts → playwright-report).

---

