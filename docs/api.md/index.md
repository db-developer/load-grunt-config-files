
<br><a name="module_load-grunt-config-files"></a>

## load-grunt-config-files
> src/lib/index.js: load-grunt-config-files
> 
>  The entry point of the package. It offers the public interface: the
>  module is the function `loadConfigFiles`.


<br><a name="exp_module_load-grunt-config-files--module.exports"></a>

### module.exports(grunt, [opts]) ⇒ <code>Object</code> ⏏
> Loads the Grunt configuration from a folder with one file per task, and
>  initializes Grunt with it (`grunt.initConfig`). It does not load any
>  plugins. Options that the package does not know are ignored; one message
>  names all of them (#26).

**Alias:** `module:load-grunt-config-files`

**Returns**: <code>Object</code> - The Grunt configuration  
**Throws**:

- <code>Error</code> If an option is invalid, or the folder
                                      or one of its files cannot be loaded;
                                      the configuration of Grunt is not
                                      changed then. A `TypeError` if `grunt`
                                      is `null` or `undefined`


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The Grunt runtime instance |
| [opts] | <code>Object</code> | The options |
| [opts.configPath] | <code>string</code> | The folder with the task                                       configurations; a relative path starts                                       at the working directory. Default:                                       `grunt` |
| [opts.data] | <code>Object</code> | Values for the task configurations:                                       passed on to their functions, and part                                       of the Grunt configuration |


<!-- markdownlint-disable-file -->
