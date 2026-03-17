# Application

Source: https://api.playcanvas.com/engine/classes/Application.html

- Application

# Class Application

Application is a subclass of AppBase, which represents the base functionality for all
PlayCanvas applications. It acts as a convenience class by internally registering all
ComponentSystems and ResourceHandlers implemented in the PlayCanvas Engine. This
makes app setup simple but results in the full engine being included when bundling your
application.

#### Hierarchy (View Summary)
- AppBaseApplication

##### Index

### Constructors
constructor

### Properties
assets
autoRender
elementInput
gamepads
graphicsDevice
i18n
keyboard
lightmapper
loader
maxDeltaTime
mouse
renderNextFrame
root
scene
scenes
scripts
scriptsOrder
systems
timeScale
touch
xr

### Accessors
batcher
fillMode
resolutionMode

### Methods
applySceneSettings
configure
destroy
drawLine
drawLineArrays
drawLines
fire
hasEvent
init
isHidden
off
on
once
preload
resizeCanvas
setAreaLightLuts
setCanvasFillMode
setCanvasResolution
setSkybox
start
update
updateCanvasSize
getApplication

## Constructors

### constructor
- new Application(    canvas: OffscreenCanvas | HTMLCanvasElement,    options?: {        assetPrefix?: string;        elementInput?: ElementInput;        gamepads?: GamePads;        graphicsDevice?: GraphicsDevice;        graphicsDeviceOptions?: any;        keyboard?: Keyboard;        mouse?: Mouse;        scriptPrefix?: string;        scriptsOrder?: string[];        touch?: TouchDevice;    },): ApplicationCreate a new Application instance.
Automatically registers these component systems with the application's component system registry:

anim (AnimComponentSystem)

- animation (AnimationComponentSystem)

- audiolistener (AudioListenerComponentSystem)

- button (ButtonComponentSystem)

- camera (CameraComponentSystem)

- collision (CollisionComponentSystem)

- element (ElementComponentSystem)

- layoutchild (LayoutChildComponentSystem)

- layoutgroup (LayoutGroupComponentSystem)

- light (LightComponentSystem)

- model (ModelComponentSystem)

- particlesystem (ParticleSystemComponentSystem)

- rigidbody (RigidBodyComponentSystem)

- render (RenderComponentSystem)

- screen (ScreenComponentSystem)

- script (ScriptComponentSystem)

- scrollbar (ScrollbarComponentSystem)

- scrollview (ScrollViewComponentSystem)

- sound (SoundComponentSystem)

- sprite (SpriteComponentSystem)

#### Parameters
- canvas: OffscreenCanvas | HTMLCanvasElementThe canvas element.
- `Optional`options: {    assetPrefix?: string;    elementInput?: ElementInput;    gamepads?: GamePads;    graphicsDevice?: GraphicsDevice;    graphicsDeviceOptions?: any;    keyboard?: Keyboard;    mouse?: Mouse;    scriptPrefix?: string;    scriptsOrder?: string[];    touch?: TouchDevice;} = {}The options object to configure the Application.

##### OptionalassetPrefix?: string
Prefix to apply to asset urls before loading.
- ##### OptionalelementInput?: ElementInput
Input handler for ElementComponents.
- ##### Optionalgamepads?: GamePads
Gamepad handler for input.
- ##### OptionalgraphicsDevice?: GraphicsDevice
The graphics device used by the
application. If not provided, a WebGl graphics device will be created.
- ##### OptionalgraphicsDeviceOptions?: any
Options object that is passed into the
GraphicsDevice constructor.
- ##### Optionalkeyboard?: Keyboard
Keyboard handler for input.
- ##### Optionalmouse?: Mouse
Mouse handler for input.
- ##### OptionalscriptPrefix?: string
Prefix to apply to script urls before loading.
- ##### OptionalscriptsOrder?: string[]
Scripts in order of loading first.
- ##### Optionaltouch?: TouchDevice
TouchDevice handler for input.

#### Returns Application

#### Example

`// Engine-only example: create the application manuallyconst app = new pc.Application(canvas, options);// Start the application's main loopapp.start();`Copy

## Properties

### assets
assets: AssetRegistryThe asset registry managed by the application.

#### Example

`// Search the asset registry for all assets with the tag 'vehicle'const vehicleAssets = this.app.assets.findByTag('vehicle');`Copy

