# Texture

Source: https://api.playcanvas.com/engine/classes/Texture.html

- Texture

# Class Texture

Represents a texture, which is typically an image composed of pixels (texels). Textures are
fundamental resources for rendering graphical objects. They are commonly used by
Materials and sampled in Shaders (usually fragment shaders) to define the visual
appearance of a 3D model's surface. Beyond storing color images, textures can hold various data
types like normal maps, environment maps (cubemaps), or custom data for shader computations. Key
properties control how the texture data is sampled, including filtering modes and coordinate
wrapping.

Note on **HDR texture format** support:

- **As textures**:

float (i.e. PIXELFORMAT_RGBA32F), half-float (i.e. PIXELFORMAT_RGBA16F) and
small-float (PIXELFORMAT_111110F) formats are always supported on both WebGL2 and WebGPU
with point sampling.

- half-float and small-float formats are always supported on WebGL2 and WebGPU with linear
sampling.

- float formats are supported on WebGL2 and WebGPU with linear sampling only if
GraphicsDevice#textureFloatFilterable is true.

- PIXELFORMAT_RGB9E5 is a compact HDR format with shared exponent, supported for
sampling on both WebGL2 and WebGPU, but cannot be used as a render target.

- **As renderable textures** that can be used as color buffers in a RenderTarget:

on WebGPU, rendering to float and half-float formats is always supported.

- on WebGPU, rendering to small-float format is supported only if
GraphicsDevice#textureRG11B10Renderable is true.

- on WebGL2, rendering to these 3 formats formats is supported only if
GraphicsDevice#textureFloatRenderable is true.

- on WebGL2, if GraphicsDevice#textureFloatRenderable is false, but
GraphicsDevice#textureHalfFloatRenderable is true, rendering to half-float formats only
is supported. This is the case of many mobile iOS devices.

- you can determine available renderable HDR format using
GraphicsDevice#getRenderableHdrFormat.

- PIXELFORMAT_RGB10A2 provides 10 bits per RGB channel with 2-bit alpha, offering
higher precision than PIXELFORMAT_RGBA8 at the same memory cost. It is renderable on
both WebGL2 and WebGPU. PIXELFORMAT_RGB10A2U is the unsigned integer variant.

##### Index

### Constructors
constructor

### Properties
_invalid
_lockedLevel
_lockedMode
_numLevels
_numLevelsRequested
_storage
id
name

### Accessors
addressU
addressV
addressW
anisotropy
array
arrayLength
compareFunc
compareOnRead
cubemap
depth
flipY
format
height
magFilter
minFilter
mipmaps
numLevels
pot
srgb
storage
volume
width

### Methods
destroy
getSource
getView
lock
read
setSource
unlock
upload

## Constructors

### constructor
- new Texture(    graphicsDevice: GraphicsDevice,    options?: {        addressU?: number;        addressV?: number;        addressW?: number;        anisotropy?: number;        arrayLength?: number;        compareFunc?: number;        compareOnRead?: boolean;        cubemap?: boolean;        depth?: number;        flipY?: boolean;        format?: number;        height?: number;        levels?:            | Uint8Array<ArrayBufferLike>[]            | Uint16Array<ArrayBufferLike>[]            | Uint32Array<ArrayBufferLike>[]            | Float32Array<ArrayBufferLike>[]            | HTMLCanvasElement[]            | HTMLImageElement[]            | HTMLVideoElement[]            | Uint8Array<ArrayBufferLike>[][];        magFilter?: number;        minFilter?: number;        mipmaps?: boolean;        name?: string;        numLevels?: number;        premultiplyAlpha?: boolean;        projection?: string;        storage?: boolean;        type?: string;        volume?: boolean;        width?: number;    },): TextureCreate a new Texture instance.

