/**
 *  src/lib/config.js: load-grunt-config-files
 *
 *  Finds and loads the files with the task configurations, and builds the
 *  Grunt configuration from them.
 *
 *  @module load-grunt-config-files/config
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
const util      = require( "node:util" );
const utils     = require( "./utils"   );

/**
 *  The extensions of the files that are loaded.
 *
 *  @constant module:load-grunt-config-files/config.EXTENSIONS
 *  @type {Array<string>}
 */
module.exports.EXTENSIONS = [ ".js", ".cjs", ".json", ".yml", ".yaml" ];

/**
 *  The extensions of the files that Grunt reads as YAML.
 *
 *  @constant module:load-grunt-config-files/config.YAML
 *  @type {Array<string>}
 */
module.exports.YAML = [ ".yml", ".yaml" ];

/**
 *  Returns the files with the task configurations. Subfolders, hidden files
 *  (their names start with a dot) and files with other extensions are left
 *  out.
 *
 *  @function module:load-grunt-config-files/config.findFiles
 *  @param   {string}        folder The absolute path of the folder
 *  @returns {Array<string>}        The absolute paths of the files, sorted by
 *                                  name; empty if there are none
 *  @throws  {Error}                If the folder cannot be read, e.g. because
 *                                  it does not exist; `cause` holds the
 *                                  original error
 */
module.exports.findFiles = function findFiles( folder ) {
  let names;
  try {
    names = fs.readdirSync( folder );
  }
  catch ( error ) {
    throw utils.failed( `Cannot read the folder '${ folder }' (option 'configPath')`, error );
  }
  return names.filter(( name ) => ! name.startsWith( "." ) && module.exports.EXTENSIONS.includes( path.extname( name )))
              .sort()
              .map(( name ) => path.join( folder, name ));
};

/**
 *  Returns the content of package.json, as the property `package`. A byte
 *  order mark at its start is ignored, as npm does (#19).
 *
 *  @function module:load-grunt-config-files/config.loadPackage
 *  @param   {string} folder The absolute path of the folder with package.json
 *  @returns {Object}        `{ package: <content> }`, or `{ }` if the folder
 *                           has no package.json
 *  @throws  {Error}         If package.json cannot be loaded; `cause` holds the
 *                           original error. A `TypeError` if `folder` is `null`
 *                           or `undefined`
 */
module.exports.loadPackage = function loadPackage( folder ) {
  const file = path.join( folder, "package.json" );
  if ( ! fs.existsSync( file )) { return { }; }
  try {
    return { package: JSON.parse( fs.readFileSync( file, "utf8" ).replace( /^\uFEFF/, "" ))};
  }
  catch ( error ) {
    throw utils.failed( `Cannot load '${ file }'`, error );
  }
};

/**
 *  Loads one task configuration. If the file exports a function, it is called
 *  with `grunt` and `options`, and its result is the configuration. Grunt
 *  reads YAML files (`grunt.file.readYAML`), so the package needs no parser of
 *  its own (#7).
 *
 *  @function module:load-grunt-config-files/config.loadTask
 *  @param   {string} file    The absolute path of the file
 *  @param   {grunt}  grunt   The Grunt runtime instance; passed on unchanged,
 *                            and needed for YAML files
 *  @param   {Object} options The data and package.json; passed on unchanged
 *  @returns {Object}         The configuration of the task
 *  @throws  {Error}          If the file cannot be loaded or its function
 *                            throws; `cause` holds the original error
 *  @throws  {TypeError}      If the result is no plain object
 */
module.exports.loadTask = function loadTask( file, grunt, options ) {
  let result;
  try {
    const isYAML   = module.exports.YAML.includes( path.extname( file ));
    const exported = isYAML ? grunt.file.readYAML( file ) : require( file );
    result = ( typeof exported === "function" ) ? exported( grunt, options ) : exported;
  }
  catch ( error ) {
    throw utils.failed( `Cannot load the task configuration '${ file }'`, error );
  }
  if ( ! utils.isPlainObject( result )) {
        throw new TypeError( `Invalid task configuration '${ file }': expected an object, ` +
                             `or a function that returns an object, got ${ util.inspect( result )}` );
  }
  return result;
};

/**
 *  Builds the Grunt configuration: the data, package.json of the working
 *  directory (`package`, unless the data has an entry of this name) and one
 *  entry per file, named like the file without its extension. The data of the
 *  caller is not changed.
 *
 *  @function module:load-grunt-config-files/config.createConfig
 *  @param   {grunt}  grunt              The Grunt runtime instance; passed on
 *                                       to the functions of the files
 *  @param   {Object} options            The checked options, see
 *                                       [toOptions]{@link module:load-grunt-config-files/options.toOptions}
 *  @param   {string} options.configPath The absolute path of the folder
 *  @param   {Object} options.data       The data
 *  @returns {Object}                    The Grunt configuration
 *  @throws  {Error}                     If a file cannot be loaded, or if its
 *                                       name is already in use by another
 *                                       file, by the data or by package.json,
 *                                       or is `__proto__` (#30). A `TypeError`
 *                                       if `options` is `null` or `undefined`
 */
module.exports.createConfig = function createConfig( grunt, options ) {
  const data   = { ...module.exports.loadPackage( process.cwd()), ...options.data };
  const config = { ...data };
  for ( const file of module.exports.findFiles( options.configPath )) {
        const { name } = path.parse( file );
        // The only name that creates no entry: it would replace the prototype of `config` (#30).
        if ( name === "__proto__" ) {
              throw new Error( `Cannot use the task configuration '${ file }': JavaScript reserves the name '${ name }'` );
        }
        if ( Object.hasOwn( config, name )) {
              throw new Error( `Cannot use the task configuration '${ file }': ` +
                               `another file, the option 'data' or package.json already sets '${ name }'` );
        }
        config[ name ] = module.exports.loadTask( file, grunt, data );
  }
  return config;
};
