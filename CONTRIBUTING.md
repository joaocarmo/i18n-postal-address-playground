# Contributing

Set up the project as the [README](README.md#develop) describes. [DESIGN.md](DESIGN.md) holds the rules for how the page looks and behaves. This file holds the rules for code, tests and the build. If a change needs a new rule, add it to the right file in the same pull request. Prefer a lint rule to a written rule when a tool can check it.

By contributing, you agree to license your work under the [MIT licence](LICENSE).

## Before you open a pull request

Run `pnpm check` and fix what it reports. It runs the same checks as CI, in this order:

```sh
pnpm lint         # oxlint with type-aware rules; pnpm lint:fix fixes what it can
pnpm pretty       # oxfmt; pnpm pretty:fix formats every file
pnpm type-check   # tsc
pnpm test
pnpm build
```

A commit hook lints and formats the staged files.

Write commit messages and pull request titles as [Conventional Commits](https://www.conventionalcommits.org/), such as `feat: add example addresses`. Use one of these types: `feat`, `fix`, `docs`, `test`, `refactor`, `build`, `ci`, `chore`. Pull requests are squash-merged, so the title becomes the commit on `main`.

`main` accepts signed commits only. A pull request needs passing checks.

Code, comments and commit messages use American English. Prose in documents and on the page uses British English.

## Code

oxlint, oxfmt and the `strict` tsconfig enforce most of the code style. [`.oxlintrc.json`](.oxlintrc.json) lists the rules, such as no type assertions, no non-null assertions, `interface` for object shapes, no import cycles and no `innerHTML`. The rules below are the ones no tool checks.

- Use ES modules and browser APIs that are [Baseline Widely available](https://web.dev/baseline).
- Give each module 1 purpose and name it after that purpose. Do not create catch-all modules such as `utils.ts` or `helpers.ts`: they collect imports from everywhere and lead to import cycles. `src/main.ts` wires the page and imports the other modules. No module imports `main.ts`.
- Keep the field list and labels in one data module, so markup and logic read from the same source.
- Build the country list from the library's `addressFormats`, so the page offers every format the library has.
- No CSS framework. No CSS-in-JS. Class names describe the role (`.result`, `.field`), not the look.
- Narrow values with type checks such as `instanceof` or `typeof`. When the markup lacks an element, throw a clear error.
- Catch only the errors you expect, such as `PostalAddressError`, and throw any other error again.
- Read the form with `FormData`. Disable a hidden option group, so its value stays out of the form data.
- Update the URL with `history.replaceState`, so typing adds no history entries. Copy with `navigator.clipboard.writeText`.

## HTML

- Use HTML5 elements for what they mean. Prefer a native element to an ARIA role, such as `<fieldset>` and `<legend>` over `role="group"`.
- Keep all content inside a landmark: `<header>`, `<main>` or `<footer>`.
- Do not use `<address>` for the formatted address. It marks the contact details of the page or article.
- `<output>` takes phrasing content only. Put the address text in it directly, not inside a block element.
- Put the "needs JavaScript" message in a `<noscript>` element.

## Tests

- Test pure helpers with `node:test` in `*.test.ts` files next to them. Node runs them as TypeScript.
- Group the tests for a function in `describe()`, named after the function. Phrase each `it()` as what the function does.

## Build

- No bundler. tsc compiles `src/` to ES modules in `build/src`, and the browser loads them as they are.
- The import map in `index.html` maps `i18n-postal-address` to the copy of the library in `build/vendor`. Add a new runtime dependency only if it ships ES modules that run in the browser, and map it the same way.
- Keep every URL in `index.html` relative, so the page works at any base path.
- The build adds a content hash to every file name in `build/src` and remaps the modules in the import map. The vendor folder name carries the library version. The host caches scripts for 4 hours and the page for 10 minutes, so without this a release could pair a new page with old scripts.
- `pnpm-workspace.yaml` makes pnpm reject a version that is less than 1 day old, or that has weaker proof of origin than an earlier version. `i18n-postal-address` is exempt from the age limit.
- The build and dev scripts in `scripts/` use Node APIs only. Add no build tool for a task Node or tsc can do.
