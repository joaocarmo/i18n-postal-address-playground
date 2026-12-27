# Design

This file sets the rules for the playground page. Follow it for every change to layout, style, copy or behaviour. If a change needs a new rule, add the rule here in the same pull request. Rules for code, markup, tests and the build live in [CONTRIBUTING.md](CONTRIBUTING.md).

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

The page has 1 column on narrow screens and 2 columns from `48rem` wide. The columns keep equal, fixed widths, so opening the developer section moves nothing. Long code lines scroll inside their block.

1. **Header:** page title, a short description that says nothing is sent, library version, theme choice.
2. **Form column:** examples, country, layout and script choices, address fields, then the "Show all fields" and transforms checkboxes.
3. **Result column:** formatted address, actions (Copy, Share link, Reset), status line, then the developer section. On narrow screens it follows the form.
4. **Use cases:** a short list below both columns, still inside `<main>`.
5. **Footer:** links to npm, GitHub and the author.

The result column stays visible while the user scrolls the form on wide screens (`position: sticky`).

## Visual style

The page looks like the faceplate of a Y2K games console: cool metal panels, dark control bars and warm keys. The look is our own. It uses no logo, character, artwork or name from another brand.

### Colour

Use CSS custom properties on `:root`. Set each colour that changes between themes with `light-dark()`, and declare `color-scheme: light dark`, so native controls match the theme. The page follows the system theme until the user picks one. Use no other colours.

In the dark theme the chassis turns smoked indigo. The bars stay carbon, the keys stay gold, and gold takes over the focus ring.

| Token          | Light     | Dark      | Use                                                      |
| -------------- | --------- | --------- | -------------------------------------------------------- |
| `--chassis`    | `#8e9bc6` | `#2a2f45` | Page background between the plates                       |
| `--plate`      | `#dce1ee` | `#363c57` | Panel surface for the form, the result and the use cases |
| `--bar`        | `#b9c3e2` | `#444b6b` | Section label bars and the inset edge of fields          |
| `--field`      | `#ffffff` | `#1b1e2c` | Inputs, the result and code blocks                       |
| `--ink`        | `#1d2030` | `#e6e9f5` | Body text                                                |
| `--ink-soft`   | `#414c86` | `#b4c0ea` | Links, hints, secondary labels                           |
| `--edge`       | `#46518a` | `#8792c4` | Borders and the dark lower edge of plates and keys       |
| `--edge-light` | `#f4f6fb` | `#5a6288` | The light upper edge of plates                           |
| `--carbon`     | `#1d2030` | `#12141d` | Header and footer bars, secondary keys                   |
| `--on-carbon`  | `#b4c6ee` | `#b4c6ee` | Text on `--carbon`                                       |
| `--on-key`     | `#ffffff` | `#ffffff` | The title and the text on secondary keys                 |
| `--gold`       | `#f0b23e` | `#f0b23e` | The primary key and links on `--carbon`                  |
| `--on-gold`    | `#1d2030` | `#1d2030` | Text on `--gold`                                         |
| `--focus`      | `#1d2030` | `#f0b23e` | Focus ring and the checked state of radios and boxes     |
| `--error`      | `#a3121f` | `#ff9aa0` | Error messages                                           |

Warm colour marks action only: the primary key, the links on the bars and, in the dark theme, focus. Every text pair in use meets 4.5:1 in both themes. Borders and focus rings meet 3:1 against what they sit on. Check the ratios again when you change a colour.

### Typography

- Body: `Arial, Helvetica, sans-serif`, `1rem`, line height `1.5`.
- Title: `Arial Black` in `--on-key`, with a hard `3px` offset shadow in `--edge`.
- Section headings and button text: bold, uppercase, `0.875rem`, letter spacing `0.05em`. Labels and legends are bold.
- Code and the formatted address: `ui-monospace, monospace`.
- Headings: 2 levels only on the page (`h1` for the title, `h2` for sections).
- Sizes come from `rem`. Do not use `vmin`, `vmax` or `calc` with viewport units for text.

### Spacing and shape