### autoRender
autoRender: boolean = trueWhen true, the application's render function is called every frame. Setting autoRender to
false is useful to applications where the rendered image may often be unchanged over time.
This can heavily reduce the application's load on the CPU and GPU. Defaults to true.

#### Example

`// Disable rendering every frame and only render on a keydown eventthis.app.autoRender = false;this.app.keyboard.on('keydown', (event) => {    this.app.renderNextFrame = true;});`Copy

### elementInput
elementInput: ElementInput | null = nullUsed to handle input for ElementComponents.

### gamepads
gamepads: GamePads | null = null
Used to access GamePad input.

### graphicsDevice
graphicsDevice: GraphicsDevice
The graphics device used by the application.

### i18n
i18n: I18n = ...
Handles localization.

### keyboard
keyboard: Keyboard | null = null
The keyboard device.

### lightmapper
lightmapper: Lightmapper | null = null
The run-time lightmapper.

### loader
loader: ResourceLoader = ...
The resource loader.

### maxDeltaTime
maxDeltaTime: number = 0.1
Clamps per-frame delta time to an upper bound. Useful since returning from a tab
deactivation can generate huge values for dt, which can adversely affect game state.
Defaults to 0.1 (seconds).

#### Example

`// Don't clamp inter-frame times of 200ms or lessthis.app.maxDeltaTime = 0.2;`Copy

### mouse
mouse: Mouse | null = nullThe mouse device.

### renderNextFrame
renderNextFrame: boolean = false
Set to true to render the scene on the next iteration of the main loop. This only has an
effect if autoRender is set to false. The value of renderNextFrame is set back to
false again as soon as the scene has been rendered.

#### Example

`// Render the scene only while space key is pressedif (this.app.keyboard.isPressed(pc.KEY_SPACE)) {    this.app.renderNextFrame = true;}`Copy

### root
root: EntityThe root entity of the application.

#### Example

`// Return the first entity called 'Camera' in a depth-first search of the scene hierarchyconst camera = this.app.root.findByName('Camera');`Copy

### scene
scene: SceneThe scene managed by the application.

#### Example

`// Set the fog type property of the application's scenethis.app.scene.fog.type = pc.FOG_LINEAR;`Copy

### scenes
scenes: SceneRegistry = ...The scene registry managed by the application.

#### Example

`// Search the scene registry for a item with the name 'racetrack1'const sceneItem = this.app.scenes.find('racetrack1');// Load the scene using the item's urlthis.app.scenes.loadScene(sceneItem.url);`Copy

### scripts
scripts: ScriptRegistry = ...The application's script registry.

### scriptsOrder
scriptsOrder: string[] = []
Scripts in order of loading first.

### systems
systems: ComponentSystemRegistry = ...
The application's component system registry.

#### Example

`// Set global gravity to zerothis.app.systems.rigidbody.gravity.set(0, 0, 0);`Copy

#### Example
`// Set the global sound volume to 50%this.app.systems.sound.volume = 0.5;`Copy

### timeScale
timeScale: number = 1Scales the global time delta. Defaults to 1.

#### Example

`// Set the app to run at half speedthis.app.timeScale = 0.5;`Copy

### touch
touch: TouchDevice | null = nullUsed to get touch events input.

### xr
xr: XrManager | null = null
The XR Manager that provides ability to start VR/AR sessions.

#### Example

`// check if VR is availableif (app.xr.isAvailable(pc.XRTYPE_VR)) {    // VR is available}`Copy

## Accessors

### batcher
- get batcher(): BatchManagerThe application's batch manager. The batch manager is used to merge mesh instances in
the scene, which reduces the overall number of draw calls, thereby boosting performance.

#### Returns BatchManager

### fillMode
- get fillMode(): stringThe current fill mode of the canvas. Can be:

FILLMODE_NONE: the canvas will always match the size provided.

- FILLMODE_FILL_WINDOW: the canvas will simply fill the window, changing aspect ratio.

- FILLMODE_KEEP_ASPECT: the canvas will grow to fill the window as best it can while
maintaining the aspect ratio.

#### Returns string

### resolutionMode
- get resolutionMode(): stringThe current resolution mode of the canvas, Can be:

RESOLUTION_AUTO: if width and height are not provided, canvas will be resized to
match canvas client size.

- RESOLUTION_FIXED: resolution of canvas will be fixed.

#### Returns string

## Methods

