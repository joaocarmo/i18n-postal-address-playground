# i18n-postal-address-playground

A web page that formats a postal address for any country with [i18n-postal-address][i18n-postal-address].

Open it at [joaocarmo.com/i18n-postal-address-playground][playground].

## What it does

- Formats an address the way the destination country's post expects.
- Shows only the fields that the country's format uses, in print order.
- Offers the business layout and the local or Latin script where a country has them.
- Copies the result, or a link that restores the whole form.
- Shows the code that prints the same address.

Everything runs in the browser. The page sends no data anywhere.

## Develop

You need the Node version in `.nvmrc` and pnpm.

```sh
pnpm install
pnpm start   # build, then serve build/ on port 3000 and rebuild on changes
pnpm test    # node:test checks
pnpm lint    # oxlint
pnpm format  # oxfmt
pnpm build   # type check and build into build/
```

The page is plain HTML and TypeScript with no bundler. tsc compiles the TypeScript to ES modules, and an import map loads the library in the browser. Refresh the page after a change. [DESIGN.md](DESIGN.md) holds the rules for the page design. [CONTRIBUTING.md](CONTRIBUTING.md) holds the rules for code, markup, tests and the build, and the checks to run before a pull request.

<!-- References -->

[i18n-postal-address]: https://github.com/joaocarmo/i18n-postal-address
[playground]: https://joaocarmo.com/i18n-postal-address-playground
