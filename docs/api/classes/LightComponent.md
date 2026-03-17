# LightComponent

Source: https://api.playcanvas.com/engine/classes/LightComponent.html

- LightComponent

# Class LightComponent

The LightComponent enables an Entity to light the scene. There are three types of light:

- `directional`: A global light that emits light in the direction of the negative y-axis of the
owner entity. Emulates light sources that appear to be infinitely far away such as the sun. The
owner entity's position is effectively ignored.

- `omni`: A local light that emits light in all directions from the owner entity's position.
Emulates candles, lamps, bulbs, etc.

- `spot`: A local light that emits light similarly to an omni light but is bounded by a cone
centered on the owner entity's negative y-axis. Emulates flashlights, spotlights, etc.

You should never need to use the LightComponent constructor directly. To add an LightComponent
to an Entity, use Entity#addComponent:

`const entity = new pc.Entity();entity.addComponent('light', {    type: 'omni',    color: new pc.Color(1, 0, 0),    intensity: 2});`Copy

Once the LightComponent is added to the entity, you can access it via the Entity#light
property:

`entity.light.intensity = 3; // Set the intensity of the lightconsole.log(entity.light.intensity); // Get the intensity of the light`Copy

Relevant Engine API examples:

- Area Lights

- Clustered Area Lights

- Clustered Lighting

- Clustered Onmi Shadows

- Clustered Spot Shadows

- Lights

#### Hierarchy (View Summary)
- ComponentLightComponent

##### Index

### Properties
entity
system

### Accessors
affectDynamic
affectLightmapped
affectSpecularity
bake
bakeArea
bakeDir
bakeNumSamples
cascadeBlend
cascadeDistribution
castShadows
color
cookie
cookieAngle
cookieAsset
cookieChannel
cookieFalloff
cookieIntensity
cookieOffset
cookieScale
enabled
falloffMode
innerConeAngle
intensity
isStatic
layers
luminance
mask
normalOffsetBias
numCascades
outerConeAngle
penumbraFalloff
penumbraSize
range
shadowBias
shadowBlockerSamples
shadowDistance
shadowIntensity
shadowResolution
shadowSamples
shadowType
shadowUpdateMode
shadowUpdateOverrides
shape
type
vsmBias
vsmBlurMode
vsmBlurSize

### Methods
fire
hasEvent
off
on
once

## Properties

### entity
entity: Entity
The Entity that this Component is attached to.

### system
system: ComponentSystem
The ComponentSystem used to create this Component.

## Accessors

### affectDynamic
- get affectDynamic(): booleanGets whether the light will affect non-lightmapped objects.

#### Returns boolean
- set affectDynamic(arg: boolean): voidSets whether the light will affect non-lightmapped objects.

#### Parameters
arg: boolean

#### Returns void

### affectLightmapped
- get affectLightmapped(): booleanGets whether the light will affect lightmapped objects.

#### Returns boolean
- set affectLightmapped(arg: boolean): voidSets whether the light will affect lightmapped objects.

#### Parameters
arg: boolean

#### Returns void

### affectSpecularity
- get affectSpecularity(): booleanGets whether material specularity will be affected by this light.

#### Returns boolean
- set affectSpecularity(arg: boolean): voidSets whether material specularity will be affected by this light. Ignored for lights other
than LIGHTTYPE_DIRECTIONAL. Defaults to true.

#### Parameters
arg: boolean

#### Returns void

### bake
- get bake(): booleanGets whether the light will be rendered into lightmaps.

#### Returns boolean
- set bake(arg: boolean): voidSets whether the light will be rendered into lightmaps.

#### Parameters
arg: boolean

#### Returns void

### bakeArea
- get bakeArea(): numberGets the penumbra angle in degrees.

#### Returns number
- set bakeArea(arg: number): voidSets the penumbra angle in degrees, allowing for a soft shadow boundary. Defaults to 0.
Requires `bake` to be set to true and the light type is LIGHTTYPE_DIRECTIONAL.

#### Parameters
arg: number

