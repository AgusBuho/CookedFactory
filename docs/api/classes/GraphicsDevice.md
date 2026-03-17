# GraphicsDevice

Source: https://api.playcanvas.com/engine/classes/GraphicsDevice.html

- GraphicsDevice

# Class GraphicsDevice

The graphics device manages the underlying graphics context. It is responsible for submitting
render state changes and graphics primitives to the hardware. A graphics device is tied to a
specific canvas HTML element. It is valid to have more than one canvas element per page and
create a new graphics device against each.

#### Hierarchy (View Summary)
- EventHandlerGraphicsDeviceWebglGraphicsDevice

##### Index

### Properties
backBufferAntialias
canvas
gpuProfiler
insideRenderPass
isHdr
isNull
isWebGL2
isWebGPU
maxAnisotropy
maxColorAttachments
maxCubeMapSize
maxIndirectDispatchCount
maxIndirectDrawCount
maxSamples
maxTextureSize
maxVolumeSize
precision
samples
scope
supportsClipDistances
supportsCompute
supportsMultiDraw
supportsPrimitiveIndex
supportsShaderF16
supportsStorageTextureRead
supportsSubgroupId
supportsSubgroupUniformity
supportsTextureFormatTier1
supportsTextureFormatTier2
textureFloatFilterable
textureFloatRenderable
textureHalfFloatRenderable
textureRG11B10Renderable

### Accessors
deviceType
fullscreen
height
indirectDispatchBuffer
indirectDrawBuffer
maxPixelRatio
width

### Methods
computeDispatch
destroy
fire
getIndirectDispatchSlot
getIndirectDrawSlot
getRenderableHdrFormat
getRenderTarget
hasEvent
off
on
once
postInit
setBlendColor
setBlendState
setCullMode
setDepthState
setDrawStates
setFrontFace
setRenderTarget
setStencilState
validateAttributes

## Properties

### backBufferAntialias
backBufferAntialias: boolean = false
True if the back buffer should use anti-aliasing.

### Readonlycanvas
canvas: HTMLCanvasElement
The canvas DOM element that provides the underlying WebGL context used by the graphics device.

### gpuProfiler
gpuProfiler: GpuProfiler
The GPU profiler.

### insideRenderPass
insideRenderPass: boolean = false
### isHdr
isHdr: boolean = false
True if the back-buffer is using HDR format, which means that the browser will display the
rendered images in high dynamic range mode. This is true if the options.displayFormat is set
to DISPLAYFORMAT_HDR when creating the graphics device using
createGraphicsDevice, and HDR is supported by the device.

### ReadonlyisNull
isNull: boolean = false
True if the deviceType is Null

### ReadonlyisWebGL2
isWebGL2: boolean = false
True if the deviceType is WebGL2

### ReadonlyisWebGPU
isWebGPU: boolean = false
True if the deviceType is WebGPU

### ReadonlymaxAnisotropy
maxAnisotropy: number
The maximum supported texture anisotropy setting.

### ReadonlymaxColorAttachments
maxColorAttachments: number = 1
The maximum supported number of color buffers attached to a render target.

### ReadonlymaxCubeMapSize
maxCubeMapSize: number
The maximum supported dimension of a cube map.

### maxIndirectDispatchCount
maxIndirectDispatchCount: number = 256
The maximum number of indirect compute dispatches that can be used within a single frame.
Used on WebGPU only. Defaults to 256.

### maxIndirectDrawCount
maxIndirectDrawCount: number = 1024
The maximum number of indirect draw calls that can be used within a single frame. Used on
WebGPU only. This needs to be adjusted based on the maximum number of draw calls that can
be used within a single frame. Defaults to 1024.

### ReadonlymaxSamples
maxSamples: number = 1
The maximum supported number of hardware anti-aliasing samples.

### ReadonlymaxTextureSize
maxTextureSize: number
The maximum supported dimension of a texture.

### ReadonlymaxVolumeSize
maxVolumeSize: number
The maximum supported dimension of a 3D texture (any axis).

### Readonlyprecision
precision: string
The highest shader precision supported by this graphics device. Can be 'hiphp', 'mediump' or
'lowp'.

### Readonlysamples
samples: number
The number of hardware anti-aliasing samples used by the frame buffer.

### Readonlyscope
scope: ScopeSpace
The scope namespace for shader attributes and variables.

