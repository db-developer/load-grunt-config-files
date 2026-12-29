/**
 *  src/test/lib/02.03.options.tooptions.spec.js: load-grunt-config-files
 *
 *  Tests for function toOptions of lib/options.js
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

describe( "02.03.options.tooptions.spec.js - Testing function 'toOptions' of module 'lib/options.js' (#1)", function () {
  const { toOptions } = require( "../../lib/options" );
  const defaults      = { configPath: path.join( process.cwd(), "grunt" ), data: { }};

  [ null, undefined ].forEach(( unset ) => {
    it( `should return the defaults if 'options' is ${ unset }`, function () {
        expect( toOptions( unset )).to.eql( defaults );
    });
    it( `should return the defaults if all options are ${ unset }`, function () {
        expect( toOptions({ configPath: unset, data: unset })).to.eql( defaults );
    });
  });
  it( "should return the values that are set, and ignore unknown options", function () {
      expect( toOptions({ configPath: __dirname, data: { a: 1 }, init: false }))
            .to.eql({ configPath: __dirname, data: { a: 1 }});
  });
  [
    [ "text",             "Invalid value for option 'options': expected an object, got 'text'"            ],
    [ { configPath: 1 },  "Invalid value for option 'configPath': expected a non-empty string, got 1"     ],
    [ { data: "text" },   "Invalid value for option 'data': expected an object, got 'text'"               ]
  ].forEach(([ options, message ]) => {
    it( `should throw: ${ message }`, function () {
        expect(() => { toOptions( options ); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
          expect( error.message ).to.be( message );
        });
    });
  });
});
