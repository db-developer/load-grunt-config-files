// a function: returns what it was called with
module.exports = function( grunt, options ) {
  return { called: { grunt, options }};
};