#### Parameters
graphicsDevice: GraphicsDeviceThe graphics device used to manage this texture.
- `Optional`options: {    addressU?: number;    addressV?: number;    addressW?: number;    anisotropy?: number;    arrayLength?: number;    compareFunc?: number;    compareOnRead?: boolean;    cubemap?: boolean;    depth?: number;    flipY?: boolean;    format?: number;    height?: number;    levels?:        | Uint8Array<ArrayBufferLike>[]        | Uint16Array<ArrayBufferLike>[]        | Uint32Array<ArrayBufferLike>[]        | Float32Array<ArrayBufferLike>[]        | HTMLCanvasElement[]        | HTMLImageElement[]        | HTMLVideoElement[]        | Uint8Array<ArrayBufferLike>[][];    magFilter?: number;    minFilter?: number;    mipmaps?: boolean;    name?: string;    numLevels?: number;    premultiplyAlpha?: boolean;    projection?: string;    storage?: boolean;    type?: string;    volume?: boolean;    width?: number;} = {}Object for passing optional arguments.

##### OptionaladdressU?: number
The repeat mode to use in the U direction. Defaults to
ADDRESS_REPEAT.
- ##### OptionaladdressV?: number
The repeat mode to use in the V direction. Defaults to
ADDRESS_REPEAT.
- ##### OptionaladdressW?: number
The repeat mode to use in the W direction. Defaults to
ADDRESS_REPEAT.
- ##### Optionalanisotropy?: number
The level of anisotropic filtering to use. Defaults
to 1.
- ##### OptionalarrayLength?: number
Specifies whether the texture is to be a 2D texture array.
When passed in as undefined or < 1, this is not an array texture. If >= 1, this is an array texture.
Defaults to undefined.
- ##### OptionalcompareFunc?: number
Comparison function when compareOnRead is enabled.
Can be:

FUNC_LESS

- FUNC_LESSEQUAL

- FUNC_GREATER

- FUNC_GREATEREQUAL

- FUNC_EQUAL

- FUNC_NOTEQUAL

Defaults to FUNC_LESS.

- ##### OptionalcompareOnRead?: boolean
When enabled, and if texture format is
PIXELFORMAT_DEPTH or PIXELFORMAT_DEPTHSTENCIL, hardware PCF is enabled for
this texture, and you can get filtered results of comparison using texture() in your shader.
Defaults to false.
- ##### Optionalcubemap?: boolean
Specifies whether the texture is to be a cubemap.
Defaults to false.
- ##### Optionaldepth?: number
The number of depth slices in a 3D texture.
- ##### OptionalflipY?: boolean
Specifies whether the texture should be flipped in the
Y-direction. Only affects textures with a source that is an image, canvas or video element.
Does not affect cubemaps, compressed textures or textures set from raw pixel data. Defaults
to false.
- ##### Optionalformat?: number
The pixel format of the texture. Can be:

PIXELFORMAT_R8

- PIXELFORMAT_RG8

- PIXELFORMAT_RGB565

- PIXELFORMAT_RGBA5551

- PIXELFORMAT_RGBA4

- PIXELFORMAT_RGB8

- PIXELFORMAT_RGBA8

- PIXELFORMAT_DXT1

- PIXELFORMAT_DXT3

- PIXELFORMAT_DXT5

- PIXELFORMAT_RGB16F

- PIXELFORMAT_RGBA16F

- PIXELFORMAT_RGB32F

- PIXELFORMAT_RGBA32F

- PIXELFORMAT_ETC1

- PIXELFORMAT_PVRTC_2BPP_RGB_1

- PIXELFORMAT_PVRTC_2BPP_RGBA_1

- PIXELFORMAT_PVRTC_4BPP_RGB_1

- PIXELFORMAT_PVRTC_4BPP_RGBA_1

- PIXELFORMAT_111110F

- PIXELFORMAT_ASTC_4x4

- PIXELFORMAT_ATC_RGB

- PIXELFORMAT_ATC_RGBA

Defaults to PIXELFORMAT_RGBA8.

