
<br><a name="module_load-grunt-config-files/options"></a>

## load-grunt-config-files/options
> src/lib/options.js: load-grunt-config-files
> 
>  Checks the options of the package and sets their defaults.


* [load-grunt-config-files/options](#module_load-grunt-config-files/options)
    * [.DEFAULTPATH](#module_load-grunt-config-files/options.DEFAULTPATH) : <code>string</code>
    * [.toObject([value], name)](#module_load-grunt-config-files/options.toObject) ⇒ <code>Object</code>
    * [.toPath([value])](#module_load-grunt-config-files/options.toPath) ⇒ <code>string</code>
    * [.getUnknownOptions([options])](#module_load-grunt-config-files/options.getUnknownOptions) ⇒ <code>Array.&lt;string&gt;</code>
    * [.toOptions([options])](#module_load-grunt-config-files/options.toOptions) ⇒ <code>Object</code>


<br><a name="module_load-grunt-config-files/options.DEFAULTPATH"></a>

### load-grunt-config-files/options.DEFAULTPATH : <code>string</code>
> The default of the option `configPath`, relative to the working directory.


<br><a name="module_load-grunt-config-files/options.toObject"></a>

### load-grunt-config-files/options.toObject([value], name) ⇒ <code>Object</code>
> Returns the object `value`.

**Returns**: <code>Object</code> - `value` itself; a new `{ }` if it is `null` or
                              `undefined`  
**Throws**:

- <code>TypeError</code> If `value` is set, but no plain object


| Param | Type | Description |
| --- | --- | --- |
| [value] | <code>Object</code> | The value of the option |
| name | <code>string</code> | The name of the option, for the error message |


<br><a name="module_load-grunt-config-files/options.toPath"></a>

### load-grunt-config-files/options.toPath([value]) ⇒ <code>string</code>
> Returns the absolute path of the folder with the task configurations.

**Returns**: <code>string</code> - The absolute path; the one of `DEFAULTPATH` if
                              `value` is `null` or `undefined`  
**Throws**:

- <code>TypeError</code> If `value` is set, but no non-empty string


| Param | Type | Description |
| --- | --- | --- |
| [value] | <code>string</code> | The value of the option `configPath`; a                               relative path starts at the working directory |


<br><a name="module_load-grunt-config-files/options.getUnknownOptions"></a>

### load-grunt-config-files/options.getUnknownOptions([options]) ⇒ <code>Array.&lt;string&gt;</code>
> Returns the names of the options that the package does not know, e.g.
>  because of a typing error (#26). An option that is not set (`undefined`,
>  `null`) is left out.

**Returns**: <code>Array.&lt;string&gt;</code> - The names; empty if `options` is `null` or
                                    `undefined`  

| Param | Type | Description |
| --- | --- | --- |
| [options] | <code>Object</code> | The options of the caller |


<br><a name="module_load-grunt-config-files/options.toOptions"></a>

### load-grunt-config-files/options.toOptions([options]) ⇒ <code>Object</code>
> Returns the checked options with their defaults. Unknown options are left
>  out, see `getUnknownOptions`.

**Returns**: <code>Object</code> - The absolute path of the
                                           folder and the data  
**Throws**:

- <code>TypeError</code> If `options` or one of its values
                                           is set, but invalid


| Param | Type | Description |
| --- | --- | --- |
| [options] | <code>Object</code> | The options of the caller |
| [options.configPath] | <code>string</code> | See `toPath` |
| [options.data] | <code>Object</code> | See `toObject` |


<!-- markdownlint-disable-file -->