### supportsClipDistances
supportsClipDistances: boolean = false
True if the device supports clip distances (WebGPU only). Clip distances allow you to restrict
primitives' clip volume with user-defined half-spaces in the output of vertex stage.

### ReadonlysupportsCompute
supportsCompute: boolean = false
True if the device supports compute shaders.

### supportsMultiDraw
supportsMultiDraw: boolean = true
True if the device supports multi-draw. This is always supported on WebGPU, and support on
WebGL2 is optional, but pretty common.

### ReadonlysupportsPrimitiveIndex
supportsPrimitiveIndex: boolean = false
True if the device supports primitive index in fragment shaders (WebGPU only). When
supported, fragment shaders can access the `pcPrimitiveIndex` built-in variable which
uniquely identifies the current primitive being processed.

### ReadonlysupportsShaderF16
supportsShaderF16: boolean = false
True if the device supports 16-bit floating-point types in shaders (WebGPU only). When
supported, shaders can use native WGSL types: `f16`, `vec2h`, `vec3h`, `vec4h`, `mat2x2h`,
`mat3x3h`, `mat4x4h`. For convenience, PlayCanvas also provides type aliases (`half`,
`half2`, `half3`, `half4`, `half2x2`, `half3x3`, `half4x4`) that resolve to f16 types when
supported, or fall back to f32 types when not supported.

### ReadonlysupportsStorageTextureRead
supportsStorageTextureRead: boolean = false
True if the device can read from StorageTexture in the compute shader. By default, the
storage texture can be only used with the write operation.
When a shader uses this feature, it's recommended to use a `requires` directive to signal the
potential for non-portability at the top of the WGSL shader code:

`requires readonly_and_readwrite_storage_textures;`Copy

### ReadonlysupportsSubgroupId
supportsSubgroupId: boolean = falseTrue if the device supports the WGSL subgroup_id extension, which provides access to
`subgroup_id` and `num_subgroups` built-in values in workgroups.
When a shader uses this feature, use a `requires` directive at the top of the WGSL shader:

`requires subgroup_id;`Copy

### ReadonlysupportsSubgroupUniformity
supportsSubgroupUniformity: boolean = falseTrue if the device supports the WGSL subgroup_uniformity extension, which allows
subgroup functionality to be considered uniform in more cases during shader compilation.
When a shader uses this feature, use an `enable` directive at the top of the WGSL shader:

`enable subgroups;`Copy

### ReadonlysupportsTextureFormatTier1
supportsTextureFormatTier1: boolean = falseTrue if the device supports WebGPU texture format tier 1 capabilities. When enabled, a wider
set of normalized texture formats can be used as render targets and storage textures.

### ReadonlysupportsTextureFormatTier2
supportsTextureFormatTier2: boolean = false
True if the device supports WebGPU texture format tier 2 capabilities. This extends tier 1
and enables read-write storage access for selected texture formats.

### ReadonlytextureFloatFilterable
textureFloatFilterable: boolean = false
True if filtering can be applied when sampling float textures.

### ReadonlytextureFloatRenderable
textureFloatRenderable: boolean
True if 32-bit floating-point textures can be used as a frame buffer.

### ReadonlytextureHalfFloatRenderable
textureHalfFloatRenderable: boolean
True if 16-bit floating-point textures can be used as a frame buffer.

### ReadonlytextureRG11B10Renderable
textureRG11B10Renderable: boolean = false
True if small-float textures with format PIXELFORMAT_111110F can be used as a frame
buffer. This is always true on WebGL2, but optional on WebGPU device.

## Accessors

### deviceType
- get deviceType(): "webgl2" | "webgpu"Gets the type of the device. Can be:

DEVICETYPE_WEBGL2

- DEVICETYPE_WEBGPU

#### Returns "webgl2" | "webgpu"

### fullscreen
- get fullscreen(): booleanGets whether the device is currently in fullscreen mode.

#### Returns boolean
- set fullscreen(fullscreen: boolean): voidSets whether the device is currently in fullscreen mode.

#### Parameters
fullscreen: boolean

#### Returns void

### height
- get height(): numberHeight of the back buffer in pixels.

#### Returns number

### indirectDispatchBuffer
- get indirectDispatchBuffer(): StorageBuffer | nullReturns the buffer used to store arguments for indirect compute dispatch calls. The size of
the buffer is controlled by the maxIndirectDispatchCount property. This buffer can
be passed to a Compute shader along with a slot obtained by calling
getIndirectDispatchSlot, in order to prepare indirect dispatch parameters.
Only available on WebGPU, returns null on other platforms.

