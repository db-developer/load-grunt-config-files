/**
 *  src/test/lib/00.00.constants.js: load-grunt-config-files
 *
 *  Shared folders of the tests, and a helper that writes files into the folder
 *  for temporary files.
 *
 *//*
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
"use strict";

const fs        = require( "node:fs"   );
const path      = require( "node:path" );

const TEMPLATES = path.resolve( __dirname, "../templates" );
const TMP       = path.resolve( __dirname, "../tmp"       );

/** The folders in src/test/templates/config/. */
module.exports.VALID   = path.join( TEMPLATES, "config", "valid"   );
module.exports.INVALID = path.join( TEMPLATES, "config", "invalid" );
module.exports.TWICE   = path.join( TEMPLATES, "config", "twice"   );
module.exports.YAML    = path.join( TEMPLATES, "config", "yaml"    );
module.exports.CSON    = path.join( TEMPLATES, "config", "cson"    );

/** A folder with a package.json. */
module.exports.PROJECT = path.join( TEMPLATES, "project" );

/** Creates a folder in src/test/tmp/ with the given files, and returns its path. */
module.exports.createFolder = function createFolder( name, files = { }) {
  const folder = path.join( TMP, name );
  fs.mkdirSync( folder, { recursive: true });
  Object.entries( files ).forEach(([ file, content ]) => { fs.writeFileSync( path.join( folder, file ), content ); });
  return folder;
};

/** Returns the error that a function throws, or undefined. */
module.exports.getError = function getError( run ) {
  try { run(); }
  catch ( error ) { return error; }
  return undefined;
};
