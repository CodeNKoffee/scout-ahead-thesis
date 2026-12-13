# Contributing to Scout Ahead

| | |
|---|---|
| Project site | [scout-ahead.hatemsoliman.dev](https://scout-ahead.hatemsoliman.dev) |
| Repository | [github.com/CodeNKoffee/scout-ahead-thesis](https://github.com/CodeNKoffee/scout-ahead-thesis) |
| Wiki | [Wiki](https://github.com/CodeNKoffee/scout-ahead-thesis/wiki) |
| Report a problem | [New bug report](https://github.com/CodeNKoffee/scout-ahead-thesis/issues/new?template=bug_report.md) |
| Suggest an idea | [New feature request](https://github.com/CodeNKoffee/scout-ahead-thesis/issues/new?template=feature_request.md) |
| Open issues | [Issues](https://github.com/CodeNKoffee/scout-ahead-thesis/issues) · [good first issues](https://github.com/CodeNKoffee/scout-ahead-thesis/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) |
| Pull requests | [Pull requests](https://github.com/CodeNKoffee/scout-ahead-thesis/pulls) |
| Security problem | [Report privately](https://github.com/CodeNKoffee/scout-ahead-thesis/security/advisories/new), never in a public issue |
| What changed | [CHANGELOG.md](CHANGELOG.md) · [Releases](https://github.com/CodeNKoffee/scout-ahead-thesis/releases) |
| Licence | [MIT](LICENSE) for code, [CC BY 4.0](LICENSE-TEXT.md) for the text |
| Maintainer | [Hatem Soliman](https://hatemsoliman.dev) |

Scout Ahead is a research proposal for a planned MSc thesis in robotics. It is one author's work, so this is not a call for co-authors. Careful corrections and good sources are welcome.

## Ground rules

- Be kind. See the [Code of Conduct](CODE_OF_CONDUCT.md).
- Every factual claim needs a source. Link it, and prefer official or primary pages.
- No private data. The repository must never contain employer data, internal screenshots or names of non-public systems.
- The author decides what goes into the proposal. Suggestions may be declined.

## Ways to help

- **Fix a citation:** a wrong page number, year or link. Open an issue with the correct source.
- **Suggest a reading:** a paper, report or book on closing the implementation gap or on the ethics of robotics.
- **Report a build problem:** include your TeX distribution and the first error line.
- **Point out an unclear passage:** say which section and what confused you.

## Local setup

1. [Fork the repository](https://github.com/CodeNKoffee/scout-ahead-thesis/fork) and clone your fork.
2. Install a TeX distribution with `latexmk`, `memoir` and `natbib`.
3. Build the proposal:

   ```bash
   latexmk -pdf main.tex
   ```

4. To regenerate the README images (needs Node, Playwright, Mermaid CLI and Poppler):

   ```bash
   node scripts/readme-media.mjs
   ```

## Change checklist

- [ ] The PDF builds with no undefined citations.
- [ ] New references are in `bibliography/references.bib` with a DOI or URL.
- [ ] If the PDF changed, copy it to `docs/` as well as the repo root.
- [ ] A line is added under **Unreleased** in [CHANGELOG.md](CHANGELOG.md).
- [ ] Wiki pages are edited in `docs/wiki/`, not on the website.

## Style

Short sentences. Plain words. Define each acronym once. British spelling.

## Versions and tags

Releases follow semantic versioning. Each release has an annotated tag such as `v1.0.0`, a matching section in the changelog and a GitHub release. Contributors only add lines under **Unreleased**. Push tags with `git push --follow-tags`.
