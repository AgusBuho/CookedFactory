# Scene

Source: https://api.playcanvas.com/engine/classes/Scene.html

- Scene

# Class Scene

A scene is graphical representation of an environment. It manages the scene hierarchy, all
graphical objects, lights, and scene-wide properties.

#### Hierarchy (View Summary)
- EventHandlerScene

##### Index

### Properties
ambientBake
ambientBakeOcclusionBrightness
ambientBakeOcclusionContrast
ambientLight
ambientLuminance
exposure
lightmapFilterEnabled
lightmapHDR
lightmapMaxResolution
lightmapMode
lightmapSizeMultiplier
physicalUnits
root

### Accessors
ambientBakeNumSamples
ambientBakeSpherePart
clusteredLightingEnabled
envAtlas
fog
gsplat
layers
lighting
lightmapFilterRange
lightmapFilterSmoothness
lightmapPixelFormat
prefilteredCubemaps
sky
skybox
skyboxHighlightMultiplier
skyboxIntensity
skyboxLuminance
skyboxMip
skyboxRotation

### Methods
fire
hasEvent
off
on
once
setSkybox

### Events
EVENT_POSTCULL
EVENT_POSTRENDER
EVENT_POSTRENDER_LAYER
EVENT_PRECULL
EVENT_PRERENDER
EVENT_PRERENDER_LAYER
EVENT_SETLAYERS
EVENT_SETSKYBOX

## Properties

### ambientBake
ambientBake: boolean = false
If enabled, the ambient lighting will be baked into lightmaps. This will be either the
Scene#skybox if set up, otherwise Scene#ambientLight. Defaults to false.

### ambientBakeOcclusionBrightness
ambientBakeOcclusionBrightness: number = 0
If Scene#ambientBake is true, this specifies the brightness of ambient occlusion.
Typical range is -1 to 1. Defaults to 0, representing no change to brightness.

### ambientBakeOcclusionContrast
ambientBakeOcclusionContrast: number = 0
If Scene#ambientBake is true, this specifies the contrast of ambient occlusion.
Typical range is -1 to 1. Defaults to 0, representing no change to contrast.

### ambientLight
ambientLight: Color = ...
The color of the scene's ambient light, specified in sRGB color space. Defaults to black
(0, 0, 0).

### ambientLuminance
ambientLuminance: number = 0
The luminosity of the scene's ambient light in lux (lm/m^2). Used if physicalUnits is true. Defaults to 0.

### exposure
exposure: number = 1
The exposure value tweaks the overall brightness of the scene. Ignored if physicalUnits is true. Defaults to 1.

### lightmapFilterEnabled
lightmapFilterEnabled: boolean = false
Enables bilateral filter on runtime baked color lightmaps, which removes the noise and
banding while preserving the edges. Defaults to false. Note that the filtering takes place
in the image space of the lightmap, and it does not filter across lightmap UV space seams,
often making the seams more visible. It's important to balance the strength of the filter
with number of samples used for lightmap baking to limit the visible artifacts.

### lightmapHDR
lightmapHDR: boolean = false
Enables HDR lightmaps. This can result in smoother lightmaps especially when many samples
are used. Defaults to false.

### lightmapMaxResolution
lightmapMaxResolution: number = 2048
The maximum lightmap resolution. Defaults to 2048.

### lightmapMode
lightmapMode: number = BAKE_COLORDIR
The lightmap baking mode. Can be:

- BAKE_COLOR: single color lightmap

- BAKE_COLORDIR: single color lightmap + dominant light direction (used for bump or
specular). Only lights with bakeDir=true will be used for generating the dominant light
direction.

Defaults to BAKE_COLORDIR.

### lightmapSizeMultiplier
lightmapSizeMultiplier: number = 1
The lightmap resolution multiplier. Defaults to 1.

### physicalUnits
physicalUnits: boolean = false
Use physically based units for cameras and lights. When used, the exposure value is ignored.

### root
root: Entity = null
The root entity of the scene, which is usually the only child to the Application
root entity.

## Accessors

### ambientBakeNumSamples
- get ambientBakeNumSamples(): numberGets the number of samples used to bake the ambient light into the lightmap.

#### Returns number
- set ambientBakeNumSamples(value: number): voidSets the number of samples used to bake the ambient light into the lightmap. Note that
Scene#ambientBake must be true for this to have an effect. Defaults to 1. Maximum
value is 255.

#### Parameters
value: number

#### Returns void

### ambientBakeSpherePart
- get ambientBakeSpherePart(): numberGets the part of the sphere which represents the source of ambient light.

#### Returns number
- set ambientBakeSpherePart(value: number): voidSets the part of the sphere which represents the source of ambient light. Note that
Scene#ambientBake must be true for this to have an effect. The valid range is 0..1,
representing a part of the sphere from top to the bottom. A value of 0.5 represents the
upper hemisphere. A value of 1 represents a full sphere. Defaults to 0.4, which is a smaller
upper hemisphere as this requires fewer samples to bake.

