/**
 *  src/test/lib/03.02.config.loadtask.spec.js: load-grunt-config-files
 *
 *  Tests for function loadTask of lib/config.js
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

describe( "03.02.config.loadtask.spec.js - Testing function 'loadTask' of module 'lib/config.js' (#1)", function () {
  const { loadTask } = require( "../../lib/config" );

  [ null, undefined ].forEach(( unset ) => {
    it( `should throw if 'file' is ${ unset }`, function () {
        expect(() => { loadTask( unset, { }, { }); }).to.throwException(( error ) => {
          expect( error.message ).to.contain( `Cannot load the task configuration '${ unset }'` );
        });
    });
    it( `should pass 'grunt' and 'options' on unchanged if they are ${ unset }`, function () {
        expect( loadTask( path.join( constants.VALID, "alpha.js" ), unset, unset ))
              .to.eql({ called: { grunt: unset, options: unset }});
    });
  });
  it( "should call an exported function with grunt and options, and return its result", function () {
      const runtime = { };
      const options = { };
      const { called } = loadTask( path.join( constants.VALID, "alpha.js" ), runtime, options );
      expect( called.grunt   ).to.be( runtime );
      expect( called.options ).to.be( options );
  });
  it( "should return the object of a .cjs file", function () {
      expect( loadTask( path.join( constants.VALID, "beta.cjs" ), { }, { })).to.eql({ build: { src: [ "beta" ]}});
  });
  it( "should return the object of a .json file", function () {
      expect( loadTask( path.join( constants.VALID, "gamma.json" ), { }, { }))
            .to.eql({ build: { src: "<%= BUILDDIR %>/<%= package.name %>" }});
  });

  it( "should return the object of a .yml and a .yaml file (#7)", function () {
      expect( loadTask( path.join( constants.YAML, "delta.yml" ), grunt, { }))
            .to.eql({ build: { src: "<%= BUILDDIR %>/<%= package.name %>" }});
      expect( loadTask( path.join( constants.YAML, "epsilon.yaml" ), grunt, { }))
            .to.eql({ build: { src: [ "first", "second" ]}});
  });
  [ null, undefined ].forEach(( unset ) => {
    it( `should throw for a .yml file if 'grunt' is ${ unset }, because Grunt reads it (#7)`, function () {
        const file = path.join( constants.YAML, "delta.yml" );
        expect(() => { loadTask( file, unset, { }); }).to.throwException(( error ) => {
          expect( error.message ).to.contain( `Cannot load the task configuration '${ file }': TypeError: ` );
        });
    });
  });

  [
    [ "broken.yml",   Error,       "Error: Unable to parse "          ],
    [ "broken.json",  SyntaxError, "SyntaxError: "                    ],
    [ "throws.js",    RangeError,  "RangeError: thrown by throws.js"  ]
  ].forEach(([ name, type, text ]) => {
    it( `should throw for ${ name }, name the file and keep the original error in 'cause'`, function () {
        const file = path.join( constants.INVALID, name );
        expect(() => { loadTask( file, grunt, { }); }).to.throwException(( error ) => {
          expect( error.message ).to.contain( `Cannot load the task configuration '${ file }': ${ text }` );
          expect( error.cause   ).to.be.a( type );
        });
    });
  });
  [
    [ "array.json",   "[ 'build' ]" ],
    [ "empty.yaml",   "null"        ],
    [ "nothing.js",   "undefined"   ],
    [ "promise.js",   "Promise { {} }" ]
  ].forEach(([ name, text ]) => {
    it( `should throw a TypeError for ${ name }, which gives ${ text }`, function () {
        const file = path.join( constants.INVALID, name );
        expect(() => { loadTask( file, grunt, { }); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
          expect( error.message ).to.be( `Invalid task configuration '${ file }': expected an object, ` +
                                         `or a function that returns an object, got ${ text }` );
        });
    });
  });
  [
    [ "syntax", "module.exports = {\n  build: {\n    src: \"a\"\n    dest: \"b\"\n  }\n};\n", 4 ],
    [ "throws", "module.exports = function() {\n  return undefined.build;\n};\n",             2 ]
  ].forEach(([ name, content, line ]) => {
    it( `should name line ${ line } of ${ name }.js in the stack (#19)`, function () {
        const file  = path.join( constants.createFolder( "lines", { [ `${ name }.js` ]: content }), `${ name }.js` );
        const error = constants.getError(() => { loadTask( file, grunt, { }); });
        expect( error.stack ).to.contain( `${ file }:${ line }` );
    });
  });
  it( "should return an object without a prototype, as some parsers do (#19)", function () {
      const folder = constants.createFolder( "noprototype", {
        "alpha.js": "module.exports = () => Object.assign( Object.create( null ), { build: { src: \"a\" }});\n" });
      const result = loadTask( path.join( folder, "alpha.js" ), grunt, { });
      expect( Object.getPrototypeOf( result )).to.be( null );
      expect({ ...result }).to.eql({ build: { src: "a" }});
  });
  it( "should throw a TypeError for an ES module", function () {
      const folder = constants.createFolder( "esm", { "package.json": "{ \"type\": \"module\" }",
                                                      "alpha.js":     "export default { build: { }};\n" });
      expect(() => { loadTask( path.join( folder, "alpha.js" ), { }, { }); }).to.throwException(( error ) => {
        expect( error ).to.be.a( TypeError );
        expect( error.message ).to.contain( "expected an object, or a function that returns an object, got [Module" );
      });
  });
});
