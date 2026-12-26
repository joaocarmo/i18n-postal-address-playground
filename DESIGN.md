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

1. **Header:** page title, a one-line description, library version.
2. **Form column:** country, address fields, options.
3. **Result column:** formatted address, actions (Copy, Share link, Reset), then the developer section. On narrow screens it follows the form.
4. **Use cases:** a short list below both columns.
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
- **Address field:** a `<label>` linked to its `<input>` with `for` and `id`, plus the matching `autocomplete` token. Labels use plain words ("Postal code", not `postalCode`).
- **Show all fields:** a checkbox that reveals fields the country's format does not use.
- **Options:** radio groups for layout (Personal, Business) and script (Local, Latin). Show each group only for countries where it changes the output. Transforms is a checkbox.
- **Result:** an `<output>` element that holds the address as text with `white-space: pre-wrap`, styled like a label on `--surface`.
- **Buttons:** `<button type="button">`. Copy is the primary button (`--accent` background, `--bg` text). Share link and Reset are secondary (border only).
- **Developer section:** a `<details>` element, closed by default. It holds the `toArray()` JSON and a code snippet that reproduces the current result.
- **Examples:** a row of small secondary buttons, one per sample country (US, PT, JP, KR, NO business).

## Behaviour

- On every `input` event: read `FormData`, format the address, update the result and the URL with `history.replaceState`.
- On load: fill the form from the query string. With no query string, load the US example.
- Copy writes the plain-text result with `navigator.clipboard.writeText` and shows "Copied" for 2 seconds.
- Share link copies the current URL the same way.
- Reset clears the form and the query string.
- When the library throws `PostalAddressError`, show its message in the result area in `--error`. The rest of the page keeps working.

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

- `index.html` holds the markup. `src/main.ts` holds the logic. `src/style.css` holds the styles.
- No CSS framework. No CSS-in-JS. Class names describe the role (`.result`, `.field`), not the look.
- Keep the field list and labels in one data module, so markup and logic read from the same source.