- ##### Optionalheight?: number
The height of the texture in pixels. Defaults to 4.
- ##### Optionallevels?:     | Uint8Array<ArrayBufferLike>[]    | Uint16Array<ArrayBufferLike>[]    | Uint32Array<ArrayBufferLike>[]    | Float32Array<ArrayBufferLike>[]    | HTMLCanvasElement[]    | HTMLImageElement[]    | HTMLVideoElement[]    | Uint8Array<ArrayBufferLike>[][]
Array of Uint8Array or other supported browser interface; or a two-dimensional array
of Uint8Array if options.arrayLength is defined and greater than zero.
- ##### OptionalmagFilter?: number
The magnification filter type to use. Defaults to
FILTER_LINEAR.
- ##### OptionalminFilter?: number
The minification filter type to use. Defaults to
FILTER_LINEAR_MIPMAP_LINEAR.
- ##### Optionalmipmaps?: boolean
When enabled try to generate or use mipmaps for this
texture. Default is true.
- ##### Optionalname?: string
The name of the texture. Defaults to null.
- ##### OptionalnumLevels?: number
Specifies the number of mip levels to generate. If not
specified, the number is calculated based on the texture size. When this property is set,
the mipmaps property is ignored.
- ##### OptionalpremultiplyAlpha?: boolean
If true, the alpha channel of the texture (if
present) is multiplied into the color channels. Defaults to false.
- ##### Optionalprojection?: string
The projection type of the texture, used when the
texture represents an environment. Can be:

TEXTUREPROJECTION_NONE

- TEXTUREPROJECTION_CUBE

- TEXTUREPROJECTION_EQUIRECT

- TEXTUREPROJECTION_OCTAHEDRAL

Defaults to TEXTUREPROJECTION_CUBE if options.cubemap is true, otherwise
TEXTUREPROJECTION_NONE.

- ##### Optionalstorage?: boolean
Defines if texture can be used as a storage texture by
a compute shader. Defaults to false.
- ##### Optionaltype?: string
Specifies the texture type.  Can be:

TEXTURETYPE_DEFAULT

- TEXTURETYPE_RGBM

- TEXTURETYPE_RGBE

- TEXTURETYPE_RGBP

- TEXTURETYPE_SWIZZLEGGGR

Defaults to TEXTURETYPE_DEFAULT.

- ##### Optionalvolume?: boolean
Specifies whether the texture is to be a 3D volume.
Defaults to false.
- ##### Optionalwidth?: number
The width of the texture in pixels. Defaults to 4.

#### Returns Texture

#### Example

`// Create a 8x8x24-bit textureconst texture = new pc.Texture(graphicsDevice, {    width: 8,    height: 8,    format: pc.PIXELFORMAT_RGB8});// Fill the texture with a gradientconst pixels = texture.lock();const count = 0;for (let i = 0; i 8; i++) {    for (let j = 0; j 8; j++) {        pixels[count++] = i * 32;        pixels[count++] = j * 32;        pixels[count++] = 255;    }}texture.unlock();`Copy

## Properties

### Protected_invalid
_invalid: boolean = false
### Protected_lockedLevel
_lockedLevel: number = -1
### Protected_lockedMode
_lockedMode: number = TEXTURELOCK_NONE
### Protected_numLevels
_numLevels: number = 0
### Protected_numLevelsRequested
_numLevelsRequested: number | undefined
### Protected_storage
_storage: boolean = false
### Protectedid
id: number = ...
### name
name: stringThe name of the texture.

## Accessors

### addressU
- get addressU(): numberGets the addressing mode to be applied to the texture horizontally.

#### Returns number
- set addressU(v: number): voidSets the addressing mode to be applied to the texture horizontally. Can be:

ADDRESS_REPEAT

- ADDRESS_CLAMP_TO_EDGE

- ADDRESS_MIRRORED_REPEAT

#### Parameters
- v: number

#### Returns void

### addressV
- get addressV(): numberGets the addressing mode to be applied to the texture vertically.

#### Returns number
- set addressV(v: number): voidSets the addressing mode to be applied to the texture vertically. Can be:

ADDRESS_REPEAT

- ADDRESS_CLAMP_TO_EDGE

- ADDRESS_MIRRORED_REPEAT

#### Parameters
- v: number

#### Returns void

### addressW
- get addressW(): numberGets the addressing mode to be applied to the 3D texture depth.

#### Returns number
- set addressW(addressW: number): voidSets the addressing mode to be applied to the 3D texture depth. Can be:

ADDRESS_REPEAT