### applySceneSettings
- applySceneSettings(    settings: {        physics: { gravity: number[] };        render: {            ambientBake?: boolean;            ambientBakeNumSamples?: number;            ambientBakeOcclusionBrightness?: number;            ambientBakeOcclusionContrast?: number;            ambientBakeSpherePart?: number;            ambientLuminance: number;            clusteredLightingEnabled?: boolean;            exposure: number;            fog: string;            fog_color: number[];            fog_density: number;            fog_end: number;            fog_start: number;            gamma_correction: number;            global_ambient: number[];            lightingAreaLightsEnabled?: boolean;            lightingCells?: number[];            lightingCookieAtlasResolution?: number;            lightingCookiesEnabled?: boolean;            lightingMaxLightsPerCell?: number;            lightingShadowAtlasResolution?: number;            lightingShadowsEnabled?: boolean;            lightingShadowType?: number;            lightmapFilterEnabled?: boolean;            lightmapFilterRange?: number;            lightmapFilterSmoothness?: number;            lightmapMaxResolution: number;            lightmapMode: number;            lightmapSizeMultiplier: number;            skybox?: number | null;            skyboxIntensity?: number;            skyboxLuminance?: number;            skyboxMip?: number;            skyboxRotation?: number[];            skyCenter?: number[];            skyMeshPosition?: number[];            skyMeshRotation?: number[];            skyMeshScale?: number[];            skyType?: string;            tonemapping: number;        };    },): voidApply scene settings to the current scene. Useful when your scene settings are parsed or
generated from a non-URL source.

#### Parameters
settings: {    physics: { gravity: number[] };    render: {        ambientBake?: boolean;        ambientBakeNumSamples?: number;        ambientBakeOcclusionBrightness?: number;        ambientBakeOcclusionContrast?: number;        ambientBakeSpherePart?: number;        ambientLuminance: number;        clusteredLightingEnabled?: boolean;        exposure: number;        fog: string;        fog_color: number[];        fog_density: number;        fog_end: number;        fog_start: number;        gamma_correction: number;        global_ambient: number[];        lightingAreaLightsEnabled?: boolean;        lightingCells?: number[];        lightingCookieAtlasResolution?: number;        lightingCookiesEnabled?: boolean;        lightingMaxLightsPerCell?: number;        lightingShadowAtlasResolution?: number;        lightingShadowsEnabled?: boolean;        lightingShadowType?: number;        lightmapFilterEnabled?: boolean;        lightmapFilterRange?: number;        lightmapFilterSmoothness?: number;        lightmapMaxResolution: number;        lightmapMode: number;        lightmapSizeMultiplier: number;        skybox?: number | null;        skyboxIntensity?: number;        skyboxLuminance?: number;        skyboxMip?: number;        skyboxRotation?: number[];        skyCenter?: number[];        skyMeshPosition?: number[];        skyMeshRotation?: number[];        skyMeshScale?: number[];        skyType?: string;        tonemapping: number;    };}The scene settings to be applied.

##### physics: { gravity: number[] }
The physics settings to be applied.

##### gravity: number[]
The world space vector representing global
gravity in the physics simulation. Must be a fixed size array with three number elements,
corresponding to each axis [ X, Y, Z ].

- ##### render: {    ambientBake?: boolean;    ambientBakeNumSamples?: number;    ambientBakeOcclusionBrightness?: number;    ambientBakeOcclusionContrast?: number;    ambientBakeSpherePart?: number;    ambientLuminance: number;    clusteredLightingEnabled?: boolean;    exposure: number;    fog: string;    fog_color: number[];    fog_density: number;    fog_end: number;    fog_start: number;    gamma_correction: number;    global_ambient: number[];    lightingAreaLightsEnabled?: boolean;    lightingCells?: number[];    lightingCookieAtlasResolution?: number;    lightingCookiesEnabled?: boolean;    lightingMaxLightsPerCell?: number;    lightingShadowAtlasResolution?: number;    lightingShadowsEnabled?: boolean;    lightingShadowType?: number;    lightmapFilterEnabled?: boolean;    lightmapFilterRange?: number;    lightmapFilterSmoothness?: number;    lightmapMaxResolution: number;    lightmapMode: number;    lightmapSizeMultiplier: number;    skybox?: number | null;    skyboxIntensity?: number;    skyboxLuminance?: number;    skyboxMip?: number;    skyboxRotation?: number[];    skyCenter?: number[];    skyMeshPosition?: number[];    skyMeshRotation?: number[];    skyMeshScale?: number[];    skyType?: string;    tonemapping: number;}
The rendering settings to be applied.