- Spacing scale: `0.25rem`, `0.5rem`, `1rem`, `1.5rem`, `2rem`. Use no other values.
- Plates have sharp edges with `0.5rem` corners cut at 45°. Inputs and keys have a `2px` radius. Only radios are round.
- Depth comes from hard bevels: a light upper edge and an `--edge` lower edge on plates, an inset edge on fields, and a `2px` hard shadow under keys. Use no blurred shadows.
- Each `h2` is a `--bar` strip across the top of its plate.
- The header and footer are `--carbon` bars with a faint dot pattern. A `2px` `--gold` line closes the header.
- Border width: `1px`. Dividers inside a plate are dotted.
- Maximum content width: `72rem`, centred.

### Motion

Use no animation. A pressed key moves down `2px` and loses its shadow.

## Components

Use native elements. Style them; do not rebuild them.

- **Country select:** a `<select>` that lists every country the library has a format for. Country names come from `Intl.DisplayNames` in the browser's language, sorted by name. The address country drives the format; there is no second country control.
- **Country name field:** a text field for the country line as printed. Choosing a country fills it with the English name, because international mail uses English or French. The user can change it.
- **Address field:** a `<label>` linked to its `<input>` with `for` and `id`, plus the matching `autocomplete` token. Labels use plain words ("Postal code", not `postalCode`). The form lists the fields the format reads, in the order the address prints them.
- **Show all fields:** a checkbox that reveals fields the country's format does not use. Hidden fields keep their values, because the library fills some attributes from related ones, such as `si` from `city`.
- **Options:** radio groups for layout (Personal, Business) and script (Local, Latin), each in a `<fieldset>` with a `<legend>`. Show each group only for countries where it changes the output. A hidden group does not change the result. Choosing a country selects its default script. Transforms is a checkbox.
- **Result:** an `<output>` element that holds the address as text with `white-space: pre-wrap`, on `--field`, inset into its plate.
- **Buttons:** `<button type="button">`, at least `2.75rem` tall. Copy is the primary key (`--gold` background, `--on-gold` text). Share link and Reset are secondary keys (`--carbon` background, `--on-key` text, `--edge` border). Example buttons may be `2rem` tall.
- **Theme:** a `<fieldset>` with the legend "Theme" and 3 radios (System, Light, Dark) in the header, outside the address form, so the choice stays out of the URL. The radios use dark styling, because the header stays dark in both themes.
- **Developer section:** a `<details>` element, closed by default. It holds the `toArray()` JSON and a code snippet that reproduces the current result.
- **Examples:** a `<fieldset>` with the legend "Load an example" and a row of small secondary buttons, one per sample (JP, NO business, PT, KR, US). Each button is named after its country, and the buttons are sorted by name. The sample people and companies are made up.

## Behaviour

- On every change: format the address, then update the result and the URL. The URL holds only non-empty values. Typing adds no entries to the browser history.
- On load: fill the form from the query string. With no query string, load the US example and leave the URL as it is. A country with no format in the link falls back to US, and the status line says so.
- Copy puts the plain-text result on the clipboard and shows "Copied" for 2 seconds. When copying fails, the status line asks the user to copy the text by hand.
- Share link copies the current URL the same way.
- Reset clears the form and the query string. It loads no example. It sets the country to US and fills in its printed name.
- The theme choice (System, Light, Dark) applies at once and is remembered in the browser. System is the default. Reset leaves it as it is.
- When the library rejects the input, show its message in the result area in `--error`. The rest of the page keeps working.
- Without JavaScript, the page shows a message that it needs JavaScript.

## Accessibility

- Text and controls meet WCAG 2.2 AA contrast: 4.5:1 for text, 3:1 for borders and focus rings.
- Every control has a visible label. Hidden fields use the `hidden` attribute, so assistive tech skips them too.
- Focus is always visible: a `3px` `--focus` outline with a `2px` offset, and `--gold` on the header and footer bars.
- The result `<output>` has `aria-live="polite"`. Copy confirmation uses a `role="status"` element next to the buttons.
- The page works with keyboard only and at 200% zoom.

## Copy

- Prose is British English. Code and identifiers stay as the library names them.
- Use short sentences and common words. Use no em dashes.
- Button labels are verbs: "Copy", "Share link", "Reset", "Load example".
- Field labels and page text are in English.