#### Returns void

### bakeDir
- get bakeDir(): booleanGets whether the light's direction will contribute to directional lightmaps.

#### Returns boolean
- set bakeDir(arg: boolean): voidSets whether the light's direction will contribute to directional lightmaps. The light must
be enabled and `bake` set to true. Be aware, that directional lightmap is an approximation
and can only hold single direction per pixel. Intersecting multiple lights with bakeDir=true
may lead to incorrect look of specular/bump-mapping in the area of intersection. The error
is not always visible though, and highly scene-dependent.

#### Parameters
arg: boolean

#### Returns void

### bakeNumSamples
- get bakeNumSamples(): numberGets the number of samples used to bake this light into the lightmap.

#### Returns number
- set bakeNumSamples(arg: number): voidSets the number of samples used to bake this light into the lightmap. Defaults to 1. Maximum
value is 255.

#### Parameters
arg: number

#### Returns void

### cascadeBlend
- get cascadeBlend(): numberGets the blend factor for cascaded shadow maps.

#### Returns number
- set cascadeBlend(value: number): voidSets the blend factor for cascaded shadow maps, defining the fraction of each cascade level
used for blending between adjacent cascades. The value should be between 0 and 1, with
a default of 0, which disables blending between cascades.

#### Parameters
value: number

#### Returns void

### cascadeDistribution
- get cascadeDistribution(): numberGets the distribution of subdivision of the camera frustum for individual shadow cascades.

#### Returns number
- set cascadeDistribution(arg: number): voidSets the distribution of subdivision of the camera frustum for individual shadow cascades.
Only used if LightComponent#numCascades is larger than 1. Can be a value in range of
0 and 1. Value of 0 represents a linear distribution, value of 1 represents a logarithmic
distribution. Defaults to 0.5. Larger value increases the resolution of the shadows in the
near distance.

#### Parameters
arg: number

#### Returns void

### castShadows
- get castShadows(): booleanGets whether the light will cast shadows.

#### Returns boolean
- set castShadows(arg: boolean): voidSets whether the light will cast shadows. Defaults to false.

#### Parameters
arg: boolean

#### Returns void

### color
- get color(): ColorGets the color of the light.

#### Returns Color
- set color(arg: Color): voidSets the color of the light. The alpha component of the color is ignored. Defaults to white
(`[1, 1, 1]`).

#### Parameters
arg: Color

#### Returns void

### cookie
- get cookie(): Texture | nullGets the texture to be used as the cookie for this light.

#### Returns Texture | null
- set cookie(arg: Texture | null): voidSets the texture to be used as the cookie for this light. Only spot and omni lights can have
cookies. Defaults to null.

#### Parameters
arg: Texture | null

#### Returns void

### cookieAngle
- get cookieAngle(): numberGets the angle for spotlight cookie rotation (in degrees).

#### Returns number
- set cookieAngle(arg: number): voidSets the angle for spotlight cookie rotation (in degrees).

#### Parameters
arg: number

#### Returns void

### cookieAsset
- get cookieAsset(): number | nullGets the texture asset to be used as the cookie for this light.

#### Returns number | null
- set cookieAsset(arg: number | null): voidSets the texture asset to be used as the cookie for this light. Only spot and omni lights can
have cookies. Defaults to null.

#### Parameters
arg: number | null

#### Returns void

### cookieChannel
- get cookieChannel(): stringGets the color channels of the cookie texture to use.

#### Returns string
- set cookieChannel(arg: string): voidSets the color channels of the cookie texture to use. Can be "r", "g", "b", "a", "rgb".

#### Parameters
arg: string

#### Returns void

### cookieFalloff
- get cookieFalloff(): booleanGets whether normal spotlight falloff is active when a cookie texture is set.

#### Returns boolean
- set cookieFalloff(arg: boolean): voidSets whether normal spotlight falloff is active when a cookie texture is set. When set to
false, a spotlight will work like a pure texture projector (only fading with distance).
Default is false.

#### Parameters
arg: boolean

#### Returns void

