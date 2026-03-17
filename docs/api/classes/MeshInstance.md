# MeshInstance

Source: https://api.playcanvas.com/engine/classes/MeshInstance.html

- MeshInstance

# Class MeshInstance

An instance of a Mesh. A single mesh can be referenced by many mesh instances that can
have different transforms and materials.

### Instancing

Hardware instancing lets the GPU draw many copies of the same geometry with a single draw call.
Use setInstancing to attach a vertex buffer that holds per-instance data
(for example a mat4 world-matrix for every instance). Set instancingCount
to control how many instances are rendered. Passing `null` to setInstancing
disables instancing once again.

`// vb is a vertex buffer with one 4×4 matrix per instancemeshInstance.setInstancing(vb);meshInstance.instancingCount = numInstances;`Copy

**Examples**

- graphics/instancing-basic

- graphics/instancing-custom

### GPU-Driven Indirect Rendering (WebGPU Only)

Instead of issuing draw calls from the CPU, parameters are written into a GPU
storage buffer and executed via indirect draw commands. Allocate one or more slots with
`GraphicsDevice.getIndirectDrawSlot(count)`, then bind the mesh instance to those slots:

`const slot = app.graphicsDevice.getIndirectDrawSlot(count);meshInstance.setIndirect(null, slot, count); // first arg can be a CameraComponent or null`Copy

**Example**

- compute/indirect-draw

### Multi-draw

Multi-draw lets the engine submit multiple sub-draws with a single API call. On WebGL2 this maps
to the `WEBGL_multi_draw` extension; on WebGPU, to indirect multi-draw. Use setMultiDraw
to allocate a DrawCommands container, fill it with sub-draws using
DrawCommands#add and finalize with DrawCommands#update whenever the data changes.

Support: GraphicsDevice#supportsMultiDraw is true on WebGPU and commonly true on WebGL2
(high coverage). When not supported, the engine can still render by issuing a fast internal loop
of single draws using the multi-draw data.

`// two indexed sub-draws from a single meshconst cmd = meshInstance.setMultiDraw(null, 2);cmd.add(0, 36, 1, 0);cmd.add(1, 60, 1, 36);cmd.update(2);`Copy

##### Index

### Constructors
constructor

### Properties
castShadow
cull
drawOrder
node
shadowCascadeMask
visible
visibleThisFrame

### Accessors
aabb
calculateSortDistance
drawBucket
instancingCount
mask
material
mesh
morphInstance
renderStyle
skinInstance

### Methods
deleteParameter
getIndirectMetaData
getParameter
setIndirect
setInstancing
setMultiDraw
setParameter

## Constructors

### constructor
- new MeshInstance(mesh: Mesh, material: Material, node?: GraphNode): MeshInstanceCreate a new MeshInstance instance.

#### Parameters
mesh: MeshThe graphics mesh to instance.
- material: MaterialThe material to use for this mesh instance.
- `Optional`node: GraphNode = nullThe graph node defining the transform for this instance. This
parameter is optional when used with RenderComponent and will use the node the
component is attached to.

#### Returns MeshInstance

#### Example
`// Create a mesh instance pointing to a 1x1x1 'cube' meshconst mesh = pc.Mesh.fromGeometry(app.graphicsDevice, new pc.BoxGeometry());const material = new pc.StandardMaterial();const meshInstance = new pc.MeshInstance(mesh, material);const entity = new pc.Entity();entity.addComponent('render', {    meshInstances: [meshInstance]});// Add the entity to the scene hierarchythis.app.scene.root.addChild(entity);`Copy

## Properties

### castShadow
castShadow: boolean = falseEnable shadow casting for this mesh instance. Use this property to enable/disable shadow
casting without overhead of removing from scene. Note that this property does not add the
mesh instance to appropriate list of shadow casters on a Layer, but allows mesh to
be skipped from shadow casting while it is in the list already. Defaults to false.