#### Returns StorageBuffer | null

### indirectDrawBuffer
- get indirectDrawBuffer(): StorageBuffer | nullReturns the buffer used to store arguments for indirect draw calls. The size of the buffer is
controlled by the maxIndirectDrawCount property. This buffer can be passed to a
Compute shader along with a slot obtained by calling getIndirectDrawSlot, in
order to prepare indirect draw parameters. Also see MeshInstance#setIndirect.
Only available on WebGPU, returns null on other platforms.

#### Returns StorageBuffer | null

### maxPixelRatio
- get maxPixelRatio(): numberGets the maximum pixel ratio.

#### Returns number
- set maxPixelRatio(ratio: number): voidSets the maximum pixel ratio.

#### Parameters
ratio: number

#### Returns void

### width
- get width(): numberWidth of the back buffer in pixels.

#### Returns number

## Methods

### computeDispatch
- computeDispatch(computes: Compute[], name?: string): voidDispatch multiple compute shaders inside a single compute shader pass.

#### Parameters
computes: Compute[]An array of compute shaders to dispatch.
- `Optional`name: string = 'Unnamed'The name of the dispatch, used for debugging and reporting only.

#### Returns void

### destroy
- destroy(): voidDestroy the graphics device.

#### Returns void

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

### getIndirectDispatchSlot
- getIndirectDispatchSlot(count?: number): numberRetrieves the first available slot in the indirectDispatchBuffer used for indirect
compute dispatch, which can be utilized by a Compute shader to generate indirect
dispatch parameters for another compute shader.
When reserving multiple consecutive slots, specify the optional `count` parameter.

#### Parameters
`Optional`count: number = 1Number of consecutive slots to reserve. Defaults to 1.

#### Returns number

- The first reserved slot index used for indirect dispatch.

### getIndirectDrawSlot
- getIndirectDrawSlot(count?: number): numberRetrieves the first available slot in the indirectDrawBuffer used for indirect
rendering, which can be utilized by a Compute shader to generate indirect draw
parameters and by MeshInstance#setIndirect to configure indirect draw calls.
When reserving multiple consecutive slots, specify the optional `count` parameter.

#### Parameters
`Optional`count: number = 1Number of consecutive slots to reserve. Defaults to 1.

#### Returns number

- The first reserved slot index used for indirect rendering.

### getRenderableHdrFormat
- getRenderableHdrFormat(    formats?: number[],    filterable?: boolean,    samples?: number,): number | undefinedGet a renderable HDR pixel format supported by the graphics device.
Note:

When the `filterable` parameter is set to false, this function returns one of the supported
formats on the majority of devices apart from some very old iOS and Android devices (99%).

- When the `filterable` parameter is set to true, the function returns a format on a
considerably lower number of devices (70%).

#### Parameters
- `Optional`formats: number[] = ...An array of pixel formats to check for support. Can contain:

PIXELFORMAT_111110F

- PIXELFORMAT_RGBA16F

- PIXELFORMAT_RGBA32F

- `Optional`filterable: boolean = trueIf true, the format also needs to be filterable. Defaults to
true.
- `Optional`samples: number = 1The number of samples to check for. Some formats are not
compatible with multi-sampling, for example PIXELFORMAT_RGBA32F on WebGPU platform.
Defaults to 1.

#### Returns number | undefined
The first supported renderable HDR format or undefined if none is
supported.

### getRenderTarget
- getRenderTarget(): RenderTargetQueries the currently set render target on the device.

#### Returns RenderTarget
The current render target.

#### Example
`// Get the current render targetconst renderTarget = device.getRenderTarget();`Copy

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

### postInit
- postInit(): voidFunction that executes after the device has been created.

#### Returns void

### setBlendColor
- setBlendColor(r: number, g: number, b: number, a: number): voidSets the constant blend color and alpha values used with BLENDMODE_CONSTANT and
BLENDMODE_ONE_MINUS_CONSTANT factors specified in BlendState. Defaults to
[0, 0, 0, 0].

#### Parameters
r: numberThe value for red.
- g: numberThe value for green.
- b: numberThe value for blue.
- a: numberThe value for alpha.

#### Returns void

### setBlendState
- setBlendState(blendState: BlendState): voidSets the specified blend state.

#### Parameters
blendState: BlendStateNew blend state.

#### Returns void

### setCullMode
- setCullMode(cullMode: number): voidControls how triangles are culled based on their face direction. The default cull mode is
CULLFACE_BACK.