##### OptionalambientBake?: boolean
Enable baking ambient light into lightmaps. Defaults to false.
- ##### OptionalambientBakeNumSamples?: number
Number of samples to use when baking ambient light. Defaults to 1.
- ##### OptionalambientBakeOcclusionBrightness?: number
Brightness of the baked ambient occlusion. Defaults to 0.
- ##### OptionalambientBakeOcclusionContrast?: number
Contrast of the baked ambient occlusion. Defaults to 0.
- ##### OptionalambientBakeSpherePart?: number
How much of the sphere to include when baking ambient light. Defaults to 0.4.
- ##### ambientLuminance: number
Lux (lm/m^2) value for ambient light intensity.
- ##### OptionalclusteredLightingEnabled?: boolean
Enable clustered lighting. Defaults to false.
- ##### exposure: number
The exposure value tweaks the overall brightness
of the scene.
- ##### fog: string
The type of fog used by the scene. Can be:

FOG_NONE

- FOG_LINEAR

- FOG_EXP

- FOG_EXP2

- ##### fog_color: number[]
The color of the fog (if enabled). Must be a
fixed size array with three number elements, corresponding to each color channel [ R, G, B ].
- ##### fog_density: number
The density of the fog (if enabled). This
property is only valid if the fog property is set to FOG_EXP or FOG_EXP2.
- ##### fog_end: number
The distance from the viewpoint where linear fog
reaches its maximum. This property is only valid if the fog property is set to FOG_LINEAR.
- ##### fog_start: number
The distance from the viewpoint where linear fog
begins. This property is only valid if the fog property is set to FOG_LINEAR.
- ##### gamma_correction: number
The gamma correction to apply when
rendering the scene. Can be:

GAMMA_NONE

- GAMMA_SRGB

- ##### global_ambient: number[]
The color of the scene's ambient light.
Must be a fixed size array with three number elements, corresponding to each color channel
[ R, G, B ].
- ##### OptionallightingAreaLightsEnabled?: boolean
If set to true, the clustered lighting will support area lights. Defaults to false.
- ##### OptionallightingCells?: number[]
Number of cells along each world space axis the space containing lights
is subdivided into. Defaults to [10, 3, 10].
Only lights with bakeDir=true will be used for generating the dominant light direction.
- ##### OptionallightingCookieAtlasResolution?: number
Resolution of the atlas texture storing all non-directional cookie textures. Defaults to 2048.
- ##### OptionallightingCookiesEnabled?: boolean
If set to true, the clustered lighting will support cookie textures. Defaults to false.
- ##### OptionallightingMaxLightsPerCell?: number
Maximum number of lights a cell can store. Defaults to 255.
- ##### OptionallightingShadowAtlasResolution?: number
Resolution of the atlas texture storing all non-directional shadow textures. Defaults to 2048.
- ##### OptionallightingShadowsEnabled?: boolean
If set to true, the clustered lighting will support shadows. Defaults to true.
- ##### OptionallightingShadowType?: number
The type of shadow filtering used by all shadows. Can be:

SHADOW_PCF1_32F

- SHADOW_PCF3_32F

- SHADOW_PCF5_32F

- SHADOW_PCF1_16F

- SHADOW_PCF3_16F

- SHADOW_PCF5_16F

Defaults to SHADOW_PCF3_32F.

- ##### OptionallightmapFilterEnabled?: boolean
Enables bilateral filter on runtime baked color lightmaps. Defaults to false.
- ##### OptionallightmapFilterRange?: number
Sets the range parameter of the bilateral filter. Defaults to 10.
- ##### OptionallightmapFilterSmoothness?: number
Sets the spatial parameter of the bilateral filter. Defaults to 0.2.
- ##### lightmapMaxResolution: number
The maximum lightmap resolution.
- ##### lightmapMode: number
The lightmap baking mode. Can be:

BAKE_COLOR: single color lightmap

- BAKE_COLORDIR: single color lightmap + dominant light direction (used for bump/specular)