- ADDRESS_CLAMP_TO_EDGE

- ADDRESS_MIRRORED_REPEAT

#### Parameters
- addressW: number

#### Returns void

### anisotropy
- get anisotropy(): numberGets the integer value specifying the level of anisotropy to apply to the texture.

#### Returns number
- set anisotropy(v: number): voidSets the integer value specifying the level of anisotropy to apply to the texture. The value
ranges from 1 (no anisotropic filtering) to the maximum anisotropy supported by the graphics
device (see GraphicsDevice#maxAnisotropy).

#### Parameters
v: number

#### Returns void

### array
- get array(): booleanReturns true if this texture is a 2D texture array and false otherwise.

#### Returns boolean

### arrayLength
- get arrayLength(): numberReturns the number of textures inside this texture if this is a 2D array texture or 0 otherwise.

#### Returns number

### compareFunc
- get compareFunc(): numberGets the comparison function when compareOnRead is enabled.

#### Returns number
- set compareFunc(v: number): voidSets the comparison function when compareOnRead is enabled. Possible values:

FUNC_LESS

- FUNC_LESSEQUAL

- FUNC_GREATER

- FUNC_GREATEREQUAL

- FUNC_EQUAL

- FUNC_NOTEQUAL

#### Parameters
- v: number

#### Returns void

### compareOnRead
- get compareOnRead(): booleanGets whether you can get filtered results of comparison using texture() in your shader.

#### Returns boolean
- set compareOnRead(v: boolean): voidWhen enabled, and if texture format is PIXELFORMAT_DEPTH or
PIXELFORMAT_DEPTHSTENCIL, hardware PCF is enabled for this texture, and you can get
filtered results of comparison using texture() in your shader.

#### Parameters
v: boolean

#### Returns void

### cubemap
- get cubemap(): booleanReturns true if this texture is a cube map and false otherwise.

#### Returns boolean

### depth
- get depth(): numberThe number of depth slices in a 3D texture.

#### Returns number

### flipY
- get flipY(): booleanGets whether the texture should be flipped in the Y-direction.

#### Returns boolean
- set flipY(flipY: boolean): voidSets whether the texture should be flipped in the Y-direction. Only affects textures
with a source that is an image, canvas or video element. Does not affect cubemaps,
compressed textures or textures set from raw pixel data. Defaults to true.

#### Parameters
flipY: boolean

#### Returns void

### format
- get format(): numberThe pixel format of the texture. Can be:

PIXELFORMAT_R8

- PIXELFORMAT_RG8

- PIXELFORMAT_RGB565

- PIXELFORMAT_RGBA5551

- PIXELFORMAT_RGBA4

- PIXELFORMAT_RGB8

- PIXELFORMAT_RGBA8

- PIXELFORMAT_DXT1

- PIXELFORMAT_DXT3

- PIXELFORMAT_DXT5

- PIXELFORMAT_RGB16F

- PIXELFORMAT_RGBA16F

- PIXELFORMAT_RGB32F

- PIXELFORMAT_RGBA32F

- PIXELFORMAT_ETC1

- PIXELFORMAT_PVRTC_2BPP_RGB_1

- PIXELFORMAT_PVRTC_2BPP_RGBA_1

- PIXELFORMAT_PVRTC_4BPP_RGB_1

- PIXELFORMAT_PVRTC_4BPP_RGBA_1

- PIXELFORMAT_111110F

- PIXELFORMAT_ASTC_4x4

- PIXELFORMAT_ATC_RGB

- PIXELFORMAT_ATC_RGBA

#### Returns number

### height
- get height(): numberThe height of the texture in pixels.

#### Returns number

### magFilter
- get magFilter(): numberGets the magnification filter to be applied to the texture.

#### Returns number
- set magFilter(v: number): voidSets the magnification filter to be applied to the texture. Can be:

FILTER_NEAREST

- FILTER_LINEAR

#### Parameters
- v: number

#### Returns void

### minFilter
- get minFilter(): numberGets the minification filter to be applied to the texture.

#### Returns number
- set minFilter(v: number): voidSets the minification filter to be applied to the texture. Can be:

FILTER_NEAREST

- FILTER_LINEAR

- FILTER_NEAREST_MIPMAP_NEAREST

- FILTER_NEAREST_MIPMAP_LINEAR

- FILTER_LINEAR_MIPMAP_NEAREST

- FILTER_LINEAR_MIPMAP_LINEAR

#### Parameters
- v: number

#### Returns void

### mipmaps
- get mipmaps(): booleanGets whether the texture should generate/upload mipmaps.

#### Returns boolean
- set mipmaps(v: boolean): voidSets whether the texture should generate/upload mipmaps.

#### Parameters
v: boolean

#### Returns void

### numLevels
- get numLevels(): numberGets the number of mip levels.

#### Returns number

### pot
- get pot(): booleanReturns true if all dimensions of the texture are power of two, and false otherwise.

#### Returns boolean

### srgb
- get srgb(): booleanReturns true if the texture is stored in an sRGB format, meaning it will be converted to
linear space when sampled. Returns false if the texture is stored in a linear format.

#### Returns boolean

### storage
- get storage(): booleanDefines if texture can be used as a storage texture by a compute shader.

#### Returns boolean

### volume
- get volume(): booleanReturns true if this texture is a 3D volume and false otherwise.

#### Returns boolean

### width
- get width(): numberThe width of the texture in pixels.

#### Returns number

## Methods

### destroy
- destroy(): voidFrees resources associated with this texture.

#### Returns void

### getSource
- getSource(mipLevel?: number): HTMLImageElementGet the pixel data of the texture. If this is a cubemap then an array of 6 images will be
returned otherwise a single image.

#### Parameters
`Optional`mipLevel: number = 0A non-negative integer specifying the image level of detail.
Defaults to 0, which represents the base image source. A level value of N, that is greater
than 0, represents the image source for the Nth mipmap reduction level.

#### Returns HTMLImageElement

The source image of this texture. Can be null if source not
assigned for specific image level.

### getView
- getView(    baseMipLevel?: number,    mipLevelCount?: number,    baseArrayLayer?: number,    arrayLayerCount?: number,): TextureViewCreates a TextureView for this texture, specifying a subset of mip levels and array layers.
TextureViews can be used with compute shaders to access specific portions of a texture.
Note: TextureView is only supported on WebGPU. On WebGL, the full texture is always bound.

#### Parameters
`Optional`baseMipLevel: number = 0The first mip level accessible to the view. Defaults to 0.
- `Optional`mipLevelCount: number = 1The number of mip levels accessible to the view. Defaults
to 1.
- `Optional`baseArrayLayer: number = 0The first array layer accessible to the view. Defaults to
0.
- `Optional`arrayLayerCount: number = 1The number of array layers accessible to the view.
Defaults to 1.

#### Returns TextureView

A new TextureView for this texture.

#### Example

`// Create a view for mip level 1const mip1View = texture.getView(1);// Use with compute shadercompute.setParameter('outputTexture', mip1View);`Copy

### lock
- lock(    options?: { face?: number; level?: number; mode?: number },):    | Uint8Array<ArrayBufferLike>    | Uint16Array<ArrayBufferLike>    | Uint32Array<ArrayBufferLike>    | Float32Array<ArrayBufferLike>Locks a miplevel of the texture, returning a typed array to be filled with pixel data.

#### Parameters
`Optional`options: { face?: number; level?: number; mode?: number } = {}Optional options object. Valid properties are as follows:

##### Optionalface?: number
If the texture is a cubemap, this is the index of the face
to lock.
- ##### Optionallevel?: number
The mip level to lock with 0 being the top level. Defaults
to 0.
- ##### Optionalmode?: number
The lock mode. Can be:

TEXTURELOCK_READ

- TEXTURELOCK_WRITE
Defaults to TEXTURELOCK_WRITE.

#### Returns     | Uint8Array<ArrayBufferLike>    | Uint16Array<ArrayBufferLike>    | Uint32Array<ArrayBufferLike>    | Float32Array<ArrayBufferLike>
A typed array containing the pixel data of
the locked mip level.

### read
- read(    x: number,    y: number,    width: number,    height: number,    options?: {        data?:            | Uint8Array<ArrayBufferLike>            | Uint16Array<ArrayBufferLike>            | Uint32Array<ArrayBufferLike>            | Float32Array<ArrayBufferLike>;        face?: number;        immediate?: boolean;        mipLevel?: number;        renderTarget?: RenderTarget;    },): Promise<    | Uint8Array<ArrayBufferLike>    | Uint16Array<ArrayBufferLike>    | Uint32Array<ArrayBufferLike>    | Float32Array<ArrayBufferLike>,>Download the textures data from the graphics memory to the local memory.

#### Parameters
x: numberThe left edge of the rectangle.
- y: numberThe top edge of the rectangle.
- width: numberThe width of the rectangle.
- height: numberThe height of the rectangle.
- `Optional`options: {    data?:        | Uint8Array<ArrayBufferLike>        | Uint16Array<ArrayBufferLike>        | Uint32Array<ArrayBufferLike>        | Float32Array<ArrayBufferLike>;    face?: number;    immediate?: boolean;    mipLevel?: number;    renderTarget?: RenderTarget;} = {}Object for passing optional arguments.

##### Optionaldata?:     | Uint8Array<ArrayBufferLike>    | Uint16Array<ArrayBufferLike>    | Uint32Array<ArrayBufferLike>    | Float32Array<ArrayBufferLike>
The data buffer to
write the pixel data to. If not provided, a new buffer will be created. The type of the buffer
must match the texture's format.
- ##### Optionalface?: number
The face to download. Defaults to 0.
- ##### Optionalimmediate?: boolean
If true, the read operation will be executed as soon as
possible. This has a performance impact, so it should be used only when necessary. Defaults
to false.
- ##### OptionalmipLevel?: number
The mip level to download. Defaults to 0.
- ##### OptionalrenderTarget?: RenderTarget
The render target using the texture as a color
buffer. Provide as an optimization to avoid creating a new render target. Important especially
when this function is called with high frequency (per frame). Note that this is only utilized
on the WebGL platform, and ignored on WebGPU.

#### Returns Promise<    | Uint8Array<ArrayBufferLike>    | Uint16Array<ArrayBufferLike>    | Uint32Array<ArrayBufferLike>    | Float32Array<ArrayBufferLike>,>

A promise that resolves
with the pixel data of the texture.

### setSource
- setSource(    source:        | HTMLCanvasElement        | HTMLImageElement        | HTMLVideoElement        | HTMLCanvasElement[]        | HTMLImageElement[]        | HTMLVideoElement[],    mipLevel?: number,): voidSet the pixel data of the texture from a canvas, image, video DOM element. If the texture is
a cubemap, the supplied source must be an array of 6 canvases, images or videos.

#### Parameters
source:     | HTMLCanvasElement    | HTMLImageElement    | HTMLVideoElement    | HTMLCanvasElement[]    | HTMLImageElement[]    | HTMLVideoElement[]A
canvas, image or video element, or an array of 6 canvas, image or video elements.
- `Optional`mipLevel: number = 0A non-negative integer specifying the image level of detail.
Defaults to 0, which represents the base image source. A level value of N, that is greater
than 0, represents the image source for the Nth mipmap reduction level.

#### Returns void

### unlock
- unlock(): voidUnlocks the currently locked mip level and uploads it to VRAM.

#### Returns void

### upload
- upload(): voidForces a reupload of the textures pixel data to graphics memory. Ordinarily, this function
is called by internally by setSource and unlock. However, it still needs to
be called explicitly in the case where an HTMLVideoElement is set as the source of the
texture.  Normally, this is done once every frame before video textured geometry is
rendered.

#### Returns void

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorProperties_invalid_lockedLevel_lockedMode_numLevels_numLevelsRequested_storageidnameAccessorsaddressUaddressVaddressWanisotropyarrayarrayLengthcompareFunccompareOnReadcubemapdepthflipYformatheightmagFilterminFiltermipmapsnumLevelspotsrgbstoragevolumewidthMethodsdestroygetSourcegetViewlockreadsetSourceunlockupload