#### Parameters
cullMode: numberThe cull mode to set. Can be:

CULLFACE_NONE

- CULLFACE_BACK

- CULLFACE_FRONT

#### Returns void

### setDepthState
- setDepthState(depthState: DepthState): voidSets the specified depth state.

#### Parameters
depthState: DepthStateNew depth state.

#### Returns void

### setDrawStates
- setDrawStates(    blendState?: BlendState,    depthState?: DepthState,    cullMode?: number,    frontFace?: number,    stencilFront?: StencilParameters,    stencilBack?: StencilParameters,): voidSets all draw-related render states in a single call. All parameters have sensible defaults
for utility rendering (full-screen quads, particles, etc.), so calling `setDrawStates()` with
no arguments resets to a safe baseline.

#### Parameters
`Optional`blendState: BlendState = BlendState.NOBLENDBlend state. Defaults to BlendState.NOBLEND.
- `Optional`depthState: DepthState = DepthState.NODEPTHDepth state. Defaults to DepthState.NODEPTH.
- `Optional`cullMode: number = CULLFACE_NONECull mode. Defaults to CULLFACE_NONE.
- `Optional`frontFace: number = FRONTFACE_CCWFront face winding. Defaults to FRONTFACE_CCW.
- `Optional`stencilFront: StencilParametersFront stencil parameters.
- `Optional`stencilBack: StencilParametersBack stencil parameters.

#### Returns void

### setFrontFace
- setFrontFace(frontFace: number): voidControls whether polygons are front- or back-facing by setting a winding
orientation. The default frontFace is FRONTFACE_CCW.

#### Parameters
frontFace: numberThe front face to set. Can be:

FRONTFACE_CW

- FRONTFACE_CCW

#### Returns void

### setRenderTarget
- setRenderTarget(renderTarget: RenderTarget | null): voidSets the specified render target on the device. If null is passed as a parameter, the back
buffer becomes the current target for all rendering operations.

#### Parameters
renderTarget: RenderTarget | nullThe render target to activate.

#### Returns void

#### Example
`// Set a render target to receive all rendering outputdevice.setRenderTarget(renderTarget);// Set the back buffer to receive all rendering outputdevice.setRenderTarget(null);`Copy

### setStencilState
- setStencilState(    stencilFront?: StencilParameters,    stencilBack?: StencilParameters,): voidSets the specified stencil state. If both stencilFront and stencilBack are null, stencil
operation is disabled.

#### Parameters
`Optional`stencilFront: StencilParametersThe front stencil parameters. Defaults to
StencilParameters.DEFAULT if not specified.
- `Optional`stencilBack: StencilParametersThe back stencil parameters. Defaults to
StencilParameters.DEFAULT if not specified.

#### Returns void

### ProtectedvalidateAttributes
- validateAttributes(    shader: Shader,    vb0Format: VertexFormat,    vb1Format: VertexFormat,): void`Protected`Validate that all attributes required by the shader are present in the currently assigned
vertex buffers.

#### Parameters
shader: ShaderThe shader to validate.
- vb0Format: VertexFormatThe format of the first vertex buffer.
- vb1Format: VertexFormatThe format of the second vertex buffer.

#### Returns void

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
PropertiesbackBufferAntialiascanvasgpuProfilerinsideRenderPassisHdrisNullisWebGL2isWebGPUmaxAnisotropymaxColorAttachmentsmaxCubeMapSizemaxIndirectDispatchCountmaxIndirectDrawCountmaxSamplesmaxTextureSizemaxVolumeSizeprecisionsamplesscopesupportsClipDistancessupportsComputesupportsMultiDrawsupportsPrimitiveIndexsupportsShaderF16supportsStorageTextureReadsupportsSubgroupIdsupportsSubgroupUniformitysupportsTextureFormatTier1supportsTextureFormatTier2textureFloatFilterabletextureFloatRenderabletextureHalfFloatRenderabletextureRG11B10RenderableAccessorsdeviceTypefullscreenheightindirectDispatchBufferindirectDrawBuffermaxPixelRatiowidthMethodscomputeDispatchdestroyfiregetIndirectDispatchSlotgetIndirectDrawSlotgetRenderableHdrFormatgetRenderTargethasEventoffononcepostInitsetBlendColorsetBlendStatesetCullModesetDepthStatesetDrawStatessetFrontFacesetRenderTargetsetStencilStatevalidateAttributes