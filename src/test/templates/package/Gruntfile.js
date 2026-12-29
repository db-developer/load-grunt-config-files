/**
 *  Gruntfile of the empty project that the task "test_package" installs the
 *  packed package into (see src/test/package/90.01.package.spec.js).
 *
 *  It is the example of the README, like the files in config/grunt/.
 *  src/test/lib/00.04.readme.spec.js compares them with the README.
 */
"use strict";

const path = require( "node:path" );

module.exports = function( grunt ) {
  require( "load-grunt-config-files" )( grunt, {
    configPath: path.join( __dirname, "config", "grunt" ),
    data:       { BUILDDIR: "build" }
  });
  require( "load-grunt-plugin-tasks" )( grunt );

  grunt.registerTask( "default", [ "clean", "mkdir", "copy" ]);
};
