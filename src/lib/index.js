/**
 *  src/lib/index.js: load-grunt-config-files
 *
 *  The entry point of the package. It offers the public interface: the
 *  module is the function `loadConfigFiles`.
 *
 *  @module load-grunt-config-files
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

const config    = require( "./config"  );
const options   = require( "./options" );

/**
 *  Loads the Grunt configuration from a folder with one file per task, and
 *  initializes Grunt with it (`grunt.initConfig`). It does not load any
 *  plugins. Options that the package does not know are ignored; one message
 *  names all of them (#26).
 *
 *  @alias   module:load-grunt-config-files
 *  @param   {grunt}  grunt              The Grunt runtime instance
 *  @param   {Object} [opts]             The options
 *  @param   {string} [opts.configPath]  The folder with the task
 *                                       configurations; a relative path starts
 *                                       at the working directory. Default:
 *                                       `grunt`
 *  @param   {Object} [opts.data]        Values for the task configurations:
 *                                       passed on to their functions, and part
 *                                       of the Grunt configuration
 *  @returns {Object}                    The Grunt configuration
 *  @throws  {Error}                     If an option is invalid, or the folder
 *                                       or one of its files cannot be loaded;
 *                                       the configuration of Grunt is not
 *                                       changed then. A `TypeError` if `grunt`
 *                                       is `null` or `undefined`
 */
module.exports = function loadConfigFiles( grunt, opts ) {
  const checked = options.toOptions( opts );
  const unknown = options.getUnknownOptions( opts ).map(( name ) => `'${ name }'` );
  if ( unknown.length > 0 ) {
       grunt.log.writeln( `Warning: load-grunt-config-files ignores options that it does not know: ${ unknown.join( ", " )}. Check their spelling.` );
  }
  const result  = config.createConfig( grunt, checked );
  grunt.initConfig( result );
  return result;
};
