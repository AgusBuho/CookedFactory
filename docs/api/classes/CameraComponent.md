# CameraComponent

Source: https://api.playcanvas.com/engine/classes/CameraComponent.html

- CameraComponent

# Class CameraComponent

The CameraComponent enables an Entity to render the scene. A scene requires at least
one enabled camera component to be rendered. The camera's view direction is along the negative
z-axis of the owner entity.

Note that multiple camera components can be enabled simultaneously (for split-screen or
offscreen rendering, for example).

You should never need to use the CameraComponent constructor directly. To add a CameraComponent
to an Entity, use Entity#addComponent:

`const entity = new pc.Entity();entity.addComponent('camera', {    nearClip: 1,    farClip: 100,    fov: 55});`Copy

Once the CameraComponent is added to the entity, you can access it via the Entity#camera
property:

`entity.camera.nearClip = 2; // Set the near clip of the cameraconsole.log(entity.camera.nearClip); // Get the near clip of the camera`Copy

#### Hierarchy (View Summary)
- ComponentCameraComponent

##### Index

### Properties
entity
system

### Accessors
aperture
aspectRatio
aspectRatioMode
calculateProjection
calculateTransform
clearColor
clearColorBuffer
clearDepth
clearDepthBuffer
clearStencilBuffer
cullFaces
disablePostEffectsLayer
enabled
farClip
flipFaces
fog
fov
frustum
frustumCulling
gammaCorrection
horizontalFov
jitter
layers
nearClip
orthoHeight
postEffects
priority
projection
projectionMatrix
rect
renderTarget
scissorRect
sensitivity
shutter
toneMapping
viewMatrix

### Methods
calculateAspectRatio
endXr
fire
getShaderPass
hasEvent
off
on
once
requestSceneColorMap
requestSceneDepthMap
screenToWorld
setShaderPass
startXr
worldToScreen

## Properties

### entity
entity: EntityThe Entity that this Component is attached to.

### system
system: ComponentSystem
The ComponentSystem used to create this Component.

## Accessors

### aperture
- get aperture(): numberGets the camera aperture in f-stops.

#### Returns number
- set aperture(value: number): voidSets the camera aperture in f-stops. Default is 16. Higher value means less exposure. Used
if Scene#physicalUnits is true.

#### Parameters
value: number

#### Returns void

### aspectRatio
- get aspectRatio(): numberGets the aspect ratio (width divided by height) of the camera.

#### Returns number
- set aspectRatio(value: number): voidSets the aspect ratio (width divided by height) of the camera. If aspectRatioMode is
ASPECT_AUTO, then this value will be automatically calculated every frame, and you
can only read it. If it's ASPECT_MANUAL, you can set the value.

#### Parameters
value: number

#### Returns void

### aspectRatioMode
- get aspectRatioMode(): numberGets the aspect ratio mode of the camera.

#### Returns number
- set aspectRatioMode(value: number): voidSets the aspect ratio mode of the camera. Can be:

ASPECT_AUTO: aspect ratio will be calculated from the current render
target's width divided by height.

- ASPECT_MANUAL: use the aspectRatio value.

Defaults to ASPECT_AUTO.

#### Parameters
- value: number

#### Returns void

### calculateProjection
- get calculateProjection(): CalculateMatrixCallbackGets the custom function to calculate the camera projection matrix manually.

#### Returns CalculateMatrixCallback
- set calculateProjection(value: CalculateMatrixCallback): voidSets the custom function to calculate the camera projection matrix manually. Can be used for
complex effects like doing oblique projection. Function is called using component's scope.
Arguments:

Mat4 transformMatrix: output of the function

- view: Type of view. Can be VIEW_CENTER, VIEW_LEFT or VIEW_RIGHT.

Left and right are only used in stereo rendering.

#### Parameters
- value: CalculateMatrixCallback

#### Returns void

### calculateTransform
- get calculateTransform(): CalculateMatrixCallbackGets the custom function to calculate the camera transformation matrix manually.