#### Parameters
value: number

#### Returns void

### clusteredLightingEnabled
- get clusteredLightingEnabled(): booleanGets whether clustered lighting is enabled.

#### Returns boolean
- set clusteredLightingEnabled(value: boolean): voidSets whether clustered lighting is enabled. Set to false before the first frame is rendered
to use non-clustered lighting. Defaults to true.

#### Parameters
value: boolean

#### Returns void

### envAtlas
- get envAtlas(): Texture | nullGets the environment lighting atlas.

#### Returns Texture | null
- set envAtlas(value: Texture | null): voidSets the environment lighting atlas.

#### Parameters
value: Texture | null

#### Returns void

### fog
- get fog(): FogParamsGets the FogParams that define fog parameters.

#### Returns FogParams

### gsplat
- get gsplat(): GSplatParamsGets the GSplat parameters.

#### Returns GSplatParams

### layers
- get layers(): LayerCompositionGets the LayerComposition that defines rendering order of this scene.

#### Returns LayerComposition
- set layers(layers: LayerComposition): voidSets the LayerComposition that defines rendering order of this scene.

#### Parameters
layers: LayerComposition

#### Returns void

### lighting
- get lighting(): LightingParamsGets the LightingParams that define lighting parameters.

#### Returns LightingParams

### lightmapFilterRange
- get lightmapFilterRange(): numberGets the range parameter of the bilateral filter.

#### Returns number
- set lightmapFilterRange(value: number): voidSets the range parameter of the bilateral filter. It's used when Scene#lightmapFilterEnabled
is enabled. Larger value applies more widespread blur. This needs to be a positive non-zero
value. Defaults to 10.

#### Parameters
value: number

#### Returns void

### lightmapFilterSmoothness
- get lightmapFilterSmoothness(): numberGets the spatial parameter of the bilateral filter.

#### Returns number
- set lightmapFilterSmoothness(value: number): voidSets the spatial parameter of the bilateral filter. It's used when Scene#lightmapFilterEnabled
is enabled. Larger value blurs less similar colors. This needs to be a positive non-zero
value. Defaults to 0.2.

#### Parameters
value: number

#### Returns void

### lightmapPixelFormat
- get lightmapPixelFormat(): numberGets the lightmap pixel format.

#### Returns number

### prefilteredCubemaps
- get prefilteredCubemaps(): Texture[]Gets the 6 prefiltered cubemaps acting as the source of image-based lighting.

#### Returns Texture[]
- set prefilteredCubemaps(value: Texture[]): voidSets the 6 prefiltered cubemaps acting as the source of image-based lighting.

#### Parameters
value: Texture[]

#### Returns void

### sky
- get sky(): SkyGets the Sky that defines sky properties.

#### Returns Sky

### skybox
- get skybox(): Texture | nullGets the base cubemap texture used as the scene's skybox when skyboxMip is 0.

#### Returns Texture | null
- set skybox(value: Texture | null): voidSets the base cubemap texture used as the scene's skybox when skyboxMip is 0. Defaults to null.

#### Parameters
value: Texture | null

#### Returns void

### skyboxHighlightMultiplier
- get skyboxHighlightMultiplier(): numberGets the highlight multiplied for the skybox.

#### Returns number
- set skyboxHighlightMultiplier(value: number): voidSets the highlight multiplier for the skybox. The HDR skybox can represent brightness levels
up to a maximum of 64, with any values beyond this being clipped. This limitation prevents
the accurate representation of extremely bright sources, such as the Sun, which can affect
HDR bloom rendering by not producing enough bloom. The multiplier adjusts the brightness
after clipping, enhancing the bloom effect for bright sources. Defaults to 1.

#### Parameters
value: number

#### Returns void

### skyboxIntensity
- get skyboxIntensity(): numberGets the multiplier for skybox intensity.

#### Returns number
- set skyboxIntensity(value: number): voidSets the multiplier for skybox intensity. Defaults to 1. Unused if physical units are used.

#### Parameters
value: number

#### Returns void

### skyboxLuminance
- get skyboxLuminance(): numberGets the luminance (in lm/m^2) of the skybox.

#### Returns number
- set skyboxLuminance(value: number): voidSets the luminance (in lm/m^2) of the skybox. Defaults to 0. Only used if physical units are used.

#### Parameters
value: number

#### Returns void

### skyboxMip
- get skyboxMip(): numberGets the mip level of the skybox to be displayed.

#### Returns number
- set skyboxMip(value: number): voidSets the mip level of the skybox to be displayed. Only valid for prefiltered cubemap skyboxes.
Defaults to 0 (base level).

#### Parameters
value: number

#### Returns void

### skyboxRotation
- get skyboxRotation(): QuatGets the rotation of the skybox to be displayed.

#### Returns Quat
- set skyboxRotation(value: Quat): voidSets the rotation of the skybox to be displayed. Defaults to Quat.IDENTITY.

#### Parameters
value: Quat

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

