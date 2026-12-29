
<br><a name="module_load-grunt-config-files/config"></a>

## load-grunt-config-files/config
> src/lib/config.js: load-grunt-config-files
> 
>  Finds and loads the files with the task configurations, and builds the
>  Grunt configuration from them.


* [load-grunt-config-files/config](#module_load-grunt-config-files/config)
    * [.EXTENSIONS](#module_load-grunt-config-files/config.EXTENSIONS) : <code>Array.&lt;string&gt;</code>
    * [.YAML](#module_load-grunt-config-files/config.YAML) : <code>Array.&lt;string&gt;</code>
    * [.findFiles(folder)](#module_load-grunt-config-files/config.findFiles) ⇒ <code>Array.&lt;string&gt;</code>
    * [.loadPackage(folder)](#module_load-grunt-config-files/config.loadPackage) ⇒ <code>Object</code>
    * [.loadTask(file, grunt, options)](#module_load-grunt-config-files/config.loadTask) ⇒ <code>Object</code>
    * [.createConfig(grunt, options)](#module_load-grunt-config-files/config.createConfig) ⇒ <code>Object</code>


<br><a name="module_load-grunt-config-files/config.EXTENSIONS"></a>

### load-grunt-config-files/config.EXTENSIONS : <code>Array.&lt;string&gt;</code>
> The extensions of the files that are loaded.


<br><a name="module_load-grunt-config-files/config.YAML"></a>

### load-grunt-config-files/config.YAML : <code>Array.&lt;string&gt;</code>
> The extensions of the files that Grunt reads as YAML.


<br><a name="module_load-grunt-config-files/config.findFiles"></a>

### load-grunt-config-files/config.findFiles(folder) ⇒ <code>Array.&lt;string&gt;</code>
> Returns the files with the task configurations. Subfolders, hidden files
>  (their names start with a dot) and files with other extensions are left
>  out.

**Returns**: <code>Array.&lt;string&gt;</code> - The absolute paths of the files, sorted by
                                 name; empty if there are none  
**Throws**:

- <code>Error</code> If the folder cannot be read, e.g. because
                                 it does not exist; `cause` holds the
                                 original error


| Param | Type | Description |
| --- | --- | --- |
| folder | <code>string</code> | The absolute path of the folder |


<br><a name="module_load-grunt-config-files/config.loadPackage"></a>

### load-grunt-config-files/config.loadPackage(folder) ⇒ <code>Object</code>
> Returns the content of package.json, as the property `package`. A byte
>  order mark at its start is ignored, as npm does (#19).

**Returns**: <code>Object</code> - `{ package: <content> }`, or `{ }` if the folder
                          has no package.json  
**Throws**:

- <code>Error</code> If package.json cannot be loaded; `cause` holds the
                          original error. A `TypeError` if `folder` is `null`
                          or `undefined`


| Param | Type | Description |
| --- | --- | --- |
| folder | <code>string</code> | The absolute path of the folder with package.json |


<br><a name="module_load-grunt-config-files/config.loadTask"></a>

### load-grunt-config-files/config.loadTask(file, grunt, options) ⇒ <code>Object</code>
> Loads one task configuration. If the file exports a function, it is called
>  with `grunt` and `options`, and its result is the configuration. Grunt
>  reads YAML files (`grunt.file.readYAML`), so the package needs no parser of
>  its own (#7).

**Returns**: <code>Object</code> - The configuration of the task  
**Throws**:

- <code>Error</code> If the file cannot be loaded or its function
                           throws; `cause` holds the original error
- <code>TypeError</code> If the result is no plain object


| Param | Type | Description |
| --- | --- | --- |
| file | <code>string</code> | The absolute path of the file |
| grunt | <code>grunt</code> | The Grunt runtime instance; passed on unchanged,                            and needed for YAML files |
| options | <code>Object</code> | The data and package.json; passed on unchanged |


<br><a name="module_load-grunt-config-files/config.createConfig"></a>

### load-grunt-config-files/config.createConfig(grunt, options) ⇒ <code>Object</code>
> Builds the Grunt configuration: the data, package.json of the working
>  directory (`package`, unless the data has an entry of this name) and one
>  entry per file, named like the file without its extension. The data of the
>  caller is not changed.

**Returns**: <code>Object</code> - The Grunt configuration  
**Throws**:

- <code>Error</code> If a file cannot be loaded, or if its
                                      name is already in use by another
                                      file, by the data or by package.json,
                                      or is `__proto__` (#30). A `TypeError`
                                      if `options` is `null` or `undefined`


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The Grunt runtime instance; passed on                                       to the functions of the files |
| options | <code>Object</code> | The checked options, see                                       [toOptions](options.md#module_load-grunt-config-files/options.toOptions) |
| options.configPath | <code>string</code> | The absolute path of the folder |
| options.data | <code>Object</code> | The data |


<!-- markdownlint-disable-file -->
