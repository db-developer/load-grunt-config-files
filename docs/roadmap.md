# Roadmap

[\[BOTTOM\]](#feedback) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

Where `load-grunt-config-files` is meant to go: the goal of its further
development, the current state, the planned releases, known limits and
collected ideas. Nothing here is a promise. There are no dates, the
content of a planned release can change, and an idea is not a decision.
Work is tracked as issues in the repository; released changes are listed
in [CHANGELOG.md](../CHANGELOG.md).

## Goal

The one place that turns a folder of task configurations into a Grunt
configuration, for all Grunt projects of the developer: small, without
dependencies, and with errors that name the file. It replaces
`load-grunt-config`, which is no longer maintained, for projects that use its
options `configPath` and `data`.

## Current state

- One function loads the `.js`, `.cjs` and `.json` files of a folder, calls
  exported functions with Grunt and shared values, and initializes Grunt.
- Invalid options, unreadable files, files without a configuration and names
  that are used twice are errors.
- The packed package is tested with the current and with the lowest supported
  version of Grunt, including the examples of the README.

## Planned releases

The README, section [versioning](../README.md#versioning), defines what a
major, a minor and a patch release may change. Patch releases are not
planned: they follow when a bug is fixed.

| Version | Kind | Topic | State |
| --- | --- | --- | --- |
| 1.0.0 | major | First release | implemented, not released |

<!-- volatile begin: legend of the marks; check it on every update, do not copy it unchanged -->

📦 implemented, waiting for the release

<!-- volatile end -->

### 1.0.0: first release

- 📦 **Load the Grunt configuration from one file per task.** The Gruntfile
  calls one function with the folder of the task configurations and the
  values they share
  ([#1](https://github.com/db-developer/load-grunt-config-files/issues/1)).

## Known limits

- Task configurations are CommonJS modules or JSON files. ES modules are
  rejected.
- The whole folder is loaded on every start of Grunt, also the
  configurations of tasks that do not run.
- `package.json` is read from the working directory. A Gruntfile that changes
  the working directory before the call can pass `package` in `data`.
- Newer versions of Node.js and Grunt are allowed without an upper bound,
  but not tested.

## Ideas and open questions

None yet.

## Feedback

Do you feel this page is missing essential information? Found a typo?
Please file an issue in the repository of this project.

[\[TOP\]](#roadmap) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

<!-- template version: 2026-12-28 08:38 -->