#### Returns CalculateMatrixCallback
- set calculateTransform(value: CalculateMatrixCallback): voidSets the custom function to calculate the camera transformation matrix manually. Can be used
for complex effects like reflections. Function is called using component's scope. Arguments:

Mat4 transformMatrix: output of the function.

- view: Type of view. Can be VIEW_CENTER, VIEW_LEFT or VIEW_RIGHT.

Left and right are only used in stereo rendering.

#### Parameters
- value: CalculateMatrixCallback

#### Returns void

### clearColor
- get clearColor(): ColorGets the camera component's clear color.

#### Returns Color
- set clearColor(value: Color): voidSets the camera component's clear color. Defaults to `[0.75, 0.75, 0.75, 1]`.

#### Parameters
value: Color

#### Returns void

### clearColorBuffer
- get clearColorBuffer(): booleanGets whether the camera will automatically clear the color buffer before rendering.

#### Returns boolean
- set clearColorBuffer(value: boolean): voidSets whether the camera will automatically clear the color buffer before rendering. Defaults to true.

#### Parameters
value: boolean

#### Returns void

### clearDepth
- get clearDepth(): numberGets the depth value to clear the depth buffer to.

#### Returns number
- set clearDepth(value: number): voidSets the depth value to clear the depth buffer to. Defaults to 1.

#### Parameters
value: number

#### Returns void

### clearDepthBuffer
- get clearDepthBuffer(): booleanGets whether the camera will automatically clear the depth buffer before rendering.

#### Returns boolean
- set clearDepthBuffer(value: boolean): voidSets whether the camera will automatically clear the depth buffer before rendering. Defaults to true.

#### Parameters
value: boolean

#### Returns void

### clearStencilBuffer
- get clearStencilBuffer(): booleanGets whether the camera will automatically clear the stencil buffer before rendering.

#### Returns boolean
- set clearStencilBuffer(value: boolean): voidSets whether the camera will automatically clear the stencil buffer before rendering. Defaults to true.

#### Parameters
value: boolean

#### Returns void

### cullFaces
- get cullFaces(): booleanGets whether the camera will cull triangle faces.

#### Returns boolean
- set cullFaces(value: boolean): voidSets whether the camera will cull triangle faces. If true, the camera will take
Material#cull into account. Otherwise both front and back faces will be rendered.
Defaults to true.

#### Parameters
value: boolean

#### Returns void

### disablePostEffectsLayer
- get disablePostEffectsLayer(): numberGets the layer id of the layer on which the post-processing of the camera stops being applied
to.

#### Returns number
- set disablePostEffectsLayer(layer: number): voidSets the layer id of the layer on which the post-processing of the camera stops being applied
to. Defaults to LAYERID_UI, which causes post-processing to not be applied to UI
layer and any following layers for the camera. Set to `undefined` for post-processing to be
applied to all layers of the camera.

#### Parameters
layer: number

#### Returns void

### enabled
- get enabled(): booleanGets the enabled state of the component.

#### Returns boolean
- set enabled(arg: boolean): voidSets the enabled state of the component.

#### Parameters
arg: boolean

#### Returns void

### farClip
- get farClip(): numberGets the distance from the camera after which no rendering will take place.

#### Returns number
- set farClip(value: number): voidSets the distance from the camera after which no rendering will take place. Defaults to 1000.

#### Parameters
value: number

#### Returns void

### flipFaces
- get flipFaces(): booleanGets whether the camera will flip the face direction of triangles.

#### Returns boolean
- set flipFaces(value: boolean): voidSets whether the camera will flip the face direction of triangles. If set to true, the
camera will invert front and back faces. Can be useful for reflection rendering. Defaults to
false.

#### Parameters
value: boolean

#### Returns void

### fog
- get fog(): FogParams | nullGets a FogParams that defines fog parameters, or null if those are not set.

#### Returns FogParams | null
- set fog(value: FogParams | null): voidSets the fog parameters. If this is not null, the camera will use these fog parameters
instead of those specified on the Scene#fog.

#### Parameters
value: FogParams | null

#### Returns void

