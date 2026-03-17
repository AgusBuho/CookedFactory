# Asset

Source: https://api.playcanvas.com/engine/classes/Asset.html

- Asset

# Class Asset

An asset record of a file or data resource that can be loaded by the engine. The asset contains
four important fields:

- `file`: contains the details of a file (filename, url) which contains the resource data, e.g.
an image file for a texture asset.

- `data`: contains a JSON blob which contains either the resource data for the asset (e.g.
material data) or additional data for the file (e.g. material mappings for a model).

- `options`: contains a JSON blob with handler-specific load options.

- `resource`: contains the final resource when it is loaded. (e.g. a StandardMaterial or
a Texture).

See the AssetRegistry for details on loading resources from assets.

#### Hierarchy (View Summary)
- EventHandlerAsset

##### Index

### Constructors
constructor

### Properties
id
loaded
loading
options
registry
tags
type

### Accessors
data
file
name
preload
resource
resources

### Methods
fire
getFileUrl
hasEvent
off
on
once
ready
unload

### Events
EVENT_ADDLOCALIZED
EVENT_CHANGE
EVENT_ERROR
EVENT_LOAD
EVENT_PROGRESS
EVENT_REMOVE
EVENT_REMOVELOCALIZED
EVENT_UNLOAD

## Constructors

### constructor
- new Asset(    name: string,    type:        | "animation"        | "container"        | "font"        | "audio"        | "html"        | "script"        | "template"        | "text"        | "json"        | "binary"        | "texture"        | "model"        | "material"        | "textureatlas"        | "cubemap"        | "shader"        | "css"        | "sprite"        | "render"        | "gsplat",    file?: {        contents?: ArrayBuffer;        filename?: string;        hash?: string;        size?: number;        url?: string;    },    data?: any,    options?: { crossOrigin?: "anonymous" | "use-credentials" | null },): AssetCreate a new Asset record. Generally, Assets are created in the loading process and you
won't need to create them by hand.

#### Parameters
name: stringA non-unique but human-readable name which can be later used to
retrieve the asset.
- type:     | "animation"    | "container"    | "font"    | "audio"    | "html"    | "script"    | "template"    | "text"    | "json"    | "binary"    | "texture"    | "model"    | "material"    | "textureatlas"    | "cubemap"    | "shader"    | "css"    | "sprite"    | "render"    | "gsplat"Type of asset.
- `Optional`file: {    contents?: ArrayBuffer;    filename?: string;    hash?: string;    size?: number;    url?: string;}Details about the file the asset is made from. At the least must
contain the 'url' field. For assets that don't contain file data use null.

