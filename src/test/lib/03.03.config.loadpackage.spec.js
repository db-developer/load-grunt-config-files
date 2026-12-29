/**
 *  src/test/lib/03.03.config.loadpackage.spec.js: load-grunt-config-files
 *
 *  Tests for function loadPackage of lib/config.js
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
const constants = require( "./00.00.constants" );

describe( "03.03.config.loadpackage.spec.js - Testing function 'loadPackage' of module 'lib/config.js' (#1)", function () {
  const { loadPackage } = require( "../../lib/config" );

  [ null, undefined ].forEach(( unset ) => {
    it( `should throw a TypeError if 'folder' is ${ unset }`, function () {
        expect(() => { loadPackage( unset ); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
        });
    });
  });
  it( "should return the content of package.json as 'package'", function () {
      expect( loadPackage( constants.PROJECT ))
            .to.eql({ package: { name: "project", version: "1.2.3", private: true }});
  });
  it( "should return an empty object if the folder has no package.json", function () {
      expect( loadPackage( constants.VALID )).to.eql({ });
  });
  it( "should ignore a byte order mark at the start of package.json (#19)", function () {
      const folder = constants.createFolder( "bom", { "package.json": "\uFEFF{ \"name\": \"bom\" }" });
      expect( loadPackage( folder )).to.eql({ package: { name: "bom" }});
  });
  it( "should throw if package.json is broken, name the file and keep the original error in 'cause'", function () {
      const folder = constants.createFolder( "brokenpackage", { "package.json": "{ \"name\": " });
      expect(() => { loadPackage( folder ); }).to.throwException(( error ) => {
        expect( error.message ).to.contain( "Cannot load '" );
        expect( error.message ).to.contain( "package.json': SyntaxError: " );
        expect( error.cause   ).to.be.a( SyntaxError );
      });
  });
});