- ##### lightmapSizeMultiplier: number
The lightmap resolution multiplier.
- ##### Optionalskybox?: number | null
The asset ID of the cube map texture to be
used as the scene's skybox. Defaults to null.
- ##### OptionalskyboxIntensity?: number
Multiplier for skybox intensity. Defaults to 1.
- ##### OptionalskyboxLuminance?: number
Lux (lm/m^2) value for skybox intensity when physical light units are enabled. Defaults to 20000.
- ##### OptionalskyboxMip?: number
The mip level of the skybox to be displayed. Defaults to 0.
Only valid for prefiltered cubemap skyboxes.
- ##### OptionalskyboxRotation?: number[]
Rotation of skybox. Defaults to [0, 0, 0].
- ##### OptionalskyCenter?: number[]
The center of the sky. Ignored for SKYTYPE_INFINITE. Defaults to [0, 1, 0].
- ##### OptionalskyMeshPosition?: number[]
The position of sky mesh. Ignored for SKYTYPE_INFINITE. Defaults to [0, 0, 0].
- ##### OptionalskyMeshRotation?: number[]
The rotation of sky mesh. Ignored for SKYTYPE_INFINITE. Defaults to [0, 0, 0].
- ##### OptionalskyMeshScale?: number[]
The scale of sky mesh. Ignored for SKYTYPE_INFINITE. Defaults to [1, 1, 1].
- ##### OptionalskyType?: string
The type of the sky. One of the SKYTYPE_* constants. Defaults to SKYTYPE_INFINITE.
- ##### tonemapping: number
The tonemapping transform to apply when
writing fragments to the frame buffer. Can be:

TONEMAP_LINEAR

- TONEMAP_FILMIC

- TONEMAP_HEJL

- TONEMAP_ACES

- TONEMAP_ACES2

- TONEMAP_NEUTRAL

#### Returns void

#### Example

`const settings = {    physics: {        gravity: [0, -9.8, 0]    },    render: {        fog_end: 1000,        tonemapping: 0,        skybox: null,        fog_density: 0.01,        gamma_correction: 1,        exposure: 1,        fog_start: 1,        global_ambient: [0, 0, 0],        skyboxIntensity: 1,        skyboxRotation: [0, 0, 0],        fog_color: [0, 0, 0],        lightmapMode: 1,        fog: 'none',        lightmapMaxResolution: 2048,        skyboxMip: 2,        lightmapSizeMultiplier: 16    }};app.applySceneSettings(settings);`Copy

### configure
- configure(url: string, callback: ConfigureAppCallback): voidLoad the application configuration file and apply application properties and fill the asset
registry.

#### Parameters
url: stringThe URL of the configuration file to load.
- callback: ConfigureAppCallbackThe Function called when the configuration file is
loaded and parsed (or an error occurs).

#### Returns void

### destroy
- destroy(): voidDestroys application and removes all event listeners at the end of the current engine frame
update. However, if called outside of the engine frame update, calling destroy() will
destroy the application immediately.

#### Returns void

#### Example
`app.destroy();`Copy

### drawLine
- drawLine(    start: Vec3,    end: Vec3,    color?: Color,    depthTest?: boolean,    layer?: Layer,): voidDraws a single line. Line start and end coordinates are specified in world space. The line
will be flat-shaded with the specified color.

#### Parameters
start: Vec3The start world space coordinate of the line.
- end: Vec3The end world space coordinate of the line.
- `Optional`color: ColorThe color of the line. It defaults to white if not specified.
- `Optional`depthTest: booleanSpecifies if the line is depth tested against the depth
buffer. Defaults to true.
- `Optional`layer: LayerThe layer to render the line into. Defaults to LAYERID_IMMEDIATE.

#### Returns void

#### Example
`// Render a 1-unit long white lineconst start = new pc.Vec3(0, 0, 0);const end = new pc.Vec3(1, 0, 0);app.drawLine(start, end);`Copy

#### Example
`// Render a 1-unit long red line which is not depth tested and renders on top of other geometryconst start = new pc.Vec3(0, 0, 0);const end = new pc.Vec3(1, 0, 0);app.drawLine(start, end, pc.Color.RED, false);`Copy

#### Example
`// Render a 1-unit long white line into the world layerconst start = new pc.Vec3(0, 0, 0);const end = new pc.Vec3(1, 0, 0);const worldLayer = app.scene.layers.getLayerById(pc.LAYERID_WORLD);app.drawLine(start, end, pc.Color.WHITE, true, worldLayer);`Copy