### cookieIntensity
- get cookieIntensity(): numberGets the cookie texture intensity.

#### Returns number
- set cookieIntensity(arg: number): voidSets the cookie texture intensity. Defaults to 1.

#### Parameters
arg: number

#### Returns void

### cookieOffset
- get cookieOffset(): Vec2 | nullGets the spotlight cookie position offset.

#### Returns Vec2 | null
- set cookieOffset(arg: Vec2 | null): voidSets the spotlight cookie position offset.

#### Parameters
arg: Vec2 | null

#### Returns void

### cookieScale
- get cookieScale(): Vec2 | nullGets the spotlight cookie scale.

#### Returns Vec2 | null
- set cookieScale(arg: Vec2 | null): voidSets the spotlight cookie scale.

#### Parameters
arg: Vec2 | null

#### Returns void

### enabled
- get enabled(): booleanGets the enabled state of the component.

#### Returns boolean
- set enabled(arg: boolean): voidSets the enabled state of the component.

#### Parameters
arg: boolean

#### Returns void

### falloffMode
- get falloffMode(): numberGets the fall off mode for the light.

#### Returns number
- set falloffMode(arg: number): voidSets the fall off mode for the light. This controls the rate at which a light attenuates
from its position. Can be:

LIGHTFALLOFF_LINEAR: Linear.

- LIGHTFALLOFF_INVERSESQUARED: Inverse squared.

Affects omni and spot lights only. Defaults to LIGHTFALLOFF_LINEAR.

#### Parameters
- arg: number

#### Returns void

### innerConeAngle
- get innerConeAngle(): numberGets the angle at which the spotlight cone starts to fade off.

#### Returns number
- set innerConeAngle(arg: number): voidSets the angle at which the spotlight cone starts to fade off. The angle is specified in
degrees. Affects spot lights only. Defaults to 40.

#### Parameters
arg: number

#### Returns void

### intensity
- get intensity(): numberGets the brightness of the light.

#### Returns number
- set intensity(arg: number): voidSets the brightness of the light. Defaults to 1.

#### Parameters
arg: number

#### Returns void

### isStatic
- get isStatic(): booleanGets whether the light ever moves.

#### Returns boolean
- set isStatic(arg: boolean): voidSets whether the light ever moves. This is an optimization hint.

#### Parameters
arg: boolean

#### Returns void