### fov
- get fov(): numberGets the field of view of the camera in degrees.

#### Returns number
- set fov(value: number): voidSets the field of view of the camera in degrees. Usually this is the Y-axis field of view
(see horizontalFov). Used for PROJECTION_PERSPECTIVE cameras only. Defaults to
45.

#### Parameters
value: number

#### Returns void

### frustum
- get frustum(): FrustumGets the camera's frustum shape.

#### Returns Frustum

### frustumCulling
- get frustumCulling(): booleanGets whether frustum culling is enabled.

#### Returns boolean
- set frustumCulling(value: boolean): voidSets whether frustum culling is enabled. This controls the culling of MeshInstances
against the camera frustum, i.e. if objects outside of the camera's frustum should be
omitted from rendering. If false, all mesh instances in the scene are rendered by the
camera, regardless of visibility. Defaults to false.

#### Parameters
value: boolean

#### Returns void

### gammaCorrection
- get gammaCorrection(): numberGets the gamma correction used when rendering the scene.

#### Returns number
- set gammaCorrection(value: number): voidSets the gamma correction to apply when rendering the scene. Can be:

GAMMA_SRGB: Output is gamma-encoded for standard sRGB displays. This is the
default and recommended setting for all normal rendering.

- GAMMA_NONE: Output remains in linear space. This is only intended for advanced
HDR pipelines where the output is rendered to an intermediate HDR texture that will be
tonemapped and gamma-corrected in a subsequent pass.

**Warning**: Setting `GAMMA_NONE` will cause the entire scene (including UI) to appear
too dark on standard displays, as linear values are written directly without gamma
encoding. For HDR rendering with post-processing, use CameraFrame which handles
this automatically.

Defaults to GAMMA_SRGB.

#### Parameters
- value: number

#### Returns void

### horizontalFov
- get horizontalFov(): booleanGets whether the camera's field of view (fov) is horizontal or vertical.

#### Returns boolean
- set horizontalFov(value: boolean): voidSets whether the camera's field of view (fov) is horizontal or vertical. Defaults to
false (meaning it is vertical by default).

#### Parameters
value: boolean

#### Returns void

### jitter
- get jitter(): numberGets the jitter intensity applied in the projection matrix.

#### Returns number
- set jitter(value: number): voidSets the jitter intensity applied in the projection matrix. Used for jittered sampling by TAA.
A value of 1 represents a jitter in the range of `[-1, 1]` of a pixel. Smaller values result
in a crisper yet more aliased outcome, whereas increased values produce a smoother but blurred
result. Defaults to 0, representing no jitter.

#### Parameters
value: number

#### Returns void

