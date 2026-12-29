/**
 *  src/test/lib/02.02.options.topath.spec.js: load-grunt-config-files
 *
 *  Tests for function toPath of lib/options.js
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
const expect    = require( "expect.js" );

describe( "02.02.options.topath.spec.js - Testing function 'toPath' of module 'lib/options.js' (#1)", function () {
  const { toPath } = require( "../../lib/options" );

  [ null, undefined ].forEach(( unset ) => {
    it( `should return the folder 'grunt' of the working directory if 'value' is ${ unset }`, function () {
        expect( toPath( unset )).to.be( path.join( process.cwd(), "grunt" ));
    });
  });
  it( "should resolve a relative path from the working directory", function () {
      expect( toPath( "config/grunt" )).to.be( path.join( process.cwd(), "config", "grunt" ));
  });
  it( "should keep an absolute path", function () {
      expect( toPath( __dirname )).to.be( __dirname );
  });
  [ [ "", "''" ], [ 1, "1" ], [[ "grunt" ], "[ 'grunt' ]" ]].forEach(([ value, text ]) => {
    it( `should throw a TypeError for ${ text }`, function () {
        expect(() => { toPath( value ); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
          expect( error.message ).to.be( `Invalid value for option 'configPath': expected a non-empty string, got ${ text }` );
        });
    });
  });
});
