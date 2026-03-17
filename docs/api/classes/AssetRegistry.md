# AssetRegistry

Source: https://api.playcanvas.com/engine/classes/AssetRegistry.html

- AssetRegistry

# Class AssetRegistry

Container for all assets that are available to this application. Note that PlayCanvas scripts
are provided with an AssetRegistry instance as `app.assets`.

#### Hierarchy (View Summary)
- EventHandlerAssetRegistry

##### Index

### Constructors
constructor

### Properties
bundles
prefix

### Methods
add
filter
find
findAll
findByTag
fire
get
getByUrl
hasEvent
list
load
loadFromUrl
loadFromUrlAndFilename
off
on
once
remove

### Events
EVENT_ADD
EVENT_ERROR
EVENT_LOAD
EVENT_REMOVE

## Constructors

### constructor
- new AssetRegistry(loader: ResourceLoader): AssetRegistryCreate an instance of an AssetRegistry.

#### Parameters
loader: ResourceLoaderThe ResourceLoader used to load the asset files.

#### Returns AssetRegistry

## Properties

### bundles
bundles: BundleRegistry | null = null
BundleRegistry

### prefix
prefix: string | null = null
A URL prefix that will be added to all asset loading requests.

## Methods

### add
- add(asset: Asset): voidAdd an asset to the registry. If Asset#preload is `true`, it will also get loaded.

#### Parameters
asset: AssetThe asset to add.

#### Returns void

#### Example

`const asset = new pc.Asset("My Asset", "texture", {    url: "../path/to/image.jpg"});app.assets.add(asset);`Copy

### filter
- filter(callback: FilterAssetCallback): Asset[]Return all Assets that satisfy a filter callback.

#### Parameters
callback: FilterAssetCallbackThe callback function that is used to filter assets.
Return `true` to include an asset in the returned array.

#### Returns Asset[]
A list of all Assets found.

#### Example

`const assets = app.assets.filter(asset => asset.name.includes('monster'));console.log(`Found ${assets.length} assets with a name containing 'monster'`);`Copy

### find
- find(name: string, type?: string): Asset | nullReturn the first Asset with the specified name and type found in the registry.

#### Parameters
name: stringThe name of the Asset to find.
- `Optional`type: stringThe type of the Asset to find.

#### Returns Asset | null
A single Asset or null if no Asset is found.

#### Example

`const asset = app.assets.find("myTextureAsset", "texture");`Copy

### findAll
- findAll(name: string, type?: string): Asset[]Return all Assets with the specified name and type found in the registry.

#### Parameters
name: stringThe name of the Assets to find.
- `Optional`type: stringThe type of the Assets to find.

#### Returns Asset[]
A list of all Assets found.

#### Example

`const assets = app.assets.findAll('brick', 'texture');console.log(`Found ${assets.length} texture assets named 'brick'`);`Copy

### findByTag
- findByTag(...query: any[]): Asset[]Return all Assets that satisfy the search query. Query can be simply a string, or comma
separated strings, to have inclusive results of assets that match at least one query. A
query that consists of an array of tags can be used to match assets that have each tag of
array.

#### Parameters
...query: any[]Name of a tag or array of tags.

#### Returns Asset[]
A list of all Assets matched query.

#### Example

`const assets = app.assets.findByTag("level-1");// returns all assets that tagged by `level-1``Copy

#### Example
`const assets = app.assets.findByTag("level-1", "level-2");// returns all assets that tagged by `level-1` OR `level-2``Copy

#### Example
`const assets = app.assets.findByTag(["level-1", "monster"]);// returns all assets that tagged by `level-1` AND `monster``Copy

#### Example
`const assets = app.assets.findByTag(["level-1", "monster"], ["level-2", "monster"]);// returns all assets that tagged by (`level-1` AND `monster`) OR (`level-2` AND `monster`)`Copy

### fire
- fire(    name: string,    arg1?: any,    arg2?: any,    arg3?: any,    arg4?: any,    arg5?: any,    arg6?: any,    arg7?: any,    arg8?: any,): EventHandlerFire an event, all additional arguments are passed on to the event listener.

#### Parameters
name: stringName of event to fire.
- `Optional`arg1: anyFirst argument that is passed to the event handler.
- `Optional`arg2: anySecond argument that is passed to the event handler.
- `Optional`arg3: anyThird argument that is passed to the event handler.
- `Optional`arg4: anyFourth argument that is passed to the event handler.
- `Optional`arg5: anyFifth argument that is passed to the event handler.
- `Optional`arg6: anySixth argument that is passed to the event handler.
- `Optional`arg7: anySeventh argument that is passed to the event handler.
- `Optional`arg8: anyEighth argument that is passed to the event handler.

#### Returns EventHandler
Self for chaining.

#### Example

`obj.fire('test', 'This is the message');`Copy

### get
- get(id: number): Asset | undefinedRetrieve an asset from the registry by its id field.

#### Parameters
id: numberThe id of the asset to get.

#### Returns Asset | undefined
The asset.

#### Example

