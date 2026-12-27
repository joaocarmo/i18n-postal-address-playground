# AGENTS.md

Instructions for coding agents working on `i18n-postal-address-playground`, a web page that formats postal addresses with the `i18n-postal-address` library.

Read these first. They are the rules for every contributor:

- [CONTRIBUTING.md](CONTRIBUTING.md): checks, code, HTML, tests and the build.
- [DESIGN.md](DESIGN.md): how the page looks and behaves. Read it before you change `index.html`, `src/style.css` or any text on the page.

## Before you finish

Run `pnpm check` and report the result of each check. For a change to the page, also run `pnpm start` and look at the page in a browser.

## Pull requests

- A merge to `main` deploys the page.
- List problems you found but did not fix under a "Related, not done" heading in the PR body, each with the file and line.
- Do not edit `build/`, `pnpm-lock.yaml` or `.github/workflows/actions.lock` by hand.
- Never merge a PR, or weaken a check to make it pass.
