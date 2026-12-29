/**
 *  src/test/lib/00.04.readme.spec.js: load-grunt-config-files
 *
 *  Compares the code examples in README.md with their tested copies, so that
 *  a change of only one side fails.
 *
 *  Covers:
 *  - every code block of the README has a tested copy or is an exception with
 *    a reason
 *  - the other direction: a changed example, a missing copy, an unknown block
 *    and an outdated exception are reported
 *
 *//*
 *  Issues:
 *  - #1 feat: load the grunt configuration from one file per task
 *  - #7 feat: load task configurations from YAML files
 *  - #10 docs: show how to read other formats such as CSON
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

const fs         = require( "node:fs"   );
const path       = require( "node:path" );
const expect     = require( "expect.js" );

const ROOT       = path.resolve( __dirname, "../../.." );
const README     = fs.readFileSync( path.join( ROOT, "README.md" ), "utf8" );

/**
 *  The empty project of 'grunt test_package': its files are the copies of the examples, and are run there.
 *  The copies of the CSON example are run by 90.00.index.spec.js.
 */
const PROJECT    = "src/test/templates/package";
const COPYFILES  = [ ...[ "Gruntfile.js", "config/grunt/clean.js", "config/grunt/copy.json", "config/grunt/mkdir.yml" ]
                          .map(( file ) => `${ PROJECT }/${ file }` ),
                     "src/test/templates/config/cson/copy.js",
                     "src/test/templates/config/cson/copy.cson" ];

/** The languages in which the indentation is part of the code. */
const INDENTED   = [ "yaml", "coffeescript" ];

/** The blocks without a tested copy; each entry has to match exactly one block. */
const EXCEPTIONS = [
  { language: "bash",       code: "npm install --save-dev load-grunt-config-files", reason: "installation" },
  { language: "text",       code: "Gruntfile.js\npackage.json\nconfig/grunt/clean.js\nconfig/grunt/copy.json\nconfig/grunt/mkdir.yml",
                            reason: "a list of files; a test below checks that they exist" },
  { language: "javascript", code: "const config = require( \"load-grunt-config-files\" )( grunt, options );",
                            reason: "the signature, not an example" }
];
/** Returns the fenced code blocks of a Markdown text, each with its language, its code and its line. */
function getBlocks( markdown ) {
  return [ ...markdown.matchAll( /^[ \t]*(`{3,}|~{3,})[ \t]*([^\s`]*)[^\n`]*\n([\s\S]*?)^[ \t]*\1[`~]*[ \t]*$/gm )]
         .map(( match ) => ({ language: match[ 2 ], code: match[ 3 ],
                              line:     markdown.slice( 0, match.index ).split( "\n" ).length }));
}

/** Returns code without comments and white space, to compare it with other code; strings stay as they are. */
function normalize( code ) {
  return code.replace( /("(?:[^"\\\n]|\\.)*"|`[^`\n]*`)|\/\/.*|\s+/g, ( match, string ) => string ?? "" );
}

/** Returns code with LF as line endings and without white space at its start and end; indentation and comments stay. */
function exact( code ) {
  return code.replaceAll( "\r\n", "\n" ).trim();
}

/** Returns the code of a block in the form that is compared with the copies. */
function comparable({ language, code }) {
  return INDENTED.includes( language ) ? exact( code ) : normalize( code );
}

/** Returns the texts of files in both forms. */
function toCopies( texts ) {
  return texts.flatMap(( text ) => [ normalize( text ), exact( text ) ]);
}

/** Tells whether an exception stands for a block. */
function isException( exception, block ) {
  return exception.language === block.language && exception.code === block.code.trim();
}

/** Returns a message for every block without a copy, and for every exception that does not match exactly one block. */
function findProblems( markdown, copies, exceptions ) {
  const blocks = getBlocks( markdown );
  return [
    ...blocks.filter(( block ) => ! exceptions.some(( exception ) => isException( exception, block )))
             .filter(( block ) => ! copies.some(( copy ) => copy.includes( comparable( block ))))
             .map(( block ) => `README.md:${ block.line } (${ block.language }) differs from its tested copy` ),
    ...exceptions.filter(( exception ) => blocks.filter(( block ) => isException( exception, block )).length !== 1 )
                 .map(( exception ) => `the exception '${ exception.code }' does not match exactly one block` )
  ];
}