### drawLineArrays
- drawLineArrays(    positions: number[],    colors: number[] | Color,    depthTest?: boolean,    layer?: Layer,): voidRenders an arbitrary number of discrete line segments. The lines are not connected by each
subsequent point in the array. Instead, they are individual segments specified by two
points.

#### Parameters
positions: number[]An array of points to draw lines between. Each point is
represented by 3 numbers - x, y and z coordinate.
- colors: number[] | ColorA single color for all lines, or an array of colors to color
the lines. If an array is specified, number of colors it stores must match the number of
positions provided.
- `Optional`depthTest: boolean = trueSpecifies if the lines are depth tested against the depth
buffer. Defaults to true.
- `Optional`layer: Layer = ...The layer to render the lines into. Defaults to LAYERID_IMMEDIATE.

#### Returns void

#### Example
`// Render 2 discrete line segmentsconst points = [    // Line 1    0, 0, 0,    1, 0, 0,    // Line 2    1, 1, 0,    1, 1, 1];const colors = [    // Line 1    1, 0, 0, 1,  // red    0, 1, 0, 1,  // green    // Line 2    0, 0, 1, 1,  // blue    1, 1, 1, 1   // white];app.drawLineArrays(points, colors);`Copy

### drawLines
- drawLines(    positions: Vec3[],    colors: Color | Color[],    depthTest?: boolean,    layer?: Layer,): voidRenders an arbitrary number of discrete line segments. The lines are not connected by each
subsequent point in the array. Instead, they are individual segments specified by two
points. Therefore, the lengths of the supplied position and color arrays must be the same
and also must be a multiple of 2. The colors of the ends of each line segment will be
interpolated along the length of each line.

#### Parameters
positions: Vec3[]An array of points to draw lines between. The length of the
array must be a multiple of 2.
- colors: Color | Color[]An array of colors or a single color. If an array is
specified, this must be the same length as the position array. The length of the array
must also be a multiple of 2.
- `Optional`depthTest: boolean = trueSpecifies if the lines are depth tested against the depth
buffer. Defaults to true.
- `Optional`layer: Layer = ...The layer to render the lines into. Defaults to LAYERID_IMMEDIATE.

#### Returns void

#### Example
`// Render a single line, with unique colors for each pointconst start = new pc.Vec3(0, 0, 0);const end = new pc.Vec3(1, 0, 0);app.drawLines([start, end], [pc.Color.RED, pc.Color.WHITE]);`Copy

#### Example
`// Render 2 discrete line segmentsconst points = [    // Line 1    new pc.Vec3(0, 0, 0),    new pc.Vec3(1, 0, 0),    // Line 2    new pc.Vec3(1, 1, 0),    new pc.Vec3(1, 1, 1)];const colors = [    // Line 1    pc.Color.RED,    pc.Color.YELLOW,    // Line 2    pc.Color.CYAN,    pc.Color.BLUE];app.drawLines(points, colors);`Copy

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

### hasEvent
- hasEvent(name: string): booleanTest if there are any handlers bound to an event name.

#### Parameters
name: stringThe name of the event to test.

#### Returns boolean
True if the object has handlers bound to the specified event name.

#### Example

`obj.on('test', () => {}); // bind an event to 'test'obj.hasEvent('test'); // returns trueobj.hasEvent('hello'); // returns false`Copy

### init
- init(appOptions: AppOptions): voidInitialize the app.

#### Parameters
appOptions: AppOptionsOptions specifying the init parameters for the app.

#### Returns void

### isHidden
- isHidden(): booleanQueries the visibility of the window or tab in which the application is running.

#### Returns boolean
True if the application is not visible and false otherwise.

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

### preload
- preload(callback: PreloadAppCallback): voidLoad all assets in the asset registry that are marked as 'preload'.

#### Parameters
callback: PreloadAppCallbackFunction called when all assets are loaded.

#### Returns void

### resizeCanvas
- resizeCanvas(width?: number, height?: number): anyResize the application's canvas element in line with the current fill mode.

In FILLMODE_KEEP_ASPECT mode, the canvas will grow to fill the window as best it
can while maintaining the aspect ratio.

- In FILLMODE_FILL_WINDOW mode, the canvas will simply fill the window, changing
aspect ratio.

- In FILLMODE_NONE mode, the canvas will always match the size provided.

