/**
 *  Gruntfile of the empty project that the task "test_package" installs the
 *  packed package into (see src/test/package/90.01.package.spec.js).
 *
 *  Its call has two options that the package does not know. It is not an
 *  example of the README.
 */
"use strict";

const path = require( "node:path" );

module.exports = function( grunt ) {
  const config = require( "load-grunt-config-files" )( grunt, {
    configPath: path.join( __dirname, "config", "grunt" ),
    date:       { BUILDDIR: "build" },
    init:       false
  });

  grunt.registerTask( "default", function() { grunt.log.writeln( `loaded: ${ Object.keys( config ).join( ", " )}` ); });
};
