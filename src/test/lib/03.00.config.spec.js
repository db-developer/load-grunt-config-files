/**
 *  src/test/lib/03.00.config.spec.js: load-grunt-config-files
 *
 *  Tests for the exports of lib/config.js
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

describe( "03.00.config.spec.js", function () {
  const config = require( "../../lib/config" );

  describe( "Testing exports of module 'config' (#1)", function () {
    [ "createConfig", "findFiles", "loadPackage", "loadTask" ].forEach(( name ) => {
      it( `Function '${ name }' should exist`, function () {
          expect( config[ name ]).not.to.be( undefined  );
          expect( config[ name ]).not.to.be( null       );
          expect( config[ name ]).to.be.a(   "function" );
      });
    });
    it( "Constant 'EXTENSIONS' should list .js, .cjs, .json, .yml and .yaml (#7)", function () {
        expect( config.EXTENSIONS ).to.eql([ ".js", ".cjs", ".json", ".yml", ".yaml" ]);
    });
    it( "Constant 'YAML' should list .yml and .yaml (#7)", function () {
        expect( config.YAML ).to.eql([ ".yml", ".yaml" ]);
    });
  });
});
