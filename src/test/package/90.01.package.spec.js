/**
 *  src/test/package/90.01.package.spec.js: load-grunt-config-files
 *
 *  Test of the packed package: 'grunt test_package' packs build/ into dist/
 *  and installs the tgz twice into an empty project below
 *  src/test/tmp/package/: with the current ("current") and with the lowest
 *  supported ("lowest") version of the peer dependency grunt. This test runs
 *  the examples of the README there through Grunt. It does not run with
 *  'grunt test'.
 *
 *  Covers:
 *  - the installed package: only lib/index.js, without dependencies
 *  - the peer dependency: resolved inside the empty project, in the version of
 *    the stage
 *  - the README examples: Gruntfile.js, config/grunt/clean.js,
 *    config/grunt/copy.json and config/grunt/mkdir.yml
 *  - a broken task configuration, with its message; the option --verbose of
 *    Grunt shows the line
 *  - unknown options, which are named and ignored
 *
 *//*
 *  Issues:
 *  - #1 feat: load the grunt configuration from one file per task
 *  - #7 feat: load task configurations from YAML files
 *  - #19 fix: errors and inputs when files are loaded
 *  - #26 feat: name unknown options in a message
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
"use strict";

const fs                         = require( "node:fs"            );
const path                       = require( "node:path"          );
const { spawnSync }              = require( "node:child_process" );
const expect                     = require( "expect.js"          );
const { name, peerDependencies } = require( "../../../package.json" );

/** The directory of the empty projects, one per stage. */
const PACKAGEDIR  = path.resolve( __dirname, "../tmp/package" );

/** The files of the empty project. */
const TEMPLATEDIR = path.resolve( __dirname, "../templates/package" );

/** Returns the version of a package below a node_modules directory. */
function versionOf( modules, pkg ) {
  return JSON.parse( fs.readFileSync( path.join( modules, pkg, "package.json" ), "utf8" )).version;
}

/** The expected version of Grunt per stage, as the task configuration call_npm installs it. */
const STAGES = {
  current: versionOf( path.resolve( __dirname, "../../../node_modules" ), "grunt" ),
  lowest:  peerDependencies.grunt.replace( /^>=/, "" )
};

/** Runs the default task in an empty project, and returns its exit code and its output. */
function runGrunt( cwd, ...args ) {
  const result = spawnSync( process.execPath, [ "run.js", ...args ], { cwd, encoding: "utf8" });
  return { status: result.status, output: `${ result.stdout }${ result.stderr }` };
}

for ( const [ stage, expected ] of Object.entries( STAGES )) {
  describe( `90.01.package.spec.js - Testing the packed package with the ${ stage } version of grunt (#1)`, function () {
    this.timeout( 60000 );

    const cwd     = path.join( PACKAGEDIR, stage );
    const modules = path.join( cwd, "node_modules" );
    const broken  = path.join( cwd, "config", "grunt", "broken.json" );

    before( function () { fs.cpSync( TEMPLATEDIR, cwd, { recursive: true }); });

    it( "Package should be installed with lib/index.js only, without dependencies", function () {
        expect( fs.readdirSync( path.join( modules, name, "lib" ))).to.eql([ "index.js" ]);
        const pkg = JSON.parse( fs.readFileSync( path.join( modules, name, "package.json" ), "utf8" ));
        expect( pkg.main ).to.be( "lib/index.js" );
        expect( pkg      ).not.to.have.key( "dependencies" );
    });
    it( `'grunt' should resolve inside the empty project, in version ${ expected }`, function () {
        const file = require.resolve( "grunt", { paths: [ path.join( modules, name )]});
        expect( file.startsWith( path.join( modules, "grunt" ) + path.sep )).to.be( true );
        expect( versionOf( modules, "grunt" )).to.be( expected );
    });
    it( "The examples of the README should clean, create a folder and copy (#1, #7)", function () {
        // clean.js has to remove this file, mkdir.yml has to create docs/, copy.json has to write consumer.md
        fs.mkdirSync( path.join( cwd, "build" ), { recursive: true });
        fs.writeFileSync( path.join( cwd, "build", "old.txt" ), "old" );
        const result = runGrunt( cwd );
        expect( result.output ).to.contain( "Done." );
        expect( result.status ).to.be( 0 );
        expect( result.output ).to.contain( "Creating \"build/docs\"...OK" );
        expect( fs.readdirSync( path.join( cwd, "build" ))).to.eql([ "docs" ]);
        expect( fs.readdirSync( path.join( cwd, "build", "docs" ))).to.eql([ "consumer.md" ]);
    });
    it( "Unknown options should be named and ignored (#26)", function () {
        const result = runGrunt( cwd, "--gruntfile", "Gruntfile.unknown.js" );
        expect( result.output ).to.contain( "options that it does not know: 'date', 'init'." );
        expect( result.output ).to.contain( "loaded: package, clean, copy, mkdir\n" );
        expect( result.status ).to.be( 0 );
    });
    it( "A broken task configuration should fail and be named", function () {
        fs.writeFileSync( broken, "{" );
        const result = runGrunt( cwd );
        fs.unlinkSync( broken );
        expect( result.status ).not.to.be( 0 );
        expect( result.output ).to.contain( `Cannot load the task configuration '${ broken }': SyntaxError: ` );
    });
    it( "The line of a mistake in a task configuration should be shown with --verbose (#19)", function () {
        const file = path.join( cwd, "config", "grunt", "broken.js" );
        fs.writeFileSync( file, "module.exports = {\n  build: {\n    src: \"a\"\n    dest: \"b\"\n  }\n};\n" );
        const result = runGrunt( cwd, "--verbose" );
        fs.unlinkSync( file );
        expect( result.status ).not.to.be( 0 );
        expect( result.output ).to.contain( `${ file }:4\n` );
    });
  });
}
