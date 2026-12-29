/**
 *  src/test/lib/90.00.index.spec.js: load-grunt-config-files
 *
 *  Tests for the entry point of the package, lib/index.js, with the real Grunt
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
const grunt     = require( "grunt" );
const constants = require( "./00.00.constants" );
const pkg       = require( "../../../package.json" );

describe( "90.00.index.spec.js", function () {
  const loadConfigFiles = require( "../../lib/index" );

  // initConfig replaces the configuration of this process
  let saved;
  before( function () { saved = grunt.config.data; });
  after(  function () { grunt.initConfig( saved ); });

  describe( "Testing exports of module 'index' (#1)", function () {
    it( "the module should be the function 'loadConfigFiles'", function () {
        expect( loadConfigFiles ).not.to.be( undefined  );
        expect( loadConfigFiles ).not.to.be( null       );
        expect( loadConfigFiles ).to.be.a(   "function" );
    });
  });

  describe( "Testing function 'loadConfigFiles' (#1)", function () {
    [ null, undefined ].forEach(( unset ) => {
      it( `should throw a TypeError if 'grunt' is ${ unset }`, function () {
          expect(() => { loadConfigFiles( unset, { configPath: constants.VALID }); }).to.throwException(( error ) => {
            expect( error ).to.be.a( TypeError );
          });
      });
      it( `should use the folder 'grunt' of the working directory if 'options' is ${ unset }`, function () {
          // this repository has no such folder
          expect(() => { loadConfigFiles( grunt, unset ); }).to.throwException(( error ) => {
            expect( error.message ).to.contain( `Cannot read the folder '${ path.join( process.cwd(), "grunt" )}'` );
          });
      });
    });
    it( "should initialize Grunt with the configuration, and return it", function () {
        const config = loadConfigFiles( grunt, { configPath: constants.VALID, data: { BUILDDIR: "build" }});
        expect( grunt.config.data ).to.be( config );
        expect( config.alpha.called.grunt ).to.be( grunt );
    });
    it( "should let Grunt expand templates with the data and package.json", function () {
        loadConfigFiles( grunt, { configPath: constants.VALID, data: { BUILDDIR: "build" }});
        expect( grunt.config.get( "gamma.build.src" )).to.be( `build/${ pkg.name }` );
    });
    it( "should let Grunt expand templates in a YAML file (#7)", function () {
        loadConfigFiles( grunt, { configPath: constants.YAML, data: { BUILDDIR: "build" }});
        expect( grunt.config.get( "delta.build.src" )).to.be( `build/${ pkg.name }` );
    });
    it( "should load the example of the README, a .js file that reads a CSON file (#10)", function () {
        const config = loadConfigFiles( grunt, { configPath: constants.CSON, data: { BUILDDIR: "build" }});
        expect( config ).to.only.have.keys( "copy", "BUILDDIR", "package" );
        expect( grunt.config.get( "copy" )).to.eql({ build: { src: "README.md", dest: `build/${ pkg.name }.md` }});
    });
    it( "should accept a relative path", function () {
        const config = loadConfigFiles( grunt, { configPath: path.relative( process.cwd(), constants.VALID )});
        expect( config ).to.only.have.keys( "alpha", "beta", "gamma", "package" );
    });
    it( "should name all unknown options in one message, and ignore them (#26)", function () {
        const before = [ grunt.fail.errorcount, grunt.fail.warncount ];
        let   config;
        const output = constants.outputOf( grunt, () => {
          config = loadConfigFiles( grunt, { configPath: constants.YAML, date: { BUILDDIR: "build" }, init: false });
        });
        expect( output ).to.be( "Warning: load-grunt-config-files ignores options that it does not know: 'date', 'init'. Check their spelling.\n" );
        expect( config ).to.only.have.keys( "delta", "epsilon", "package" );
        expect( grunt.config.data ).to.be( config );
        expect( [ grunt.fail.errorcount, grunt.fail.warncount ]).to.eql( before );
    });
    it( "should name an unknown option also if the default folder does not exist (#26)", function () {
        let   error;
        const output = constants.outputOf( grunt, () => {
          error = constants.getError(() => { loadConfigFiles( grunt, { configpath: constants.VALID }); });
        });
        expect( output ).to.contain( "'configpath'" );
        expect( error.message ).to.contain( "Cannot read the folder" );
    });
    it( "should print nothing if all options are known, whatever 'data' contains (#26)", function () {
        expect( constants.outputOf( grunt, () => {
          loadConfigFiles( grunt, { configPath: constants.YAML, data: { init: false, unknown: 1 }, init: undefined });
        })).to.be( "" );
    });
    it( "should not change the configuration of Grunt if a file fails", function () {
        const before = grunt.config.data;
        const error  = constants.getError(() => { loadConfigFiles( grunt, { configPath: constants.INVALID }); });
        expect( error ).to.be.an( Error );
        expect( error.message ).to.contain( "array.json" );
        expect( grunt.config.data ).to.be( before );
    });
  });
});
