# load-grunt-config-files

**Keeps your Gruntfile short: one file per task instead of one large `grunt.initConfig()`.**

[![npm version](https://img.shields.io/npm/v/load-grunt-config-files?color=blue)](https://www.npmjs.com/package/load-grunt-config-files)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![jsdoc](https://img.shields.io/static/v1?label=jsdoc&message=%20api%20&color=blue)](https://jsdoc.app/)
[![Built with Grunt](https://cdn.gruntjs.com/builtwith.svg)](https://gruntjs.com/)
![Build & Test](https://github.com/db-developer/load-grunt-config-files/actions/workflows/ci.yml/badge.svg)
[![codecov](https://codecov.io/gh/db-developer/load-grunt-config-files/branch/master/graph/badge.svg)](https://codecov.io/gh/db-developer/load-grunt-config-files)

[\[BOTTOM\]](#contributing) • [\[AGENTS\]](AGENTS.md) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[CHANGELOG\]](CHANGELOG.md) • [\[LICENSE\]](LICENSE)

[Overview](#overview) • [Features](#features) • [Quick Start](#quick-start) • [Usage](#usage) • [Configuration](#configuration) • [Scope](#what-this-package-does-not-do) • [Versioning](#versioning)

---

## Overview

`load-grunt-config-files` reads a folder with one configuration file per
task, builds the [Grunt](https://gruntjs.com/) configuration from it and
calls `grunt.initConfig()`. The name of a file is the name of its task:
`clean.js` configures the task `clean`.

It is not a Grunt plugin with a task of its own: your Gruntfile calls it.

## Features

- **One file per task:** as a `.js`, `.cjs`, `.json`, `.yml` or `.yaml` file.
- **Shared values:** the option `data` reaches every configuration, as a
  parameter in JavaScript and as a template (`<%= NAME %>`) in every file.
  The content of your `package.json` is always included, as `package`.
- **Errors with a name:** a file that cannot be loaded, or that does not
  give a configuration, is reported with its path and the reason.
- **No dependencies:** only Grunt itself, as a peer dependency.

## Quick Start

### Prerequisites

- Node.js \>= 24
- Grunt \>= 1.3.0

Grunt is a peer dependency: your project chooses its version. The lower
bound is the oldest version this package was tested with. Newer versions,
also new major versions, are allowed but not tested; you use them at your
own risk.

### Installation

```bash
npm install --save-dev load-grunt-config-files
```

## Usage

The example has a Gruntfile and three task configurations:

```text
Gruntfile.js
package.json
config/grunt/clean.js
config/grunt/copy.json
config/grunt/mkdir.yml
```

The Gruntfile loads the folder `config/grunt/`. The plugins are loaded by
[load-grunt-plugin-tasks](https://www.npmjs.com/package/load-grunt-plugin-tasks)
here; `grunt.loadNpmTasks()` works as well.

```javascript
// Gruntfile.js
const path = require( "node:path" );

module.exports = function( grunt ) {
  require( "load-grunt-config-files" )( grunt, {
    configPath: path.join( __dirname, "config", "grunt" ),
    data:       { BUILDDIR: "build" }
  });
  require( "load-grunt-plugin-tasks" )( grunt );

  grunt.registerTask( "default", [ "clean", "mkdir", "copy" ]);
};
```

A JavaScript file exports the configuration of its task, or a function that
returns it. The function gets Grunt and the values of `data`:

```javascript
// config/grunt/clean.js
module.exports = function( grunt, options ) {
  return {
    build: { src: [ `${ options.BUILDDIR }/` ]}
  };
};
```

A JSON file holds the configuration itself. Grunt replaces the templates when
the task runs:

```json
{
  "build": {
    "src":  "README.md",
    "dest": "<%= BUILDDIR %>/docs/<%= package.name %>.md"
  }
}
```

A YAML file does the same, and can have comments. Put templates in quotes:

```yaml
# config/grunt/mkdir.yml
build:
  options:
    create:
      - "<%= BUILDDIR %>/docs"   # copy.json writes into this folder
```

### Other formats

The package does not read other formats, but a `.js` file can do it: it reads
the file with a parser of your choice and returns the content. This example
uses [cson-parser](https://www.npmjs.com/package/cson-parser), which your
project has to install, for a CSON file:

```javascript
// config/grunt/copy.js
const fs   = require( "node:fs"     );
const path = require( "node:path"   );
const CSON = require( "cson-parser" );

module.exports = function() {
  return CSON.parse( fs.readFileSync( path.join( __dirname, "copy.cson" ), "utf8" ));
};
```

```coffeescript
# config/grunt/copy.cson
build:
  src:  "README.md"
  dest: "<%= BUILDDIR %>/<%= package.name %>.md"
```

The CSON file can be in the same folder, because the package ignores its
extension.

### Coming from load-grunt-config

If your Gruntfile calls
[load-grunt-config](https://www.npmjs.com/package/load-grunt-config) with
`configPath` and `data` only, and your configurations are `.js`, `.json` or
YAML files, change the name of the package in the `require` call. Then check
these points:

- `load-grunt-config` also loads the plugins, this package does not. Call
  `load-grunt-plugin-tasks` or `grunt.loadNpmTasks()` in the Gruntfile.
- `load-grunt-config` registers the tasks that a file `aliases.*` lists. For
  this package, it is a file like any other: register these tasks in the
  Gruntfile with `grunt.registerTask()`, and remove the file.
- For `load-grunt-config`, a file such as `release-tasks.js` holds the target
  `release` of several tasks. This package reads one file per task: move each
  target into the file of its task.
- Other options of `load-grunt-config`, e.g. `init`, `jitGrunt` or
  `overridePath`, are ignored, and a message names them.
- Mistakes that were accepted before now fail, see
  [errors](#errors).

## Configuration

```javascript
const config = require( "load-grunt-config-files" )( grunt, options );
```

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `configPath` | a non-empty string | `"grunt"` | The folder with the task configurations. A relative path starts at the working directory, which is the folder of the Gruntfile unless you change it. |
| `data` | an object | `{ }` | Values for the task configurations. The object is not changed. |

`undefined` and `null` count as not set, also for `options` itself. Options
the package does not know are ignored; one message names all of them, so that
you notice a typing error. The names of the values in `data` are up to you and
are not checked. The call returns the configuration that it passed to
`grunt.initConfig()`.

### Files

- Files with the extensions `.js`, `.cjs`, `.json`, `.yml` and `.yaml` are
  loaded, in the order of their names. Other files, hidden files (their names start with a
  dot) and subfolders are ignored.
- JavaScript files are loaded with `require`. They are CommonJS modules; in
  a package with `"type": "module"`, name them `.cjs`.
- YAML files are read by Grunt itself, with `grunt.file.readYAML()`.
- A function is called with `( grunt, options )`. `options` holds the values
  of `data` and `package`, the content of the `package.json` in the working
  directory. An entry `package` in `data` takes precedence.

### Grunt configuration

The configuration has one entry per file, and the entries of `data` and
`package` next to them. Templates such as `<%= package.version %>` can
therefore use them in every task.

### Errors

An error stops the call, before the configuration of Grunt is changed:

| Reason | Message starts with |
| --- | --- |
| An option has an invalid value | `Invalid value for option '<option>'` |
| The folder does not exist or cannot be read | `Cannot read the folder '<path>'` |
| A file cannot be loaded, or its function throws | `Cannot load the task configuration '<path>'` |
| A file does not give an object, e.g. because of a missing `return` | `Invalid task configuration '<path>'` |
| Two files, or a file and `data`, use the same name; `package` is always in use, by `package.json` | `Cannot use the task configuration '<path>'` |
| A file is named `__proto__`, e.g. `__proto__.json`; JavaScript reserves this name | `Cannot use the task configuration '<path>'` |
| `package.json` cannot be read | `Cannot load '<path>'` |

An empty folder is no error. If another error is the reason, `cause` holds it.
Start Grunt with `--verbose` to see the line of a mistake in a JavaScript file:
the stack that Grunt prints then contains the original error.

## What This Package Does Not Do

To avoid misunderstandings, `load-grunt-config-files` intentionally does
**not**:

- load plugins (use `load-grunt-plugin-tasks` or `grunt.loadNpmTasks()`)
- register tasks or aliases (use `grunt.registerTask()`); a file `aliases.js`
  has no special meaning
- merge several folders or several files of one task
- read other formats such as CSON or CoffeeScript (see [other formats](#other-formats))

## Documentation & Resources

- [Changelog](CHANGELOG.md) – Version history and release notes
- [Roadmap](docs/roadmap.md) – Goal, planned releases, known limits and ideas
- [API](docs/api.index.md) – Generated documentation of the modules
- [Grunt tasks](docs/grunt.md) – Test and build the package from its sources
- [Frameworks](docs/frameworks.md) – Tools used for testing and building
- [Design decisions](docs/design-decisions.md) – Why the project deviates from common practice
- [Obsidian](docs/obsidian.md) – The documentation as a vault
- [AI Guidelines](AI.md) – About AI-assisted development in this repository
- [Agents](AGENTS.md) – Project information to be used by AI agents
- [License](LICENSE) – Full license text

## Versioning

`load-grunt-config-files` follows [Semantic Versioning](https://semver.org/).

The public interface of `load-grunt-config-files` is:

- the exported function, its options with their defaults and accepted values,
  and its return value (see [configuration](#configuration))
- which [files](#files) are loaded, and how their functions are called
- the content of the [Grunt configuration](#grunt-configuration)
- the cases that are [errors](#errors)
- the supported Node.js version (`engines` in `package.json`) and the
  lowest supported version of Grunt (`peerDependencies` in `package.json`)

Not part of the public interface:

- the modules in `src/lib/` and the API documentation generated from them
- the wording of the messages

Changes are classified as follows:

- **Major:** removing or renaming an option; changing a documented default
  or documented behavior; making a call fail where it succeeded before, or
  the other way round, except for the bug fixes named under Minor; raising
  the minimum Node.js version or the lower bound of the peer dependency.
- **Minor:** new options, additional accepted values, further file formats;
  marking a part of the public interface as deprecated without removing it;
  bug fixes that restore documented behavior but can make a run fail that
  succeeded by mistake before; the CHANGELOG names them.
- **Patch:** bug fixes that restore documented behavior; documentation;
  internal changes and changes to build and tests that leave the public
  interface unchanged; updates of `devDependencies`.
- In doubt, a change is major.

Breaking changes are announced: before a major release removes or changes a
part of the public interface, a minor release marks it as deprecated, in
this README and in the section "Deprecated" of the [CHANGELOG](CHANGELOG.md).
Issues for a breaking change carry the label `breaking`.

## Contributing

Contributions are welcome! Please check out the [Contribution Guidelines](docs/contributing.md) or open an issue on [GitHub](https://github.com/db-developer/load-grunt-config-files/issues).

[\[TOP\]](#load-grunt-config-files) • [\[AGENTS\]](AGENTS.md) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[CHANGELOG\]](CHANGELOG.md) • [\[LICENSE\]](LICENSE)