`const asset = app.assets.get(100);`Copy

### getByUrl
- getByUrl(url: string): Asset | undefinedRetrieve an asset from the registry by its file's URL field.

#### Parameters
url: stringThe url of the asset to get.

#### Returns Asset | undefined
The asset.

#### Example

`const asset = app.assets.getByUrl("../path/to/image.jpg");`Copy

### hasEvent
- hasEvent(name: string): booleanTest if there are any handlers bound to an event name.

#### Parameters
name: stringThe name of the event to test.

#### Returns boolean
True if the object has handlers bound to the specified event name.

#### Example

`obj.on('test', () => {}); // bind an event to 'test'obj.hasEvent('test'); // returns trueobj.hasEvent('hello'); // returns false`Copy

### list
- list(filters?: { preload?: boolean }): Asset[]Create a filtered list of assets from the registry.

#### Parameters
`Optional`filters: { preload?: boolean } = {}Filter options.

##### Optionalpreload?: boolean
Filter by preload setting.

#### Returns Asset[]
The filtered list of assets.

### load
- load(    asset: Asset,    options?: {        bundlesFilter?: BundlesFilterCallback;        bundlesIgnore?: boolean;        force?: boolean;    },): voidLoad the asset's file from a remote source. Listen for `load` events on the asset to find
out when it is loaded.

#### Parameters
asset: AssetThe asset to load.
- `Optional`options: {    bundlesFilter?: BundlesFilterCallback;    bundlesIgnore?: boolean;    force?: boolean;}Options for asset loading.

##### OptionalbundlesFilter?: BundlesFilterCallback
A callback that will be called
when loading an asset that is contained in any of the bundles. It provides an array of
bundles and will ensure asset is loaded from bundle returned from a callback. By default,
the smallest filesize bundle is chosen.
- ##### OptionalbundlesIgnore?: boolean
If set to true, then asset will not try to load
from a bundle. Defaults to false.
- ##### Optionalforce?: boolean
If set to true, then the check of asset being loaded or
is already loaded is bypassed, which forces loading of asset regardless.

#### Returns void

#### Example

`// load some assetsconst assetsToLoad = [    app.assets.find("My Asset"),    app.assets.find("Another Asset")];let count = 0;assetsToLoad.forEach((assetToLoad) => {    assetToLoad.ready((asset) => {        count++;        if (count === assetsToLoad.length) {            // done        }    });    app.assets.load(assetToLoad);});`Copy

### loadFromUrl
- loadFromUrl(url: string, type: string, callback: LoadAssetCallback): voidUse this to load and create an asset if you don't have assets created. Usually you would
only use this if you are not integrated with the PlayCanvas Editor.

#### Parameters
url: stringThe url to load.
- type: stringThe type of asset to load.
- callback: LoadAssetCallbackFunction called when asset is loaded, passed (err,
asset), where err is null if no errors were encountered.

#### Returns void

#### Example
`app.assets.loadFromUrl("../path/to/texture.jpg", "texture", function (err, asset) {    const texture = asset.resource;});`Copy

### loadFromUrlAndFilename
- loadFromUrlAndFilename(    url: string,    filename: string,    type: string,    callback: LoadAssetCallback,): voidUse this to load and create an asset when both the URL and filename are required. For
example, use this function when loading BLOB assets, where the URL does not adequately
identify the file.

#### Parameters
url: stringThe url to load.
- filename: stringThe filename of the asset to load.
- type: stringThe type of asset to load.
- callback: LoadAssetCallbackFunction called when asset is loaded, passed (err,
asset), where err is null if no errors were encountered.

#### Returns void

#### Example
`const file = magicallyObtainAFile();app.assets.loadFromUrlAndFilename(URL.createObjectURL(file), "texture.png", "texture", function (err, asset) {    const texture = asset.resource;});`Copy

### off
- off(name?: string, callback?: HandleEventCallback, scope?: any): EventHandlerDetach an event handler from an event. If callback is not provided then all callbacks are
unbound from the event, if scope is not provided then all events with the callback will be
unbound.

#### Parameters
`Optional`name: stringName of the event to unbind.
- `Optional`callback: HandleEventCallbackFunction to be unbound.
- `Optional`scope: anyScope that was used as the this when the event is fired.

#### Returns EventHandler
Self for chaining.

#### Example

`const handler = () => {};obj.on('test', handler);obj.off(); // Removes all eventsobj.off('test'); // Removes all events called 'test'obj.off('test', handler); // Removes all handler functions, called 'test'obj.off('test', handler, this); // Removes all handler functions, called 'test' with scope this`Copy

### on
- on(name: string, callback: HandleEventCallback, scope?: any): EventHandleAttach an event handler to an event.

#### Parameters
name: stringName of the event to bind the callback to.
- callback: HandleEventCallbackFunction that is called when event is fired. Note
the callback is limited to 8 arguments.
- `Optional`scope: any = ...Object to use as 'this' when the event is fired, defaults to
current this.

#### Returns EventHandle
Can be used for removing event in the future.

#### Example

