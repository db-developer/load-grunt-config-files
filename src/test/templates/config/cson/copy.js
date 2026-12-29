// config/grunt/copy.js
const fs   = require( "node:fs"     );
const path = require( "node:path"   );
const CSON = require( "cson-parser" );

module.exports = function() {
  return CSON.parse( fs.readFileSync( path.join( __dirname, "copy.cson" ), "utf8" ));
};
