/**
 *  src/test/lib/03.04.config.createconfig.spec.js: load-grunt-config-files
 *
 *  Tests for function createConfig of lib/config.js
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
const grunt     = require( "grunt"     );
const constants = require( "./00.00.constants" );
const pkg       = require( "../../../package.json" );

describe( "03.04.config.createconfig.spec.js - Testing function 'createConfig' of module 'lib/config.js' (#1)", function () {
  const { createConfig } = require( "../../lib/config" );

  [ null, undefined ].forEach(( unset ) => {
    it( `should pass 'grunt' on unchanged if it is ${ unset }`, function () {
        const config = createConfig( unset, { configPath: constants.VALID, data: { }});
        expect( config.alpha.called.grunt ).to.be( unset );
    });
    it( `should throw a TypeError if 'options' is ${ unset }`, function () {
        expect(() => { createConfig({ }, unset ); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
        });
    });
  });
  it( "should contain one entry per file, the data and package.json of the working directory", function () {
      const config = createConfig({ }, { configPath: constants.VALID, data: { BUILDDIR: "build" }});
      expect( config ).to.only.have.keys( "alpha", "beta", "gamma", "BUILDDIR", "package" );
      expect( config.beta         ).to.eql({ build: { src: [ "beta" ]}});
      expect( config.BUILDDIR     ).to.be( "build" );
      expect( config.package.name ).to.be( pkg.name );
  });
  it( "should call the functions with the data and package.json", function () {
      const { options } = createConfig({ }, { configPath: constants.VALID, data: { BUILDDIR: "build" }}).alpha.called;
      expect( options ).to.only.have.keys( "BUILDDIR", "package" );
      expect( options.package.name ).to.be( pkg.name );
  });
  it( "should prefer 'package' of the data to package.json", function () {
      const config = createConfig({ }, { configPath: constants.VALID, data: { package: { name: "own" }}});
      expect( config.package                      ).to.eql({ name: "own" });
      expect( config.alpha.called.options.package ).to.eql({ name: "own" });
  });
  it( "should not change the data of the caller", function () {
      const data   = { BUILDDIR: "build" };
      const config = createConfig({ }, { configPath: constants.VALID, data });
      config.alpha.called.options.added = true;
      expect( data ).to.eql({ BUILDDIR: "build" });
  });
  it( "should contain only the data and package.json if the folder is empty", function () {
      const config = createConfig({ }, { configPath: constants.createFolder( "empty" ), data: { a: 1 }});
      expect( config ).to.only.have.keys( "a", "package" );
  });

  it( "should accept data without a prototype (#19)", function () {
      const data = Object.assign( Object.create( null ), { a: 1 });
      expect( createConfig({ }, { configPath: constants.createFolder( "empty" ), data }).a ).to.be( 1 );
  });
  it( "should throw for a task 'package', and name package.json as a reason (#19)", function () {
      const configPath = constants.createFolder( "package", { "package.json": "{ }" });
      expect( constants.getError(() => { createConfig({ }, { configPath, data: { }}); }).message )
            .to.be( `Cannot use the task configuration '${ path.join( configPath, "package.json" )}': ` +
                    "another file, the option 'data' or package.json already sets 'package'" );
  });

  [
    [ "two files configure the same task",      { configPath: constants.TWICE, data: { }},          "alpha", "alpha.json" ],
    [ "the data has an entry of the same name", { configPath: constants.VALID, data: { beta: 1 }},  "beta",  "beta.cjs"   ]
  ].forEach(([ title, options, name, file ]) => {
    it( `should throw if ${ title }`, function () {
        expect(() => { createConfig({ }, options ); }).to.throwException(( error ) => {
          expect( error.message ).to.be( `Cannot use the task configuration '${ path.join( options.configPath, file )}': ` +
                                         `another file, the option 'data' or package.json already sets '${ name }'` );
        });
    });
  });

  [
    [ "__proto__.js"   ], [ "__proto__.cjs"  ], [ "__proto__.json" ], [ "__proto__.yml"  ], [ "__proto__.yaml" ],
    [ "__proto__.js", "__proto__.json" ]
  ].forEach(( files, index ) => {
    it( `should throw for ${ files.join( " and " )}, without loading it (#30)`, function () {
        const content    = Object.fromEntries( files.map(( file ) => [ file, "}: broken" ]));
        const configPath = constants.createFolder( `proto-${ index }`, content );
        expect( constants.getError(() => { createConfig( grunt, { configPath, data: { }}); }).message )
              .to.be( `Cannot use the task configuration '${ path.join( configPath, files[ 0 ])}': ` +
                      "JavaScript reserves the name '__proto__'" );
    });
  });
  it( "should accept the names of all other properties that every object has (#30)", function () {
      const names      = Object.getOwnPropertyNames( Object.prototype ).filter(( name ) => name !== "__proto__" );
      const content    = Object.fromEntries( names.map(( name ) => [ `${ name }.json`, `{ "is": "${ name }" }` ]));
      const configPath = constants.createFolder( "builtin", content );
      const config     = createConfig( grunt, { configPath, data: { }});
      expect( names ).to.contain( "constructor" );
      expect( Object.keys( config ).sort()).to.eql([ ...names, "package" ].sort());
      names.forEach(( name ) => { expect( config[ name ]).to.eql({ is: name }); });
      expect( Object.getPrototypeOf( config )).to.be( Object.prototype );
  });
});
