/**
 *  src/lib/options.js: load-grunt-config-files
 *
 *  Checks the options of the package and sets their defaults.
 *
 *  @module load-grunt-config-files/options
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

const path      = require( "node:path" );
const utils     = require( "./utils"   );

/**
 *  The default of the option `configPath`, relative to the working directory.
 *
 *  @constant module:load-grunt-config-files/options.DEFAULTPATH
 *  @type {string}
 *  @default
 */
module.exports.DEFAULTPATH = "grunt";

/**
 *  Returns the object `value`.
 *
 *  @function module:load-grunt-config-files/options.toObject
 *  @param   {Object}    [value] The value of the option
 *  @param   {string}    name    The name of the option, for the error message
 *  @returns {Object}            `value` itself; a new `{ }` if it is `null` or
 *                               `undefined`
 *  @throws  {TypeError}         If `value` is set, but no plain object
 */
module.exports.toObject = function toObject( value, name ) {
  const object = value ?? { };
  if ( ! utils.isPlainObject( object )) { throw utils.invalid( name, "an object", value ); }
  return object;
};

/**
 *  Returns the absolute path of the folder with the task configurations.
 *
 *  @function module:load-grunt-config-files/options.toPath
 *  @param   {string}    [value] The value of the option `configPath`; a
 *                               relative path starts at the working directory
 *  @returns {string}            The absolute path; the one of `DEFAULTPATH` if
 *                               `value` is `null` or `undefined`
 *  @throws  {TypeError}         If `value` is set, but no non-empty string
 */
module.exports.toPath = function toPath( value ) {
  const folder = value ?? module.exports.DEFAULTPATH;
  if (( typeof folder !== "string" ) || ( folder === "" )) {
        throw utils.invalid( "configPath", "a non-empty string", value );
  }
  return path.resolve( folder );
};

/**
 *  Returns the names of the options that the package does not know, e.g.
 *  because of a typing error (#26). An option that is not set (`undefined`,
 *  `null`) is left out.
 *
 *  @function module:load-grunt-config-files/options.getUnknownOptions
 *  @param   {Object}        [options] The options of the caller
 *  @returns {Array<string>}           The names; empty if `options` is `null` or
 *                                     `undefined`
 */
module.exports.getUnknownOptions = function getUnknownOptions( options ) {
  return Object.entries( options ?? { })
               .filter(([ name, value ]) => ! [ "configPath", "data" ].includes( name ) && ( value ?? null ) !== null )
               .map((   [ name ]        ) => name );
};

/**
 *  Returns the checked options with their defaults. Unknown options are left
 *  out, see `getUnknownOptions`.
 *
 *  @function module:load-grunt-config-files/options.toOptions
 *  @param   {Object}    [options]            The options of the caller
 *  @param   {string}    [options.configPath] See `toPath`
 *  @param   {Object}    [options.data]       See `toObject`
 *  @returns {{configPath: string, data: Object}} The absolute path of the
 *                                            folder and the data
 *  @throws  {TypeError}                      If `options` or one of its values
 *                                            is set, but invalid
 */
module.exports.toOptions = function toOptions( options ) {
  const { configPath, data } = module.exports.toObject( options, "options" );
  return { configPath: module.exports.toPath( configPath ), data: module.exports.toObject( data, "data" )};
};
