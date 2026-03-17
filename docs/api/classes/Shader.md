# Shader

Source: https://api.playcanvas.com/engine/classes/Shader.html

- Shader

# Class Shader

A shader is a program that is responsible for rendering graphical primitives on a device's
graphics processor. The shader is generated from a shader definition. This shader definition
specifies the code for processing vertices and fragments processed by the GPU. The language of
the code is GLSL (or more specifically ESSL, the OpenGL ES Shading Language). The shader
definition also describes how the PlayCanvas engine should map vertex buffer elements onto the
attributes specified in the vertex shader code.

##### Index

### Constructors
constructor

### Methods
destroy

## Constructors

### constructor
- new Shader(    graphicsDevice: GraphicsDevice,    definition: {        attributes?: {};        cdefines?: Map<string, string>;        cincludes?: Map<string, string>;        computeEntryPoint?: string;        cshader?: string;        feedbackVaryings?: string[];        fincludes?: Map<string, string>;        fragmentOutputTypes?: string | string[];        fshader?: string;        name?: string;        shaderLanguage?: string;        useTransformFeedback?: boolean;        vincludes?: Map<string, string>;        vshader?: string;    },): ShaderCreates a new Shader instance.
Consider ShaderUtils#createShader as a simpler and more powerful way to create
a shader.

#### Parameters
graphicsDevice: GraphicsDeviceThe graphics device used to manage this shader.
- definition: {    attributes?: {};    cdefines?: Map<string, string>;    cincludes?: Map<string, string>;    computeEntryPoint?: string;    cshader?: string;    feedbackVaryings?: string[];    fincludes?: Map<string, string>;    fragmentOutputTypes?: string | string[];    fshader?: string;    name?: string;    shaderLanguage?: string;    useTransformFeedback?: boolean;    vincludes?: Map<string, string>;    vshader?: string;}The shader definition from which to build the shader.

##### Optionalattributes?: {}
Object detailing the mapping of
vertex shader attribute names to semantics SEMANTIC_*. This enables the engine to match
vertex buffer data as inputs to the shader. When not specified, rendering without vertex
buffer is assumed.
- ##### Optionalcdefines?: Map<string, string>
A map containing key-value pairs of
define names and their values. These are used for resolving defines in the compute shader.
- ##### Optionalcincludes?: Map<string, string>
A map containing key-value pairs
of include names and their content. These are used for resolving #include directives in the
compute shader source.
- ##### OptionalcomputeEntryPoint?: string
The entry point function name for the compute
shader. Defaults to 'main'.
- ##### Optionalcshader?: string
Compute shader source (WGSL code). Only supported on
WebGPU platform.
- ##### OptionalfeedbackVaryings?: string[]
A list of shader output variable
names that will be captured when using transform feedback. This setting is only effective
if the useTransformFeedback property is enabled.
- ##### Optionalfincludes?: Map<string, string>
A map containing key-value pairs
of include names and their content. These are used for resolving #include directives in the
fragment shader source.
- ##### OptionalfragmentOutputTypes?: string | string[]
Fragment shader output types,
which default to vec4. Passing a string will set the output type for all color attachments.
Passing an array will set the output type for each color attachment.
- ##### Optionalfshader?: string
Fragment shader source (GLSL code). Optional when
useTransformFeedback or compute shader is specified.
- ##### Optionalname?: string
The name of the shader.
- ##### OptionalshaderLanguage?: string
Specifies the shader language of vertex and
fragment shaders. Defaults to SHADERLANGUAGE_GLSL.
- ##### OptionaluseTransformFeedback?: boolean
Specifies that this shader outputs
post-VS data to a buffer.
- ##### Optionalvincludes?: Map<string, string>
A map containing key-value pairs of
include names and their content. These are used for resolving #include directives in the
vertex shader source.
- ##### Optionalvshader?: string
Vertex shader source (GLSL code). Optional when
compute shader is specified.

#### Returns Shader

#### Example
`// Create a shader that renders primitives with a solid red color// Vertex shaderconst vshader = `attribute vec3 aPosition;void main(void) {    gl_Position = vec4(aPosition, 1.0);}`;// Fragment shaderconst fshader = `precision ${graphicsDevice.precision} float;void main(void) {    gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);}`;const shaderDefinition = {    attributes: {        aPosition: pc.SEMANTIC_POSITION    },    vshader,    fshader};const shader = new pc.Shader(graphicsDevice, shaderDefinition);`Copy

## Methods

### destroy
- destroy(): voidFrees resources associated with this shader.

#### Returns void

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorMethodsdestroy