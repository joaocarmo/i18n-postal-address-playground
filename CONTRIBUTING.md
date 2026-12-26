# Contributing

Set up the project as the [README](README.md#develop) describes. [DESIGN.md](DESIGN.md) holds the rules for how the page looks and behaves. This file holds the rules for code, tests and the build. If a change needs a new rule, add it to the right file in the same pull request.

## Before you open a pull request

Run these and fix what they report:

```sh
pnpm test
pnpm build
pnpm exec prettier --check .
```

Write commit messages and pull request titles as [Conventional Commits](https://www.conventionalcommits.org/), such as `feat: add example addresses`. Pull requests are squash-merged, so the title becomes the commit on `main`. `main` accepts signed commits only.

Code, comments and commit messages use American English. Prose in documents and on the page uses British English.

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
- Import local modules with the `.ts` extension. tsc rewrites it to `.js` in the output.
- Put values from the query string into controls through `value` and `checked` only, never through HTML.
- Catch only the errors you expect, such as `PostalAddressError`, and throw any other error again.

## Tests

- Test pure helpers with `node:test` in `*.test.ts` files next to them. Node runs them as TypeScript.
- Group the tests for a function in `describe()`, named after the function. Phrase each `it()` as what the function does.

## Build

- No bundler. tsc compiles `src/` to ES modules in `build/src`, and the browser loads them as they are.
- The import map in `index.html` maps `i18n-postal-address` to the copy of the library in `build/vendor`. Add a new runtime dependency only if it ships ES modules that run in the browser, and map it the same way.
- Keep every URL in `index.html` relative, so the page works at any base path.
- The build adds a content hash to every file name in `build/src` and remaps the modules in the import map. The vendor folder name carries the library version. The host caches scripts for 4 hours and the page for 10 minutes, so without this a release could pair a new page with old scripts.
- The build and dev scripts in `scripts/` use Node APIs only. Add no build tool for a task Node or tsc can do.
