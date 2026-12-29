
<br><a name="module_load-grunt-config-files/utils"></a>

## load-grunt-config-files/utils
> src/lib/utils.js: load-grunt-config-files
> 
>  Helper functions of the modules options and config: the check for a plain
>  object, the error for an invalid option value and the error for a file or
>  folder that cannot be loaded.


* [load-grunt-config-files/utils](#module_load-grunt-config-files/utils)
    * [.invalid(path, expected, value)](#module_load-grunt-config-files/utils.invalid) ⇒ <code>TypeError</code>
    * [.failed(message, cause)](#module_load-grunt-config-files/utils.failed) ⇒ <code>Error</code>
    * [.isPlainObject(value)](#module_load-grunt-config-files/utils.isPlainObject) ⇒ <code>boolean</code>


<br><a name="module_load-grunt-config-files/utils.invalid"></a>

### load-grunt-config-files/utils.invalid(path, expected, value) ⇒ <code>TypeError</code>
> Returns the error for an invalid option value.

**Returns**: <code>TypeError</code> - The error with the message
                               `Invalid value for option '<path>': expected <expected>, got <value>`;
                               `value` is shown as `util.inspect` shows it,
                               `null` and `undefined` in `path` and
                               `expected` as text  

| Param | Type | Description |
| --- | --- | --- |
| path | <code>string</code> | The name of the option, e.g. `configPath` |
| expected | <code>string</code> | The valid values, e.g. `an object` |
| value | <code>\*</code> | The invalid value |


<br><a name="module_load-grunt-config-files/utils.failed"></a>

### load-grunt-config-files/utils.failed(message, cause) ⇒ <code>Error</code>
> Returns the error for a file or folder that cannot be loaded. Grunt prints
>  the stack of an error with the option `--verbose`, but not its `cause`.
>  Therefore the stack contains the stack of the original error, which names
>  the line of a mistake in a JavaScript file (#19).

**Returns**: <code>Error</code> - The error with the message `<message>: <cause>`;
                           `cause` holds the original error, `null` and
                           `undefined` are shown as text  

| Param | Type | Description |
| --- | --- | --- |
| message | <code>string</code> | What failed, e.g. `Cannot load '<path>'` |
| cause | <code>\*</code> | The original error, or any other thrown value |


<br><a name="module_load-grunt-config-files/utils.isPlainObject"></a>

### load-grunt-config-files/utils.isPlainObject(value) ⇒ <code>boolean</code>
> Returns whether `value` is a plain object, e.g. an object literal, an
>  object from a JSON file or an object without a prototype, as some parsers
>  return it (#19).

**Returns**: <code>boolean</code> - `true` for a plain object; `false` for anything
                          else, also `null`, `undefined`, arrays, functions,
                          promises, instances of a class and ES modules  

| Param | Type | Description |
| --- | --- | --- |
| value | <code>\*</code> | The value to test |


<!-- markdownlint-disable-file -->
