/**
 *  src/test/lib/01.03.utils.failed.spec.js: load-grunt-config-files
 *
 *  Tests for function failed of lib/utils.js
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

const expect    = require( "expect.js" );

describe( "01.03.utils.failed.spec.js - Testing function 'failed' of module 'lib/utils.js' (#19)", function () {
  const { failed } = require( "../../lib/utils" );

  [ null, undefined ].forEach(( unset ) => {
    it( `should name 'message' as ${ unset } if it is ${ unset }`, function () {
        expect( failed( unset, new Error( "reason" )).message ).to.be( `${ unset }: Error: reason` );
    });
    it( `should name 'cause' as ${ unset } if it is ${ unset }, also in the stack`, function () {
        const error = failed( "Cannot load", unset );
        expect( error.message ).to.be( `Cannot load: ${ unset }` );
        expect( error.cause   ).to.be( unset );
        expect( error.stack   ).to.contain( `\nCaused by: ${ unset }` );
    });
  });
  it( "should return an error with the original error in 'cause'", function () {
      const cause = new RangeError( "reason" );
      const error = failed( "Cannot load", cause );
      expect( error         ).to.be.an( Error );
      expect( error.message ).to.be( "Cannot load: RangeError: reason" );
      expect( error.cause   ).to.be( cause );
  });
  it( "should append the stack of the original error to the own stack", function () {
      const cause = new RangeError( "reason" );
      const { stack } = failed( "Cannot load", cause );
      expect( stack ).to.match( /^Error: Cannot load: RangeError: reason\n +at / );
      expect( stack.endsWith( `\nCaused by: ${ cause.stack }` )).to.be( true );
  });
  it( "should accept a thrown value that is no error", function () {
      const error = failed( "Cannot load", "text" );
      expect( error.message ).to.be( "Cannot load: text" );
      expect( error.stack   ).to.contain( "\nCaused by: text" );
  });
});
