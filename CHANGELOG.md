# Changelog

[\[BOTTOM\]](#100---2026-12-29) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[LICENSE\]](LICENSE) • [\[README\]](README.md)

This file records every change that affects users of the package, including changes to what its documentation says. Changes to files that only concern the repository, updates of devDependencies and pure revisions of the documentation (typos, style, rewording) are not recorded. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), with the deviations listed in [docs/design-decisions.md](docs/design-decisions.md); versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased] - \<date\>

### Added

- No additions yet

### Changed

- No changes yet

### Deprecated

- No deprecations yet

### Removed

- No removals yet

### Fixed

- No fixes yet

### Security

- No security fixes yet

## [1.3.1] - \<date\>

### Changed

- `README.md`, `AI.md` and `CHANGELOG.md` no longer link to `AGENTS.md`, which
  is no longer part of the repository (#34)

## [1.3.0] - 2026-12-29

### Fixed

- A file named `__proto__`, e.g. `__proto__.json`, is an error. Before, its
  content took effect, but was missing in the returned configuration, and two
  files with this name did not fail. A run that succeeded by mistake with such
  a file fails now (#30)

## [1.2.0] - 2026-12-29

### Added

- A message names all options that the package does not know, e.g. because of
  a typing error; they are still ignored (#26)

## [1.1.1] - 2026-12-29

### Changed

- The example in the README loads the plugins with `load-grunt-plugin-tasks`
  instead of `load-grunt-tasks` (#15)
- The README, section "Coming from load-grunt-config", names aliases and files
  for several tasks (#20)

### Fixed

- `grunt --verbose` shows the line of a mistake in a `.js` file again; before,
  only the name of the file was known (#19)
- Objects without a prototype, as some parsers return them, are accepted as
  task configurations and as `data` (#19)
- The message for a file `package.js` names `package.json` as a reason, which
  already sets this name (#19)
- A byte order mark at the start of `package.json` is ignored (#19)

## [1.1.0] - 2026-12-29

### Added

- Task configurations can be YAML files. `.yml` and `.yaml` files in the
  folder `configPath` are loaded like `.json` files; before, they were
  ignored. Grunt itself reads them, so the package still has no
  dependencies (#7)
- The README, section "Other formats", shows how a `.js` file reads a format
  the package does not know, with a CSON file as the example (#10)

## [1.0.0] - 2026-12-29

### Added

- Initial version: loads the Grunt configuration from a folder with one
  `.js`, `.cjs` or `.json` file per task, with the options `configPath` and
  `data` (#1)

[\[TOP\]](#changelog) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[LICENSE\]](LICENSE) • [\[README\]](README.md)

<!-- markdownlint-configure-file { "MD024": { "siblings_only": true }, "template-version": "2026-12-17 21:44" } -->
