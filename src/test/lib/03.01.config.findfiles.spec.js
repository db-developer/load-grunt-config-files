/**
 *  src/test/lib/03.01.config.findfiles.spec.js: load-grunt-config-files
 *
 *  Tests for function findFiles of lib/config.js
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
const constants = require( "./00.00.constants" );

describe( "03.01.config.findfiles.spec.js - Testing function 'findFiles' of module 'lib/config.js' (#1)", function () {
  const { findFiles } = require( "../../lib/config" );

  [ null, undefined ].forEach(( unset ) => {
    it( `should throw if 'folder' is ${ unset }`, function () {
        expect(() => { findFiles( unset ); }).to.throwException(( error ) => {
          expect( error.message ).to.contain( `Cannot read the folder '${ unset }' (option 'configPath')` );
          expect( error.cause   ).to.be.a( TypeError );
        });
    });
  });
  it( "should return the .js, .cjs and .json files, sorted, without hidden files, other files and subfolders", function () {
      expect( findFiles( constants.VALID ))
            .to.eql([ "alpha.js", "beta.cjs", "gamma.json" ].map(( file ) => path.join( constants.VALID, file )));
  });
  it( "should return the .yml and .yaml files (#7)", function () {
      expect( findFiles( constants.YAML ))
            .to.eql([ "delta.yml", "epsilon.yaml" ].map(( file ) => path.join( constants.YAML, file )));
  });
  it( "should return an empty array for an empty folder", function () {
      expect( findFiles( constants.createFolder( "empty" ))).to.eql([ ]);
  });
  it( "should throw if the folder does not exist, and name the folder and the option", function () {
      const folder = path.join( constants.VALID, "missing" );
      expect(() => { findFiles( folder ); }).to.throwException(( error ) => {
        expect( error.message    ).to.contain( `Cannot read the folder '${ folder }' (option 'configPath'): ` );
        expect( error.cause.code ).to.be( "ENOENT" );
      });
  });
});