#### Parameters
- `Optional`width: numberThe width of the canvas. Only used if current fill mode is FILLMODE_NONE.
- `Optional`height: numberThe height of the canvas. Only used if current fill mode is FILLMODE_NONE.

#### Returns any
A object containing the values calculated to use as width and height.

### setAreaLightLuts
- setAreaLightLuts(ltcMat1: number[], ltcMat2: number[]): voidSets the area light LUT tables for this app.

#### Parameters
ltcMat1: number[]LUT table of type `array` to be set.
- ltcMat2: number[]LUT table of type `array` to be set.

#### Returns void

### setCanvasFillMode
- setCanvasFillMode(mode: string, width?: number, height?: number): voidControls how the canvas fills the window and resizes when the window changes.

#### Parameters
mode: stringThe mode to use when setting the size of the canvas. Can be:

FILLMODE_NONE: the canvas will always match the size provided.

- FILLMODE_FILL_WINDOW: the canvas will simply fill the window, changing aspect ratio.

- FILLMODE_KEEP_ASPECT: the canvas will grow to fill the window as best it can while
maintaining the aspect ratio.

- `Optional`width: numberThe width of the canvas (only used when mode is FILLMODE_NONE).
- `Optional`height: numberThe height of the canvas (only used when mode is FILLMODE_NONE).

#### Returns void

### setCanvasResolution
- setCanvasResolution(mode: string, width?: number, height?: number): voidChange the resolution of the canvas, and set the way it behaves when the window is resized.

#### Parameters
mode: stringThe mode to use when setting the resolution. Can be:

RESOLUTION_AUTO: if width and height are not provided, canvas will be resized to
match canvas client size.

- RESOLUTION_FIXED: resolution of canvas will be fixed.

- `Optional`width: numberThe horizontal resolution, optional in AUTO mode, if not provided
canvas clientWidth is used.
- `Optional`height: numberThe vertical resolution, optional in AUTO mode, if not provided
canvas clientHeight is used.

#### Returns void

### setSkybox
- setSkybox(asset: Asset): voidSets the skybox asset to current scene, and subscribes to asset load/change events.

#### Parameters
asset: AssetAsset of type `skybox` to be set to, or null to remove skybox.

#### Returns void

### start
- start(): voidStart the application. This function does the following:

Fires an event on the application named 'start'

- Calls initialize for all components on entities in the hierarchy

- Fires an event on the application named 'initialize'

- Calls postInitialize for all components on entities in the hierarchy

- Fires an event on the application named 'postinitialize'

- Starts executing the main loop of the application

This function is called internally by PlayCanvas applications made in the Editor but you
will need to call start yourself if you are using the engine stand-alone.

#### Returns void

#### Example

`app.start();`Copy

### update
- update(dt: number): voidUpdate the application. This function will call the update functions and then the postUpdate
functions of all enabled components. It will then update the current state of all connected
input devices. This function is called internally in the application's main loop and does
not need to be called explicitly.

#### Parameters
dt: numberThe time delta in seconds since the last frame.

#### Returns void

### updateCanvasSize
- updateCanvasSize(): voidUpdates the GraphicsDevice canvas size to match the canvas size on the document
page. It is recommended to call this function when the canvas size changes (e.g on window
resize and orientation change events) so that the canvas resolution is immediately updated.

#### Returns void

### StaticgetApplication
- getApplication(id?: string): AppBase | undefinedGet the current application. In the case where there are multiple running applications, the
function can get an application based on a supplied canvas id. This function is particularly
useful when the current Application is not readily available. For example, in the JavaScript
console of the browser's developer tools.

#### Parameters
`Optional`id: stringIf defined, the returned application should use the canvas which has
this id. Otherwise current application will be returned.

#### Returns AppBase | undefined
The running application, if any.

#### Example
`const app = pc.AppBase.getApplication();`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorPropertiesassetsautoRenderelementInputgamepadsgraphicsDevicei18nkeyboardlightmapperloadermaxDeltaTimemouserenderNextFramerootscenescenesscriptsscriptsOrdersystemstimeScaletouchxrAccessorsbatcherfillModeresolutionModeMethodsapplySceneSettingsconfiguredestroydrawLinedrawLineArraysdrawLinesfirehasEventinitisHiddenoffononcepreloadresizeCanvassetAreaLightLutssetCanvasFillModesetCanvasResolutionsetSkyboxstartupdateupdateCanvasSizegetApplication