### layers
- get layers(): number[]Gets the array of layer IDs (Layer#id) to which this light should belong.

#### Returns number[]
- set layers(arg: number[]): voidSets the array of layer IDs (Layer#id) to which this light should belong. Don't
push/pop/splice or modify this array. If you want to change it, set a new one instead.

#### Parameters
arg: number[]

#### Returns void

### luminance
- get luminance(): numberGets the physically-based luminance.

#### Returns number
- set luminance(arg: number): voidSets the physically-based luminance. Only used if `scene.physicalUnits` is true. Defaults to 0.

#### Parameters
arg: number

#### Returns void

### mask
- get mask(): numberGets the mask to determine which MeshInstances are lit by this light.

#### Returns number
- set mask(arg: number): voidSets the mask to determine which MeshInstances are lit by this light. Defaults to 1.

#### Parameters
arg: number

#### Returns void

### normalOffsetBias
- get normalOffsetBias(): numberGets the normal offset depth bias.

#### Returns number
- set normalOffsetBias(arg: number): voidSets the normal offset depth bias. Valid range is 0 to 1. Defaults to 0.

#### Parameters
arg: number

#### Returns void

### numCascades
- get numCascades(): numberGets the number of shadow cascades.

#### Returns number
- set numCascades(arg: number): voidSets the number of shadow cascades. Can be 1, 2, 3 or 4. Defaults to 1, representing no
cascades.

#### Parameters
arg: number

#### Returns void

### outerConeAngle
- get outerConeAngle(): numberGets the angle at which the spotlight cone has faded to nothing.

#### Returns number
- set outerConeAngle(arg: number): voidSets the angle at which the spotlight cone has faded to nothing. The angle is specified in
degrees. Affects spot lights only. Defaults to 45.

#### Parameters
arg: number

#### Returns void

### penumbraFalloff
- get penumbraFalloff(): numberGets the falloff rate for shadow penumbra for contact hardening shadows.

#### Returns number
- set penumbraFalloff(value: number): voidSets the falloff rate for shadow penumbra for contact hardening shadows. This is a value larger
than or equal to 1. This parameter determines how quickly the shadow softens with distance.
Higher values result in a faster softening of the shadow, while lower values produce a more
gradual transition. Defaults to 1.

#### Parameters
value: number

#### Returns void

### penumbraSize
- get penumbraSize(): numberGets the size of penumbra for contact hardening shadows.

#### Returns number
- set penumbraSize(value: number): voidSets the size of penumbra for contact hardening shadows. For area lights, acts as a
multiplier with the dimensions of the area light. For punctual and directional lights it's
the area size of the light. Defaults to 1.

#### Parameters
value: number

#### Returns void

### range
- get range(): numberGets the range of the light.

#### Returns number
- set range(arg: number): voidSets the range of the light. Affects omni and spot lights only. Defaults to 10.

#### Parameters
arg: number

#### Returns void

### shadowBias
- get shadowBias(): numberGet the depth bias for tuning the appearance of the shadow mapping generated by this light.

#### Returns number
- set shadowBias(arg: number): voidSet the depth bias for tuning the appearance of the shadow mapping generated by this light. Valid
range is 0 to 1. Defaults to 0.05.

#### Parameters
arg: number

#### Returns void

### shadowBlockerSamples
- get shadowBlockerSamples(): numberGets the number of blocker samples used for contact hardening shadows.

#### Returns number
- set shadowBlockerSamples(value: number): voidSets the number of blocker samples used for soft shadows when the shadow type is
SHADOW_PCSS_32F. These samples are used to estimate the distance between the shadow
caster and the shadow receiver, which is then used for the estimation of contact hardening in
the shadow. This value must be a positive whole number starting at 0. Higher values improve
shadow quality by considering more occlusion points, but can decrease performance. When set
to 0, contact hardening is disabled and the shadow has constant softness. Defaults to 16. Note
that this values can be lower than shadowSamples to optimize performance, often without large
impact on quality.

#### Parameters
value: number

#### Returns void

### shadowDistance
- get shadowDistance(): numberGets the distance from the viewpoint beyond which shadows are no longer rendered.

#### Returns number
- set shadowDistance(arg: number): voidSets the distance from the viewpoint beyond which shadows are no longer rendered. Affects
directional lights only. Defaults to 40.

#### Parameters
arg: number

#### Returns void

### shadowIntensity
- get shadowIntensity(): numberGets the intensity of the shadow darkening.

#### Returns number
- set shadowIntensity(arg: number): voidSets the intensity of the shadow darkening. 0 having no effect and 1 meaning shadows are
entirely black. Defaults to 1.

#### Parameters
arg: number

#### Returns void

### shadowResolution
- get shadowResolution(): numberGets the size of the texture used for the shadow map.

#### Returns number
- set shadowResolution(arg: number): voidSets the size of the texture used for the shadow map. Valid sizes are 64, 128, 256, 512,
1024, 2048. Defaults to 1024.

#### Parameters
arg: number

#### Returns void

### shadowSamples
- get shadowSamples(): numberGets the number of shadow samples used for soft shadows.

#### Returns number
- set shadowSamples(value: number): voidSets the number of shadow samples used for soft shadows when the shadow type is
SHADOW_PCSS_32F. This value must be a positive whole number starting at 1. Higher
values result in smoother shadows but can significantly decrease performance. Defaults to 16.

#### Parameters
value: number

#### Returns void

### shadowType
- get shadowType(): numberGets the type of shadows being rendered by this light.

#### Returns number
- set shadowType(arg: number): voidSets the type of shadows being rendered by this light. Can be:

SHADOW_PCF1_32F

- SHADOW_PCF3_32F

- SHADOW_PCF5_32F

- SHADOW_PCF1_16F

- SHADOW_PCF3_16F

- SHADOW_PCF5_16F

- SHADOW_VSM_16F

- SHADOW_VSM_32F

- SHADOW_PCSS_32F

#### Parameters
- arg: number

#### Returns void

### shadowUpdateMode
- get shadowUpdateMode(): numberGets the shadow update model.

#### Returns number
- set shadowUpdateMode(arg: number): voidSets the shadow update model. This tells the renderer how often shadows must be updated for
this light. Can be:

SHADOWUPDATE_NONE: Don't render shadows.

- SHADOWUPDATE_THISFRAME: Render shadows only once (then automatically switches
to SHADOWUPDATE_NONE.

- SHADOWUPDATE_REALTIME: Render shadows every frame (default).

#### Parameters
- arg: number

#### Returns void

### shadowUpdateOverrides
- get shadowUpdateOverrides(): number[] | nullGets an array of SHADOWUPDATE_ settings per shadow cascade.

#### Returns number[] | null
- set shadowUpdateOverrides(values: number[] | null): voidSets an array of SHADOWUPDATE_ settings per shadow cascade. Set to undefined if not used.

#### Parameters
values: number[] | null

#### Returns void

### shape
- get shape(): numberGets the light source shape.

#### Returns number
- set shape(arg: number): voidSets the light source shape. Can be:

LIGHTSHAPE_PUNCTUAL: Infinitesimally small point.

- LIGHTSHAPE_RECT: Rectangle shape.

- LIGHTSHAPE_DISK: Disk shape.

- LIGHTSHAPE_SPHERE: Sphere shape.

Defaults to pc.LIGHTSHAPE_PUNCTUAL.

#### Parameters
- arg: number

#### Returns void

### type
- get type(): stringGets the type of the light.

#### Returns string
- set type(arg: string): voidSets the type of the light. Can be:

"directional": A light that is infinitely far away and lights the entire scene from one
direction.

- "omni": An omni-directional light that illuminates in all directions from the light source.

- "spot": An omni-directional light but is bounded by a cone.

Defaults to "directional".

#### Parameters
- arg: string

#### Returns void

### vsmBias
- get vsmBias(): numberGets the VSM bias value.

#### Returns number
- set vsmBias(arg: number): voidSets the VSM bias value.

#### Parameters
arg: number

#### Returns void

### vsmBlurMode
- get vsmBlurMode(): numberGets the blurring mode for variance shadow maps.

#### Returns number
- set vsmBlurMode(arg: number): voidSets the blurring mode for variance shadow maps. Can be:

BLUR_BOX: Box filter.

- BLUR_GAUSSIAN: Gaussian filter. May look smoother than box, but requires more samples.

#### Parameters
- arg: number

#### Returns void

### vsmBlurSize
- get vsmBlurSize(): numberGets the number of samples used for blurring a variance shadow map.

#### Returns number
- set vsmBlurSize(arg: number): voidSets the number of samples used for blurring a variance shadow map. Only uneven numbers
work, even are incremented. Minimum value is 1, maximum is 25. Defaults to 11.

#### Parameters
arg: number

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

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
PropertiesentitysystemAccessorsaffectDynamicaffectLightmappedaffectSpecularitybakebakeAreabakeDirbakeNumSamplescascadeBlendcascadeDistributioncastShadowscolorcookiecookieAnglecookieAssetcookieChannelcookieFalloffcookieIntensitycookieOffsetcookieScaleenabledfalloffModeinnerConeAngleintensityisStaticlayersluminancemasknormalOffsetBiasnumCascadesouterConeAnglepenumbraFalloffpenumbraSizerangeshadowBiasshadowBlockerSamplesshadowDistanceshadowIntensityshadowResolutionshadowSamplesshadowTypeshadowUpdateModeshadowUpdateOverridesshapetypevsmBiasvsmBlurModevsmBlurSizeMethodsfirehasEventoffononce