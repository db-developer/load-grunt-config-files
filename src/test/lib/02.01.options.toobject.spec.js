/**
 *  src/test/lib/02.01.options.toobject.spec.js: load-grunt-config-files
 *
 *  Tests for function toObject of lib/options.js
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

describe( "02.01.options.toobject.spec.js - Testing function 'toObject' of module 'lib/options.js' (#1)", function () {
  const { toObject } = require( "../../lib/options" );

  [ null, undefined ].forEach(( unset ) => {
    it( `should return an empty object if 'value' is ${ unset }`, function () {
        expect( toObject( unset, "data" )).to.eql({ });
    });
    it( `should name 'path' as ${ unset } if it is ${ unset }`, function () {
        expect(() => { toObject( 1, unset ); }).to.throwException(( error ) => {
          expect( error.message ).to.be( `Invalid value for option '${ unset }': expected an object, got 1` );
        });
    });
  });
  it( "should return the object itself", function () {
      const value = { a: 1 };
      expect( toObject( value, "data" )).to.be( value );
  });
  [ [ "text", "'text'" ], [ false, "false" ], [[ ], "[]" ]].forEach(([ value, text ]) => {
    it( `should throw a TypeError for ${ text }`, function () {
        expect(() => { toObject( value, "data" ); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
          expect( error.message ).to.be( `Invalid value for option 'data': expected an object, got ${ text }` );
        });
    });
  });
  it( "should return an object without a prototype (#19)", function () {
      const value = Object.create( null );
      expect( toObject( value, "data" )).to.be( value );
  });
});
