# Design

This file sets the rules for the playground page. Follow it for every change to layout, style, copy or behaviour. If a change needs a new rule, add the rule here in the same pull request.

## Purpose

The page does 3 jobs, in this order of priority:

1. Format a single postal address for someone who needs it once.
2. Show what `i18n-postal-address` does.
3. Show how to use the library in real code.

A visitor who only wants a formatted address must reach a result without reading anything else on the page.

## Principles

- **Plain platform first.** Use native HTML elements and browser APIs. Add no UI framework and no runtime dependency other than `i18n-postal-address`.
- **One page, one form.** All input lives in one `<form>`. All output comes from one function call on each change.
- **Show only what applies.** Fields and options that do not affect the selected country stay hidden.
- **Instant feedback.** The output updates on every input. There is no "Format" button.
- **State lives in the URL.** The form can be rebuilt from the query string, so any result can be shared or bookmarked.
- **Nothing is sent anywhere.** The page has no backend, analytics or cookies. Say so on the page.

## Layout

The page has 1 column on narrow screens and 2 columns from `48rem` wide.

1. **Header:** page title, a short description that says nothing is sent, library version.
2. **Form column:** examples, country, layout and script choices, address fields, then the "Show all fields" and transforms checkboxes.
3. **Result column:** formatted address, actions (Copy, Share link, Reset), status line, then the developer section. On narrow screens it follows the form.
4. **Use cases:** a short list below both columns, still inside `<main>`.
5. **Footer:** links to npm, GitHub and the author.

The result column stays visible while the user scrolls the form on wide screens (`position: sticky`).

## Visual style

### Colour

Use CSS custom properties on `:root`. Support light and dark themes through `prefers-color-scheme`. Use no other colours.

| Token       | Light     | Dark      | Use                               |
| ----------- | --------- | --------- | --------------------------------- |
| `--bg`      | `#ffffff` | `#1b1f24` | Page background                   |
| `--surface` | `#f4f6f8` | `#262b32` | Cards, inputs, result block       |
| `--text`    | `#1b1f24` | `#e8eaed` | Body text                         |
| `--muted`   | `#5b6470` | `#a0a8b3` | Hints, secondary labels           |
| `--border`  | `#858e99` | `#737c88` | Input and card borders            |
| `--accent`  | `#4338ca` | `#a5b4fc` | Links, focus ring, primary button |
| `--error`   | `#b3261e` | `#f2b8b5` | Error messages                    |

Every text pair in the table meets 4.5:1 on both `--bg` and `--surface`. Borders and the accent meet 3:1. Check the ratios again when you change a colour.

### Typography

- Body: the system font stack (`system-ui, sans-serif`), `1rem`, line height `1.5`.
- Code and the formatted address: `ui-monospace, monospace`.
- Headings: 2 levels only on the page (`h1` for the title, `h2` for sections).
- Sizes come from `rem`. Do not use `vmin`, `vmax` or `calc` with viewport units for text.

### Spacing and shape

- Spacing scale: `0.25rem`, `0.5rem`, `1rem`, `1.5rem`, `2rem`. Use no other values.
- Border radius: `0.375rem` for inputs and buttons, `0.5rem` for cards.
- Border width: `1px`.
- Maximum content width: `72rem`, centred.

### Motion

Use no animation by default. Short transitions (at most `150ms`) are fine for hover and focus, inside `@media (prefers-reduced-motion: no-preference)`.

## Components

Use native elements. Style them; do not rebuild them.

- **Country select:** a `<select>`, built from `Object.keys(addressFormats)`. Country names come from `Intl.DisplayNames` in the browser's language, sorted by name. The address country drives the format; there is no second country control.
- **Country name field:** a text field for the country line as printed. Choosing a country fills it with the English name, because international mail uses English or French. The user can change it.
- **Address field:** a `<label>` linked to its `<input>` with `for` and `id`, plus the matching `autocomplete` token. Labels use plain words ("Postal code", not `postalCode`). The form lists the fields the format reads, in the order the address prints them.
- **Show all fields:** a checkbox that reveals fields the country's format does not use. Hidden fields keep their values, because the library fills some attributes from related ones, such as `si` from `city`.
- **Options:** radio groups for layout (Personal, Business) and script (Local, Latin), each in a `<fieldset>` with a `<legend>`. Show each group only for countries where it changes the output. A hidden group is also `disabled`, so its value stays out of the form data. Choosing a country selects its default script. Transforms is a checkbox.
- **Result:** an `<output>` element that holds the address as text with `white-space: pre-wrap`, styled like a label on `--surface`.
- **Buttons:** `<button type="button">`. Copy is the primary button (`--accent` background, `--bg` text). Share link and Reset are secondary (border only).
- **Developer section:** a `<details>` element, closed by default. It holds the `toArray()` JSON and a code snippet that reproduces the current result.
- **Examples:** a `<fieldset>` with the legend "Load an example" and a row of small secondary buttons, one per sample (US, PT, JP, KR, NO business). Each button is named after its country. The sample people and companies are made up.

