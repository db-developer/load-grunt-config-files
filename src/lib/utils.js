/**
 *  src/lib/utils.js: load-grunt-config-files
 *
 *  Helper functions of the modules options and config: the check for a plain
 *  object and the error for an invalid option value.
 *
 *  @module load-grunt-config-files/utils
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

const util      = require( "node:util" );

/**
 *  Returns the error for an invalid option value.
 *
 *  @function module:load-grunt-config-files/utils.invalid
 *  @param   {string}    path     The name of the option, e.g. `configPath`
 *  @param   {string}    expected The valid values, e.g. `an object`
 *  @param   {*}         value    The invalid value
 *  @returns {TypeError}          The error with the message
 *                                `Invalid value for option '<path>': expected <expected>, got <value>`;
 *                                `value` is shown as `util.inspect` shows it,
 *                                `null` and `undefined` in `path` and
 *                                `expected` as text
 */
module.exports.invalid = function invalid( path, expected, value ) {
  return new TypeError( `Invalid value for option '${ path }': expected ${ expected }, got ${ util.inspect( value )}` );
};

/**
 *  Returns whether `value` is a plain object, e.g. an object literal or an
 *  object from a JSON file.
 *
 *  @function module:load-grunt-config-files/utils.isPlainObject
 *  @param   {*}       value The value to test
 *  @returns {boolean}       `true` for a plain object; `false` for anything
 *                           else, also `null`, `undefined`, arrays, functions,
 *                           promises, instances of a class and ES modules
 */
module.exports.isPlainObject = function isPlainObject( value ) {
  return ( typeof value === "object" ) && ( value !== null ) &&
         ( Object.getPrototypeOf( value ) === Object.prototype );
};