`obj.on('test', (a, b) => {    console.log(a + b);});obj.fire('test', 1, 2); // prints 3 to the console`Copy

#### Example
`const evt = obj.on('test', (a, b) => {    console.log(a + b);});// some time laterevt.off();`Copy

### once
- once(name: string, callback: HandleEventCallback, scope?: any): EventHandleAttach an event handler to an event. This handler will be removed after being fired once.

#### Parameters
name: stringName of the event to bind the callback to.
- callback: HandleEventCallbackFunction that is called when event is fired. Note
the callback is limited to 8 arguments.
- `Optional`scope: any = ...Object to use as 'this' when the event is fired, defaults to
current this.

#### Returns EventHandle
Can be used for removing event in the future.

#### Example

`obj.once('test', (a, b) => {    console.log(a + b);});obj.fire('test', 1, 2); // prints 3 to the consoleobj.fire('test', 1, 2); // not going to get handled`Copy

### remove
- remove(asset: Asset): booleanRemove an asset from the registry.

#### Parameters
asset: AssetThe asset to remove.

#### Returns boolean
True if the asset was successfully removed and false otherwise.

#### Example

`const asset = app.assets.get(100);app.assets.remove(asset);`Copy

## Events

### StaticEVENT_ADD
EVENT_ADD: string = 'add'Fired when an asset is added to the registry. This event is available in three forms. They
are as follows:

- `add` - Fired when any asset is added to the registry.

- `add:[id]` - Fired when an asset is added to the registry, where `[id]` is the unique id
of the asset.

- `add:url:[url]` - Fired when an asset is added to the registry and matches the URL
`[url]`, where `[url]` is the URL of the asset.

#### Example

`app.assets.on('add', (asset) => {   console.log(`Asset added: ${asset.name}`);});`Copy

#### Example
`const id = 123456;app.assets.on('add:' + id, (asset) => {   console.log(`Asset added: ${asset.name}`);});`Copy

#### Example
`const id = 123456;const asset = app.assets.get(id);app.assets.on('add:url:' + asset.file.url, (asset) => {   console.log(`Asset added: ${asset.name}`);});`Copy

### StaticEVENT_ERROR
EVENT_ERROR: string = 'error'Fired when an error occurs during asset loading. This event is available in two forms. They
are as follows:

- `error` - Fired when any asset reports an error in loading.

- `error:[id]` - Fired when an asset reports an error in loading, where `[id]` is the
unique id of the asset.

#### Example

`const id = 123456;const asset = app.assets.get(id);app.assets.on('error', (err, asset) => {    console.error(err);});app.assets.load(asset);`Copy

#### Example
`const id = 123456;const asset = app.assets.get(id);app.assets.on('error:' + id, (err, asset) => {    console.error(err);});app.assets.load(asset);`Copy

### StaticEVENT_LOAD
EVENT_LOAD: string = 'load'Fired when an asset completes loading. This event is available in three forms. They are as
follows:

- `load` - Fired when any asset finishes loading.

- `load:[id]` - Fired when a specific asset has finished loading, where `[id]` is the
unique id of the asset.

- `load:url:[url]` - Fired when an asset finishes loading whose URL matches `[url]`, where
`[url]` is the URL of the asset.

#### Example

`app.assets.on('load', (asset) => {    console.log(`Asset loaded: ${asset.name}`);});`Copy

#### Example
`const id = 123456;const asset = app.assets.get(id);app.assets.on('load:' + id, (asset) => {    console.log(`Asset loaded: ${asset.name}`);});app.assets.load(asset);`Copy

#### Example
`const id = 123456;const asset = app.assets.get(id);app.assets.on('load:url:' + asset.file.url, (asset) => {    console.log(`Asset loaded: ${asset.name}`);});app.assets.load(asset);`Copy

### StaticEVENT_REMOVE
EVENT_REMOVE: string = 'remove'Fired when an asset is removed from the registry. This event is available in three forms.
They are as follows:

- `remove` - Fired when any asset is removed from the registry.

- `remove:[id]` - Fired when an asset is removed from the registry, where `[id]` is the
unique id of the asset.

- `remove:url:[url]` - Fired when an asset is removed from the registry and matches the
URL `[url]`, where `[url]` is the URL of the asset.

#### Param: asset

The asset that was removed.

#### Example
`app.assets.on('remove', (asset) => {   console.log(`Asset removed: ${asset.name}`);});`Copy

#### Example
`const id = 123456;app.assets.on('remove:' + id, (asset) => {   console.log(`Asset removed: ${asset.name}`);});`Copy

#### Example
`const id = 123456;const asset = app.assets.get(id);app.assets.on('remove:url:' + asset.file.url, (asset) => {   console.log(`Asset removed: ${asset.name}`);});`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorPropertiesbundlesprefixMethodsaddfilterfindfindAllfindByTagfiregetgetByUrlhasEventlistloadloadFromUrlloadFromUrlAndFilenameoffononceremoveEventsEVENT_ADDEVENT_ERROREVENT_LOADEVENT_REMOVE