### layers
- get layers(): number[]Gets the array of layer IDs (Layer#id) to which this camera belongs.

#### Returns number[]
- set layers(newValue: number[]): voidSets the array of layer IDs (Layer#id) to which this camera should belong. Don't
push, pop, splice or modify this array. If you want to change it, set a new one instead.
Defaults to [LAYERID_WORLD, LAYERID_DEPTH, LAYERID_SKYBOX,
LAYERID_UI, LAYERID_IMMEDIATE].

#### Parameters
newValue: number[]

#### Returns void

### nearClip
- get nearClip(): numberGets the distance from the camera before which no rendering will take place.

#### Returns number
- set nearClip(value: number): voidSets the distance from the camera before which no rendering will take place. Defaults to 0.1.

#### Parameters
value: number

#### Returns void

### orthoHeight
- get orthoHeight(): numberGets the half-height of the orthographic view window (in the Y-axis).

#### Returns number
- set orthoHeight(value: number): voidSets the half-height of the orthographic view window (in the Y-axis). Used for
PROJECTION_ORTHOGRAPHIC cameras only. Defaults to 10.

#### Parameters
value: number

#### Returns void

### postEffects
- get postEffects(): PostEffectQueueGets the post effects queue for this camera. Use this to add or remove post effects from the
camera.

#### Returns PostEffectQueue

### priority
- get priority(): numberGets the priority to control the render order of this camera.

#### Returns number
- set priority(newValue: number): voidSets the priority to control the render order of this camera. Cameras with a smaller
priority value are rendered first. Defaults to 0.

#### Parameters
newValue: number

#### Returns void

### projection
- get projection(): numberGets the type of projection used to render the camera.

#### Returns number
- set projection(value: number): voidSets the type of projection used to render the camera. Can be:

PROJECTION_PERSPECTIVE: A perspective projection. The camera frustum
resembles a truncated pyramid.

- PROJECTION_ORTHOGRAPHIC: An orthographic projection. The camera
frustum is a cuboid.

Defaults to PROJECTION_PERSPECTIVE.

#### Parameters
- value: number

#### Returns void

### projectionMatrix
- get projectionMatrix(): Mat4Gets the camera's projection matrix.

#### Returns Mat4

### rect
- get rect(): Vec4Gets the rendering rectangle for the camera.

#### Returns Vec4
- set rect(value: Vec4): voidSets the rendering rectangle for the camera. This controls where on the screen the camera
will render in normalized screen coordinates. Defaults to `[0, 0, 1, 1]`.

#### Parameters
value: Vec4

#### Returns void

### renderTarget
- get renderTarget(): RenderTargetGets the render target to which rendering of the camera is performed.

#### Returns RenderTarget
- set renderTarget(value: RenderTarget): voidSets the render target to which rendering of the camera is performed. If not set, it will
render simply to the screen.

#### Parameters
value: RenderTarget

#### Returns void

### scissorRect
- get scissorRect(): Vec4Gets the scissor rectangle for the camera.

#### Returns Vec4
- set scissorRect(value: Vec4): voidSets the scissor rectangle for the camera. This clips all pixels which are not in the
rectangle. The order of the values is `[x, y, width, height]`. Defaults to `[0, 0, 1, 1]`.

#### Parameters
value: Vec4

#### Returns void

### sensitivity
- get sensitivity(): numberGets the camera sensitivity in ISO.

#### Returns number
- set sensitivity(value: number): voidSets the camera sensitivity in ISO. Defaults to 1000. Higher value means more exposure. Used
if Scene#physicalUnits is true.

#### Parameters
value: number

#### Returns void

### shutter
- get shutter(): numberGets the camera shutter speed in seconds.

#### Returns number
- set shutter(value: number): voidSets the camera shutter speed in seconds. Defaults to 1/1000s. Longer shutter means more
exposure. Used if Scene#physicalUnits is true.

#### Parameters
value: number

#### Returns void

### toneMapping
- get toneMapping(): numberGets the tonemapping transform applied to the rendered color buffer.

#### Returns number
- set toneMapping(value: number): voidSets the tonemapping transform to apply to the rendered color buffer. Can be:

TONEMAP_LINEAR

- TONEMAP_FILMIC

- TONEMAP_HEJL

- TONEMAP_ACES

- TONEMAP_ACES2

- TONEMAP_NEUTRAL

Defaults to TONEMAP_LINEAR.

#### Parameters
- value: number

#### Returns void

### viewMatrix
- get viewMatrix(): Mat4Gets the camera's view matrix.

#### Returns Mat4

## Methods

### calculateAspectRatio
- calculateAspectRatio(rt?: RenderTarget | null): numberCalculates aspect ratio value for a given render target.

#### Parameters
`Optional`rt: RenderTarget | nullOptional
render target. If unspecified, the backbuffer is used.

#### Returns number

The aspect ratio of the render target (or backbuffer).

### endXr
- endXr(callback?: XrErrorCallback): voidAttempt to end XR session of this camera.

#### Parameters
`Optional`callback: XrErrorCallbackOptional callback function called once session is
ended. The callback has one argument Error - it is null if successfully ended XR session.

#### Returns void

#### Example

`// On an entity with a camera componentthis.entity.camera.endXr((err) => {    // not anymore in XR});`Copy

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

### getShaderPass
- getShaderPass(): string | undefinedShader pass name.

#### Returns string | undefined
The name of the shader pass, or undefined if no shader pass is set.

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

### requestSceneColorMap
- requestSceneColorMap(enabled: boolean): voidRequest the scene to generate a texture containing the scene color map. Note that this call
is accumulative, and for each enable request, a disable request need to be called. Note that
this setting is ignored when the CameraComponent#renderPasses is used.

#### Parameters
enabled: booleanTrue to request the generation, false to disable it.

#### Returns void

### requestSceneDepthMap
- requestSceneDepthMap(enabled: boolean): voidRequest the scene to generate a texture containing the scene depth map. Note that this call
is accumulative, and for each enable request, a disable request need to be called. Note that
this setting is ignored when the CameraComponent#renderPasses is used.

#### Parameters
enabled: booleanTrue to request the generation, false to disable it.

#### Returns void

### screenToWorld
- screenToWorld(    screenx: number,    screeny: number,    cameraz: number,    worldCoord?: Vec3,): Vec3Convert a point from 2D screen space to 3D world space.

#### Parameters
screenx: numberX coordinate on PlayCanvas' canvas element. Should be in the range
0 to `canvas.offsetWidth` of the application's canvas element.
- screeny: numberY coordinate on PlayCanvas' canvas element. Should be in the range
0 to `canvas.offsetHeight` of the application's canvas element.
- cameraz: numberThe distance from the camera in world space to create the new
point.
- `Optional`worldCoord: Vec33D vector to receive world coordinate result.

#### Returns Vec3
The world space coordinate.

#### Example

`// Get the start and end points of a 3D ray fired from a screen click positionconst start = entity.camera.screenToWorld(clickX, clickY, entity.camera.nearClip);const end = entity.camera.screenToWorld(clickX, clickY, entity.camera.farClip);// Use the ray coordinates to perform a raycastapp.systems.rigidbody.raycastFirst(start, end, function (result) {    console.log("Entity " + result.entity.name + " was selected");});`Copy

### setShaderPass
- setShaderPass(name: string): numberSets the name of the shader pass the camera will use when rendering.
In addition to existing names (see the parameter description), a new name can be specified,
which creates a new shader pass with the given name. The name provided can only use
alphanumeric characters and underscores. When a shader is compiled for the new pass, a define
is added to the shader. For example, if the name is 'custom_rendering', the define
'CUSTOM_RENDERING_PASS' is added to the shader, allowing the shader code to conditionally
execute code only when that shader pass is active.
Another instance where this approach may prove useful is when a camera needs to render a more
cost-effective version of shaders, such as when creating a reflection texture. To accomplish
this, a callback on the material that triggers during shader compilation can be used. This
callback can modify the shader generation options specifically for this shader pass.
`const shaderPassId = camera.setShaderPass('custom_rendering');material.onUpdateShader = function (options) {    if (options.pass === shaderPassId) {        options.litOptions.normalMapEnabled = false;        options.litOptions.useSpecular = false;    }    return options;};`Copy

#### Parameters
name: stringThe name of the shader pass. Defaults to undefined, which is
equivalent to SHADERPASS_FORWARD. Can be:

SHADERPASS_FORWARD

- SHADERPASS_ALBEDO

- SHADERPASS_OPACITY

- SHADERPASS_WORLDNORMAL

- SHADERPASS_SPECULARITY

- SHADERPASS_GLOSS

- SHADERPASS_METALNESS

- SHADERPASS_AO

- SHADERPASS_EMISSION

- SHADERPASS_LIGHTING

- SHADERPASS_UV0

#### Returns number
The id of the shader pass.

### startXr
- startXr(    type: string,    spaceType: string,    options?: {        anchors?: boolean;        callback?: XrErrorCallback;        depthSensing?: { dataFormatPreference?: string; usagePreference?: string };        imageTracking?: boolean;        optionalFeatures?: string[];        planeDetection?: boolean;    },): voidAttempt to start XR session with this camera.

#### Parameters
type: stringThe type of session. Can be one of the following:

XRTYPE_INLINE: Inline - always available type of session. It has limited feature
availability and is rendered into HTML element.

- XRTYPE_VR: Immersive VR - session that provides exclusive access to the VR device
with the best available tracking features.

- XRTYPE_AR: Immersive AR - session that provides exclusive access to the VR/AR
device that is intended to be blended with the real-world environment.

- spaceType: stringReference space type. Can be one of the following:

XRSPACE_VIEWER: Viewer - always supported space with some basic tracking
capabilities.

- XRSPACE_LOCAL: Local - represents a tracking space with a native origin near the
viewer at the time of creation. It is meant for seated or basic local XR sessions.

- XRSPACE_LOCALFLOOR: Local Floor - represents a tracking space with a native origin
at the floor in a safe position for the user to stand. The y-axis equals 0 at floor level.
Floor level value might be estimated by the underlying platform. It is meant for seated or
basic local XR sessions.

- XRSPACE_BOUNDEDFLOOR: Bounded Floor - represents a tracking space with its native
origin at the floor, where the user is expected to move within a pre-established boundary.

- XRSPACE_UNBOUNDED: Unbounded - represents a tracking space where the user is
expected to move freely around their environment, potentially long distances from their
starting point.

- `Optional`options: {    anchors?: boolean;    callback?: XrErrorCallback;    depthSensing?: { dataFormatPreference?: string; usagePreference?: string };    imageTracking?: boolean;    optionalFeatures?: string[];    planeDetection?: boolean;}Object with options for XR session initialization.

##### Optionalanchors?: boolean
Optional boolean to attempt to enable XrAnchors.
- ##### Optionalcallback?: XrErrorCallback
Optional callback function called once the
session is started. The callback has one argument Error - it is null if the XR session
started successfully.
- ##### OptionaldepthSensing?: { dataFormatPreference?: string; usagePreference?: string }
Optional object with parameters to attempt to enable
depth sensing.

##### OptionaldataFormatPreference?: string
Optional data format
preference for depth sensing. Can be 'luminance-alpha' or 'float32' (XRDEPTHSENSINGFORMAT_*),
defaults to 'luminance-alpha'. Most preferred and supported will be chosen by the underlying
depth sensing system.
- ##### OptionalusagePreference?: string
Optional usage preference for depth
sensing, can be 'cpu-optimized' or 'gpu-optimized' (XRDEPTHSENSINGUSAGE_*), defaults to
'cpu-optimized'. Most preferred and supported will be chosen by the underlying depth sensing
system.

- ##### OptionalimageTracking?: boolean
Set to true to attempt to enable XrImageTracking.
- ##### OptionaloptionalFeatures?: string[]
Optional features for XRSession start. It is
used for getting access to additional WebXR spec extensions.
- ##### OptionalplaneDetection?: boolean
Set to true to attempt to enable XrPlaneDetection.

#### Returns void

#### Example

`// On an entity with a camera componentthis.entity.camera.startXr(pc.XRTYPE_VR, pc.XRSPACE_LOCAL, {    callback: (err) => {        if (err) {            // failed to start XR session        } else {            // in XR        }    }});`Copy

### worldToScreen
- worldToScreen(worldCoord: Vec3, screenCoord?: Vec3): Vec3Convert a point from 3D world space to 2D screen space.

#### Parameters
worldCoord: Vec3The world space coordinate.
- `Optional`screenCoord: Vec33D vector to receive screen coordinate result.

#### Returns Vec3
The screen space coordinate.

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
PropertiesentitysystemAccessorsapertureaspectRatioaspectRatioModecalculateProjectioncalculateTransformclearColorclearColorBufferclearDepthclearDepthBufferclearStencilBuffercullFacesdisablePostEffectsLayerenabledfarClipflipFacesfogfovfrustumfrustumCullinggammaCorrectionhorizontalFovjitterlayersnearCliporthoHeightpostEffectspriorityprojectionprojectionMatrixrectrenderTargetscissorRectsensitivityshuttertoneMappingviewMatrixMethodscalculateAspectRatioendXrfiregetShaderPasshasEventoffononcerequestSceneColorMaprequestSceneDepthMapscreenToWorldsetShaderPassstartXrworldToScreen