##### Optionalcontents?: ArrayBuffer
Optional file contents. This is faster than wrapping
the data in a (base64 encoded) blob. Currently only used by container assets.
- ##### Optionalfilename?: string
The filename of the resource file or null if no filename
was set (e.g from using AssetRegistry#loadFromUrl).
- ##### Optionalhash?: string
The MD5 hash of the resource file data and the Asset data
field or null if hash was set (e.g from using AssetRegistry#loadFromUrl).
- ##### Optionalsize?: number
The size of the resource file or null if no size was set
(e.g. from using AssetRegistry#loadFromUrl).
- ##### Optionalurl?: string
The URL of the resource file that contains the asset data.

- `Optional`data: any = {}JSON object or string with additional data about the asset.
(e.g. for texture and model assets) or contains the asset data itself (e.g. in the case of
materials).
- `Optional`options: { crossOrigin?: "anonymous" | "use-credentials" | null } = {}The asset handler options. For container options see
ContainerHandler.

##### OptionalcrossOrigin?: "anonymous" | "use-credentials" | null
For use with texture assets
that are loaded using the browser. This setting overrides the default crossOrigin specifier.
For more details on crossOrigin and its use, see
https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/crossOrigin.

#### Returns Asset

#### Example

`const asset = new pc.Asset("a texture", "texture", {    url: "http://example.com/my/assets/here/texture.png"});`Copy

## Properties

### id
id: number = ...The asset id.

### loaded
loaded: boolean = false
True if the asset has finished attempting to load the resource. It is not guaranteed
that the resources are available as there could have been a network error.

### loading
loading: boolean = false
True if the resource is currently being loaded.

### options
options: any = {}
Optional JSON data that contains the asset handler options.

### registry
registry: AssetRegistry | null = null
The asset registry that this Asset belongs to.

### tags
tags: Tags = ...
Asset tags. Enables finding of assets by tags using the AssetRegistry#findByTag method.

### type
type:
    | "animation"
    | "container"
    | "font"
    | "audio"
    | "html"
    | "script"
    | "template"
    | "text"
    | "json"
    | "binary"
    | "texture"
    | "model"
    | "material"
    | "textureatlas"
    | "cubemap"
    | "shader"
    | "css"
    | "sprite"
    | "render"
    | "gsplat"
The type of the asset.

## Accessors

### data
- get data(): anyGets optional asset JSON data.

#### Returns any
- set data(value: any): voidSets optional asset JSON data. This contains either the complete resource data (such as in
the case of a material) or additional data (such as in the case of a model which contains
mappings from mesh to material).

#### Parameters
value: any

#### Returns void

### file
- get file(): anyGets the file details or null if no file.

#### Returns any
- set file(value: any): voidSets the file details or null if no file.

#### Parameters
value: any

#### Returns void

### name
- get name(): stringGets the asset name.

#### Returns string
- set name(value: string): voidSets the asset name.

#### Parameters
value: string

#### Returns void

### preload
- get preload(): booleanGets whether to preload an asset.

#### Returns boolean
- set preload(value: boolean): voidSets whether to preload an asset. If true, the asset will be loaded during the preload phase
of application initialization or when calling AssetRegistry#add.

#### Parameters
value: boolean

#### Returns void

### resource
- get resource(): anyGets the asset resource.

#### Returns any
- set resource(value: any): voidSets the asset resource. For example, a StandardMaterial or a Texture.

#### Parameters
value: any

#### Returns void

### resources
- get resources(): any[]Gets the asset resources.

#### Returns any[]
- set resources(value: any[]): voidSets the asset resources. Some assets can hold more than one runtime resource (cube maps,
for example).

#### Parameters
value: any[]

#### Returns void

## Methods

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

### getFileUrl
- getFileUrl(): string | nullReturn the URL required to fetch the file for this asset.

#### Returns string | null
The URL. Returns null if the asset has no associated file.

#### Example
`const assets = app.assets.find("My Image", "texture");const img = "<img src='" + assets[0].getFileUrl() + "'>";`Copy

### hasEvent
- hasEvent(name: string): booleanTest if there are any handlers bound to an event name.

#### Parameters
name: stringThe name of the event to test.

#### Returns boolean
True if the object has handlers bound to the specified event name.

#### Example

`obj.on('test', () => {}); // bind an event to 'test'obj.hasEvent('test'); // returns trueobj.hasEvent('hello'); // returns false`Copy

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

### ready
- ready(callback: AssetReadyCallback, scope?: any): voidTake a callback which is called as soon as the asset is loaded. If the asset is already
loaded the callback is called straight away.

#### Parameters
callback: AssetReadyCallbackThe function called when the asset is ready. Passed
the (asset) arguments.
- `Optional`scope: anyScope object to use when calling the callback.

#### Returns void

#### Example
`const asset = app.assets.find("My Asset");asset.ready((asset) => {    // asset loaded});app.assets.load(asset);`Copy

### unload
- unload(): voidDestroys the associated resource and marks asset as unloaded.

#### Returns void

#### Example
`const asset = app.assets.find("My Asset");asset.unload();// asset.resource is null`Copy

## Events

### StaticEVENT_ADDLOCALIZED
EVENT_ADDLOCALIZED: string = 'add:localized'Fired when we add a new localized asset id to the asset.

#### Example

`asset.on('add:localized', (locale, assetId) => {   console.log(`Asset ${asset.name} has added localized asset ${assetId} for locale ${locale}`);});`Copy

### StaticEVENT_CHANGE
EVENT_CHANGE: string = 'change'Fired when one of the asset properties `file`, `data`, `resource` or `resources` is changed.

#### Example

`asset.on('change', (asset, property, newValue, oldValue) => {   console.log(`Asset ${asset.name} has property ${property} changed from ${oldValue} to ${newValue}`);});`Copy

### StaticEVENT_ERROR
EVENT_ERROR: string = 'error'Fired if the asset encounters an error while loading.

#### Example

`asset.on('error', (err, asset) => {   console.error(`Error loading asset ${asset.name}: ${err}`);});`Copy

### StaticEVENT_LOAD
EVENT_LOAD: string = 'load'Fired when the asset has completed loading.

#### Example

`asset.on('load', (asset) => {    console.log(`Asset loaded: ${asset.name}`);});`Copy

### StaticEVENT_PROGRESS
EVENT_PROGRESS: string = 'progress'Fired when the asset's stream download progresses.

Please note:

- only gsplat assets current emit this event

- totalBytes may not be reliable as it is based on the content-length header of the response

#### Example

`asset.on('progress', (receivedBytes, totalBytes) => {   console.log(`Asset ${asset.name} progress ${readBytes / totalBytes}`);});`Copy

### StaticEVENT_REMOVE
EVENT_REMOVE: string = 'remove'Fired when the asset is removed from the asset registry.

#### Example

`asset.on('remove', (asset) => {   console.log(`Asset removed: ${asset.name}`);});`Copy

### StaticEVENT_REMOVELOCALIZED
EVENT_REMOVELOCALIZED: string = 'remove:localized'Fired when we remove a localized asset id from the asset.

#### Example

`asset.on('remove:localized', (locale, assetId) => {  console.log(`Asset ${asset.name} has removed localized asset ${assetId} for locale ${locale}`);});`Copy

### StaticEVENT_UNLOAD
EVENT_UNLOAD: string = 'unload'Fired just before the asset unloads the resource. This allows for the opportunity to prepare
for an asset that will be unloaded. E.g. Changing the texture of a model to a default before
the one it was using is unloaded.

#### Example
`asset.on('unload', (asset) => {   console.log(`Asset about to unload: ${asset.name}`);});`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorPropertiesidloadedloadingoptionsregistrytagstypeAccessorsdatafilenamepreloadresourceresourcesMethodsfiregetFileUrlhasEventoffononcereadyunloadEventsEVENT_ADDLOCALIZEDEVENT_CHANGEEVENT_ERROREVENT_LOADEVENT_PROGRESSEVENT_REMOVEEVENT_REMOVELOCALIZEDEVENT_UNLOAD