## Behaviour

- On every `input` event: read `FormData`, format the address, update the result and the URL with `history.replaceState`. The query string holds only non-empty values.
- On load: fill the form from the query string. With no query string, load the US example and leave the URL as it is. A country with no format in the link falls back to US.
- Values from the query string go into controls through `value` and `checked` only, never through HTML.
- Copy writes the plain-text result with `navigator.clipboard.writeText` and shows "Copied" for 2 seconds. When copying fails, the status line asks the user to copy the text by hand.
- Share link copies the current URL the same way.
- Reset clears the form and the query string. It loads no example.
- When the library throws `PostalAddressError`, show its message in the result area in `--error`. The rest of the page keeps working. Other errors are thrown again.

## Semantic HTML

- Use HTML5 elements for what they mean. Prefer a native element to an ARIA role, such as `<fieldset>` and `<legend>` over `role="group"`.
- Keep all content inside a landmark: `<header>`, `<main>` or `<footer>`.
- Do not use `<address>` for the formatted address. It marks the contact details of the page or article.
- `<output>` takes phrasing content only. Put the address text in it directly, not inside a block element.
- Add a `<noscript>` message, because the page needs JavaScript.

## Accessibility

- Text and controls meet WCAG 2.2 AA contrast: 4.5:1 for text, 3:1 for borders and focus rings.
- Every control has a visible label. Hidden fields use the `hidden` attribute, so assistive tech skips them too.
- Focus is always visible: a `2px` `--accent` outline with a `2px` offset.
- The result `<output>` has `aria-live="polite"`. Copy confirmation uses a `role="status"` element next to the buttons.
- The page works with keyboard only and at 200% zoom.

## Copy

- Prose is British English. Code and identifiers stay as the library names them.
- Use short sentences and common words. Use no em dashes.
- Button labels are verbs: "Copy", "Share link", "Reset", "Load example".
- Field labels and page text are in English.

## Code

- Use ES modules and browser APIs that every current browser supports.
- `index.html` holds the static markup. `src/style.css` holds the styles. `src/main.ts` wires the page. Data and helpers live in their own modules: `fields.ts`, `examples.ts`, `snippet.ts`, `url-state.ts`, `element.ts`, `region-name.ts`.
- Give each module 1 purpose and name it after that purpose. Do not create catch-all modules such as `utils.ts` or `helpers.ts`: they collect imports from everywhere and lead to import cycles. Imports flow one way, from `main.ts` to the modules, and no module imports `main.ts`.
- Keep the field list and labels in one data module, so markup and logic read from the same source.
- No CSS framework. No CSS-in-JS. Class names describe the role (`.result`, `.field`), not the look.
- Use `interface` for object shapes. Use `type` only where an interface cannot express it, such as a union.
- Narrow DOM values with `instanceof`, not with `as` casts.
- Do not use the non-null assertion operator (`!`) outside tests. Check the value, or throw a clear error when the markup lacks an element.
- Type caught errors as `unknown` and narrow them before use. Leave the binding out when the error is not used.
- Test pure helpers with `node:test` in `*.test.ts` files next to them. Node runs them as TypeScript.
- Import local modules with the `.ts` extension. tsc rewrites it to `.js` in the output.

## Build

- No bundler. tsc compiles `src/` to ES modules in `build/src`, and the browser loads them as they are.
- The import map in `index.html` maps `i18n-postal-address` to the copy of the library in `build/vendor`. Add a new runtime dependency only if it ships ES modules that run in the browser, and map it the same way.
- Keep every URL in `index.html` relative, so the page works at any base path.
- The build adds a content hash to every file name in `build/src` and remaps the modules in the import map. The vendor folder name carries the library version. The host caches scripts for 4 hours and the page for 10 minutes, so without this a release could pair a new page with old scripts.
- The build and dev scripts in `scripts/` use Node APIs only. Add no build tool for a task Node or tsc can do.