describe( "00.04.readme.spec.js", () => {
  const copies   = toCopies( COPYFILES.map(( file ) => fs.readFileSync( path.join( ROOT, file ), "utf8" )));
  const examples = getBlocks( README ).filter(( block ) =>
    ! EXCEPTIONS.some(( exception ) => isException( exception, block )));

  describe( "Testing the code blocks of the README (#1)", () => {
    it( "should find examples, and every line with a fence belongs to a block", () => {
        expect( examples ).not.to.be.empty();
        expect( README.match( /^.*(```|~~~).*$/gm )).to.have.length( 2 * getBlocks( README ).length );
    });
    it( "should find a tested copy or an exception for every block", () => {
        expect( findProblems( README, copies, EXCEPTIONS )).to.eql([ ]);
    });
    it( "should list only files that the tested project has", () => {
        const files = getBlocks( README ).find(( block ) => block.language === "text" ).code.trim().split( "\n" );
        expect( files.filter(( file ) => ! fs.existsSync( path.join( ROOT, PROJECT, file )))).to.eql([ ]);
    });
  });

  describe( "Testing that a change of only one side is reported (#1)", () => {
    examples.forEach(({ code, language, line }) => {
      const message = `README.md:${ line } (${ language }) differs from its tested copy`;

      it( `should report the example in line ${ line }, if it is changed`, () => {
          const changed = README.replace( code, () => code.replace( /[({:]/, "$&changed" ));
          expect( changed ).not.to.be( README );
          expect( findProblems( changed, copies, EXCEPTIONS )).to.eql([ message ]);
      });
      it( `should report the example in line ${ line }, if its copy is changed`, () => {
          const example = comparable({ language, code });
          const changed = copies.map(( copy ) => copy.replaceAll( example, () => example.replace( /[({:]/, "$&changed" )));
          expect( findProblems( README, changed, EXCEPTIONS )).to.contain( message );
      });
    });
    it( "should report every example, if the copies are missing", () => {
        expect( findProblems( README, [ ], EXCEPTIONS )).to.have.length( examples.length );
    });
  });

  describe( "Testing unknown blocks and exceptions (#1)", () => {
    const exception = { language: "bash", code: "run", reason: "test" };
    const block     = "``` bash\nrun\n```\n";
    const outdated  = "the exception 'run' does not match exactly one block";

    [
      [ "without a language",                   "text\n\n```\nunknown\n```\n",                    "README.md:3 ()"           ],
      [ "with a space before the language",     "``` javascript\nunknown\n```\n",                 "README.md:1 (javascript)" ],
      [ "in a list, with CRLF as line endings", "- item\r\n\r\n  ```js\r\n  unknown\r\n  ```\r\n", "README.md:3 (js)"         ],
      [ "with tildes as fence",                 "~~~js\nunknown\n~~~\n",                          "README.md:1 (js)"         ]
    ].forEach(([ title, markdown, place ]) => {
      it( `should report an unknown block ${ title }`, () => {
          expect( findProblems( markdown, copies, [ ])).to.eql([ `${ place } differs from its tested copy` ]);
      });
    });
    it( "should accept an exception that matches exactly one block", () => {
        expect( findProblems( block, [ ], [ exception ])).to.eql([ ]);
    });
    it( "should report an exception without a block, or with several blocks", () => {
        expect( findProblems( "",                    [ ], [ exception ])).to.eql([ outdated ]);
        expect( findProblems( `${ block }${ block }`, [ ], [ exception ])).to.eql([ outdated ]);
    });
    it( "should report a command that is changed, and its exception", () => {
        expect( findProblems( block.replace( "run", "run --all" ), [ ], [ exception ]))
          .to.eql([ "README.md:1 (bash) differs from its tested copy", outdated ]);
    });
  });

  describe( "Testing the languages in which the indentation counts (#7)", () => {
    const copy = "# c\na:\n  b: 1\n";

    INDENTED.forEach(( language ) => {
      [
        [ "accept the same code, with CRLF as line endings", "# c\r\na:\r\n  b: 1\r\n", 0 ],
        [ "report another indentation",                      "# c\na:\nb: 1\n",         1 ],
        [ "report another comment",                          "# d\na:\n  b: 1\n",       1 ]
      ].forEach(([ title, code, count ]) => {
        it( `should ${ title } (${ language })`, () => {
            const markdown = `\`\`\`${ language }\n${ code }\`\`\`\n`;
            expect( findProblems( markdown, toCopies([ copy ]), [ ])).to.have.length( count );
        });
      });
    });
  });

  describe( "Testing what the comparison ignores (#1)", () => {
    it( "should ignore comments, white space and line endings", () => {
        expect( normalize( "const a = {\r\n  b: \"c\"   // why \"c\"\r\n};\r\n" )).to.be( normalize( "const a = { b: \"c\" };" ));
    });
    [
      [ "white space in a string",       "a( \"b c\" )",              "a( \"bc\" )"               ],
      [ "a URL",                         "a( \"https://b.org/c\" )",  "a( \"https://b.org/d\" )"  ],
      [ "the code after a URL",          "a( \"https://b.org\", 1 )", "a( \"https://b.org\", 2 )" ],
      [ "a template literal",            "a( `${ B }/1/file.json` )", "a( `${ B }/2/file.json` )" ],
      [ "a value in front of a comment", "a = 1; // one",             "a = 2; // one"             ]
    ].forEach(([ title, one, other ]) => {
      it( `should not ignore ${ title }`, () => {
          expect( normalize( one )).not.to.be( normalize( other ));
      });
    });
  });
});