### setSkybox
- setSkybox(cubemaps?: Texture[]): voidSets the cubemap for the scene skybox.

#### Parameters
`Optional`cubemaps: Texture[]An array of cubemaps corresponding to the skybox at
different mip levels. If undefined, scene will remove skybox. Cubemap array should be of
size 7, with the first element (index 0) corresponding to the base cubemap (mip level 0)
with original resolution. Each remaining element (index 1-6) corresponds to a fixed
prefiltered resolution (128x128, 64x64, 32x32, 16x16, 8x8, 4x4).

#### Returns void

## Events

### StaticEVENT_POSTCULL
EVENT_POSTCULL: string = 'postcull'Fired after visibility culling is performed for the camera.

#### Example

`app.scene.on('postcull', (camera) => {   console.log(`Visibility culling was performed for camera ${camera.entity.name}`);});`Copy

### StaticEVENT_POSTRENDER
EVENT_POSTRENDER: string = 'postrender'Fired when the camera renders the scene. The handler is passed the CameraComponent
that rendered the scene.

#### Example

`app.scene.on('postrender', (camera) => {   console.log(`Camera ${camera.entity.name} rendered the scene`);});`Copy

### StaticEVENT_POSTRENDER_LAYER
EVENT_POSTRENDER_LAYER: string = 'postrender:layer'Fired when the camera renders a layer. The handler is passed the CameraComponent,
the Layer that will be rendered, and a boolean parameter set to true if the layer is
transparent. This is called during rendering to a render target or a default framebuffer, and
additional rendering can be performed here, for example using QuadRender#render.

#### Example

`app.scene.on('postrender:layer', (camera, layer, transparent) => {   console.log(`Camera ${camera.entity.name} rendered the layer ${layer.name} (transparent: ${transparent})`);});`Copy

### StaticEVENT_PRECULL
EVENT_PRECULL: string = 'precull'Fired before visibility culling is performed for the camera.

#### Example

`app.scene.on('precull', (camera) => {   console.log(`Visibility culling will be performed for camera ${camera.entity.name}`);});`Copy

### StaticEVENT_PRERENDER
EVENT_PRERENDER: string = 'prerender'Fired before the camera renders the scene. The handler is passed the CameraComponent
that will render the scene.

#### Example

`app.scene.on('prerender', (camera) => {   console.log(`Camera ${camera.entity.name} will render the scene`);});`Copy

### StaticEVENT_PRERENDER_LAYER
EVENT_PRERENDER_LAYER: string = 'prerender:layer'Fired before the camera renders a layer. The handler is passed the CameraComponent,
the Layer that will be rendered, and a boolean parameter set to true if the layer is
transparent. This is called during rendering to a render target or a default framebuffer, and
additional rendering can be performed here, for example using QuadRender#render.

#### Example

`app.scene.on('prerender:layer', (camera, layer, transparent) => {   console.log(`Camera ${camera.entity.name} will render the layer ${layer.name} (transparent: ${transparent})`);});`Copy

### StaticEVENT_SETLAYERS
EVENT_SETLAYERS: string = 'set:layers'Fired when the layer composition is set. Use this event to add callbacks or advanced
properties to your layers. The handler is passed the old and the new
LayerComposition.

#### Example

`app.scene.on('set:layers', (oldComp, newComp) => {    const list = newComp.layerList;    for (let i = 0; i list.length; i++) {        const layer = list[i];        switch (layer.name) {            case 'MyLayer':                layer.onEnable = myOnEnableFunction;                layer.onDisable = myOnDisableFunction;                break;            case 'MyOtherLayer':                layer.clearColorBuffer = true;                break;        }    }});`Copy

### StaticEVENT_SETSKYBOX
EVENT_SETSKYBOX: string = 'set:skybox'Fired when the skybox is set. The handler is passed the Texture that is the
previously used skybox cubemap texture. The new skybox cubemap texture is in the
Scene#skybox property.

#### Example
`app.scene.on('set:skybox', (oldSkybox) => {    console.log(`Skybox changed from ${oldSkybox.name} to ${app.scene.skybox.name}`);});`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
PropertiesambientBakeambientBakeOcclusionBrightnessambientBakeOcclusionContrastambientLightambientLuminanceexposurelightmapFilterEnabledlightmapHDRlightmapMaxResolutionlightmapModelightmapSizeMultiplierphysicalUnitsrootAccessorsambientBakeNumSamplesambientBakeSpherePartclusteredLightingEnabledenvAtlasfoggsplatlayerslightinglightmapFilterRangelightmapFilterSmoothnesslightmapPixelFormatprefilteredCubemapsskyskyboxskyboxHighlightMultiplierskyboxIntensityskyboxLuminanceskyboxMipskyboxRotationMethodsfirehasEventoffononcesetSkyboxEventsEVENT_POSTCULLEVENT_POSTRENDEREVENT_POSTRENDER_LAYEREVENT_PRECULLEVENT_PRERENDEREVENT_PRERENDER_LAYEREVENT_SETLAYERSEVENT_SETSKYBOX