### cull
cull: boolean = true
Controls whether the mesh instance can be culled by frustum culling (see
CameraComponent#frustumCulling). Defaults to true.

### drawOrder
drawOrder: number = 0
Determines the rendering order of mesh instances. Only used when mesh instances are added to
a Layer with Layer#opaqueSortMode or Layer#transparentSortMode
(depending on the material) set to SORTMODE_MANUAL.

### node
node: GraphNode
The graph node defining the transform for this instance.

### shadowCascadeMask
shadowCascadeMask: number = SHADOW_CASCADE_ALL
Specifies a bitmask that controls which shadow cascades a mesh instance contributes
to when rendered with a LIGHTTYPE_DIRECTIONAL light source.
This setting is only effective if the castShadow property is enabled.
Defaults to SHADOW_CASCADE_ALL, which means the mesh casts shadows into all available cascades.

### visible
visible: boolean = true
Enable rendering for this mesh instance. Use visible property to enable/disable rendering
without overhead of removing from scene. But note that the mesh instance is still in the
hierarchy and still in the draw call list.

### visibleThisFrame
visibleThisFrame: boolean = false
Read this value in Scene.EVENT_POSTCULL event to determine if the object is actually going
to be rendered.

## Accessors

### aabb
- get aabb(): BoundingBoxGets the world space axis-aligned bounding box for this mesh instance.

#### Returns BoundingBox
- set aabb(aabb: BoundingBox): voidSets the world space axis-aligned bounding box for this mesh instance.

#### Parameters
aabb: BoundingBox

#### Returns void

### calculateSortDistance
- get calculateSortDistance(): CalculateSortDistanceCallback | nullGets the callback to calculate sort distance.

#### Returns CalculateSortDistanceCallback | null
- set calculateSortDistance(    calculateSortDistance: CalculateSortDistanceCallback | null,): voidSets the callback to calculate sort distance. In some circumstances mesh instances are
sorted by a distance calculation to determine their rendering order. Set this callback to
override the default distance calculation, which gives the dot product of the camera forward
vector and the vector between the camera position and the center of the mesh instance's
axis-aligned bounding box. This option can be particularly useful for rendering transparent
meshes in a better order than the default.

#### Parameters
calculateSortDistance: CalculateSortDistanceCallback | null

#### Returns void

### drawBucket
- get drawBucket(): numberGets the draw bucket for mesh instance.

#### Returns number
- set drawBucket(bucket: number): voidSets the draw bucket for mesh instances. The draw bucket, an integer from 0 to 255 (default
127), serves as the primary sort key for mesh rendering. Meshes are sorted by draw bucket,
then by sort mode. This setting is only effective when mesh instances are added to a
Layer with its Layer#opaqueSortMode or Layer#transparentSortMode
(depending on the material) set to SORTMODE_BACK2FRONT, SORTMODE_FRONT2BACK,
or SORTMODE_MATERIALMESH.
Note: When SORTMODE_BACK2FRONT is used, a descending sort order is used; otherwise,
an ascending sort order is used.

#### Parameters
bucket: number

#### Returns void

### instancingCount
- get instancingCount(): numberGets the number of instances when using hardware instancing to render the mesh.

#### Returns number
- set instancingCount(value: number): voidSets the number of instances when using hardware instancing to render the mesh.

#### Parameters
value: number

#### Returns void

### mask
- get mask(): numberGets the mask controlling which LightComponents light this mesh instance, which
CameraComponent sees it and in which Layer it is rendered.

#### Returns number
- set mask(val: number): voidSets the mask controlling which LightComponents light this mesh instance, which
CameraComponent sees it and in which Layer it is rendered. Defaults to 1.

#### Parameters
val: number

#### Returns void

### material
- get material(): MaterialGets the material used by this mesh instance.

#### Returns Material
- set material(material: Material): voidSets the material used by this mesh instance.

#### Parameters
material: Material

#### Returns void

### mesh
- get mesh(): MeshGets the graphics mesh being instanced.

#### Returns Mesh
- set mesh(mesh: Mesh): voidSets the graphics mesh being instanced.

#### Parameters
mesh: Mesh

#### Returns void

### morphInstance
- get morphInstance(): MorphInstance | nullGets the morph instance managing morphing of this mesh instance.

#### Returns MorphInstance | null
- set morphInstance(val: MorphInstance | null): voidSets the morph instance managing morphing of this mesh instance. Set to null if morphing is
not used.

#### Parameters
val: MorphInstance | null

#### Returns void

### renderStyle
- get renderStyle(): numberGets the render style of the mesh instance.

#### Returns number
- set renderStyle(renderStyle: number): voidSets the render style of the mesh instance. Can be:

RENDERSTYLE_SOLID

- RENDERSTYLE_WIREFRAME

- RENDERSTYLE_POINTS

Defaults to RENDERSTYLE_SOLID.

#### Parameters
- renderStyle: number

#### Returns void

### skinInstance
- get skinInstance(): SkinInstance | nullGets the skin instance managing skinning of this mesh instance.

#### Returns SkinInstance | null
- set skinInstance(val: SkinInstance | null): voidSets the skin instance managing skinning of this mesh instance. Set to null if skinning is
not used.

#### Parameters
val: SkinInstance | null

#### Returns void

## Methods

### deleteParameter
- deleteParameter(name: string): voidDeletes a shader parameter on a mesh instance.

#### Parameters
name: stringThe name of the parameter to delete.

#### Returns void

### getIndirectMetaData
- getIndirectMetaData(): Int32Array<ArrayBufferLike>Retrieves the mesh metadata needed for indirect rendering.

#### Returns Int32Array<ArrayBufferLike>

A typed array with 4 elements representing the mesh metadata, which
is typically needed when generating indirect draw call parameters using Compute shader. These
can be provided to the Compute shader using vec4i uniform. The values are based on
Mesh#primitive, stored in this order: [count, base, baseVertex, 0]. The last value is
always zero and is reserved for future use.

### getParameter
- getParameter(name: string): anyRetrieves the specified shader parameter from a mesh instance.

#### Parameters
name: stringThe name of the parameter to query.

#### Returns any

The named parameter.

### setIndirect
- setIndirect(camera: CameraComponent | null, slot: number, count?: number): voidSets the MeshInstance to be rendered using indirect rendering, where the GPU,
typically using a Compute shader, stores draw call parameters in a buffer.
Note that this is only supported on WebGPU, and ignored on other platforms.

#### Parameters
camera: CameraComponent | nullCamera component to set indirect data for, or
null if the indirect slot should be used for all cameras.
- slot: numberSlot in the buffer to set the draw call parameters. Allocate a slot
in the buffer by calling GraphicsDevice#getIndirectDrawSlot. Pass -1 to disable
indirect rendering for the specified camera (or the shared entry when camera is null).
- `Optional`count: number = 1Optional number of consecutive slots to use. Defaults to 1.

#### Returns void

### setInstancing
- setInstancing(vertexBuffer: VertexBuffer | null, cull?: boolean): voidSets up MeshInstance to be rendered using Hardware Instancing.
Note that instancingCount is automatically set to the number of vertices of the
vertex buffer when it is provided.

#### Parameters
vertexBuffer: VertexBuffer | nullVertex buffer to hold per-instance vertex data
(usually world matrices). Pass null to turn off hardware instancing.
- cull: boolean = falseWhether to perform frustum culling on this instance. If true, the whole
instance will be culled by the  camera frustum. This often involves setting
RenderComponent#customAabb containing all instances. Defaults to false, which means
the whole instance is always rendered.

#### Returns void

### setMultiDraw
- setMultiDraw(    camera: CameraComponent | null,    maxCount?: number,): DrawCommands | undefinedSets the MeshInstance to be rendered using multi-draw, where multiple sub-draws are
executed with a single draw call.
Note: Each call to this method invalidates any previously stored draw command data for the
specified camera.

#### Parameters
camera: CameraComponent | nullCamera component to bind commands to, or null to share
across all cameras.
- `Optional`maxCount: number = 1Maximum number of sub-draws to allocate. Defaults to 1. Pass 0
to disable multi-draw for the specified camera (or the shared entry when camera is null).

#### Returns DrawCommands | undefined

The commands container to populate with sub-draw commands.

### setParameter
- setParameter(    name: string,    data: number | number[] | Float32Array<ArrayBufferLike> | Texture,    passFlags?: number,): voidSets a shader parameter on a mesh instance. Note that this parameter will take precedence
over parameter of the same name if set on Material this mesh instance uses for rendering.

#### Parameters
name: stringThe name of the parameter to set.
- data: number | number[] | Float32Array<ArrayBufferLike> | TextureThe value for the specified parameter.
- `Optional`passFlags: number = 0xFFFFFFFFMask describing which passes the material should be included
in. Defaults to 0xFFFFFFFF (all passes).

#### Returns void

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
InstancingGPU-Driven Indirect Rendering (WebGPU Only)Multi-drawConstructorsconstructorPropertiescastShadowculldrawOrdernodeshadowCascadeMaskvisiblevisibleThisFrameAccessorsaabbcalculateSortDistancedrawBucketinstancingCountmaskmaterialmeshmorphInstancerenderStyleskinInstanceMethodsdeleteParametergetIndirectMetaDatagetParametersetIndirectsetInstancingsetMultiDrawsetParameter