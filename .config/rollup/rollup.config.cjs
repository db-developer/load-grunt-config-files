/**
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 */
// Rollup configuration of the build (task call_rollup). The input and
// the output file are set by the task configuration (.config/grunt/call_rollup.js,
// option "override"), which takes them from the directories of the Gruntfile.
const commonjs  = require( "@rollup/plugin-commonjs" );

module.exports  = {
  external:   [ "node:fs", "node:path", "node:util" ], // the Node.js modules used in src/lib/
  // ignoreDynamicRequires keeps the require of the task configurations in the
  // bundle; without it, the plugin replaces the call with one that throws
  plugins:    [ commonjs({ ignoreDynamicRequires: true })],
  output: {
    format:     "cjs"
  }
};
