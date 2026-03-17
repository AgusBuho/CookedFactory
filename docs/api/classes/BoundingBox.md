# BoundingBox

Source: https://api.playcanvas.com/engine/classes/BoundingBox.html

- BoundingBox

# Class BoundingBox

Axis-Aligned Bounding Box. An AABB is commonly used for fast overlap tests in collision
detection, spatial indexing and frustum culling.

##### Index

### Constructors
constructor

### Properties
center
halfExtents

### Methods
add
clone
closestPoint
compute
containsPoint
copy
getMax
getMin
intersects
intersectsBoundingSphere
intersectsRay
setFromTransformedAabb
setMinMax
computeMinMax

## Constructors

### constructor
- new BoundingBox(center?: Vec3, halfExtents?: Vec3): BoundingBoxCreate a new BoundingBox instance. The bounding box is axis-aligned.

#### Parameters
`Optional`center: Vec3Center of box. The constructor copies this parameter. Defaults to
(0, 0, 0).
- `Optional`halfExtents: Vec3Half the distance across the box in each axis. The constructor
copies this parameter. Defaults to (0.5, 0.5, 0.5).

#### Returns BoundingBox

## Properties

### Readonlycenter
center: Vec3 = ...
Center of box.

### ReadonlyhalfExtents
halfExtents: Vec3 = ...
Half the distance across the box in each axis.

## Methods

### add
- add(other: BoundingBox): voidCombines two bounding boxes into one, enclosing both.

#### Parameters
other: BoundingBoxBounding box to add.

#### Returns void

### clone
- clone(): BoundingBoxReturns a clone of the AABB.

#### Returns BoundingBox
A duplicate AABB.

### closestPoint
- closestPoint(point: Vec3, result?: Vec3): Vec3Return the point on the AABB closest to a given point. If the point is inside the AABB, the
point itself is returned.

#### Parameters
point: Vec3Point to find the closest point to.
- `Optional`result: Vec3 = ...The vector to store the result in. If not provided, a new Vec3 is
created and returned.

#### Returns Vec3

The closest point on the AABB.

#### Example

`const box = new BoundingBox(new Vec3(0, 0, 0), new Vec3(1, 1, 1));const point = new Vec3(2, 0, 0);const closest = box.closestPoint(point); // Returns Vec3(1, 0, 0)`Copy

#### Example
`// Reuse a result vector to avoid allocations in hot pathsconst result = new Vec3();box.closestPoint(point, result);`Copy

### compute
- compute(    vertices: number[] | Float32Array<ArrayBufferLike>,    numVerts?: number,): voidCompute the size of the AABB to encapsulate all specified vertices.

#### Parameters
vertices: number[] | Float32Array<ArrayBufferLike>The vertices used to compute the new size for the
AABB.
- `Optional`numVerts: numberNumber of vertices to use from the beginning of vertices array.
All vertices are used if not specified.

#### Returns void

### containsPoint
- containsPoint(point: Vec3): booleanTest if a point is inside an AABB.

#### Parameters
point: Vec3Point to test.

#### Returns boolean
True if the point is inside the AABB and false otherwise.

### copy
- copy(src: BoundingBox): voidCopies the contents of a source AABB.

#### Parameters
src: BoundingBoxThe AABB to copy from.

#### Returns void

### getMax
- getMax(): Vec3Return the maximum corner of the AABB.

#### Returns Vec3
Maximum corner.

### getMin
- getMin(): Vec3Return the minimum corner of the AABB.

#### Returns Vec3
Minimum corner.

### intersects
- intersects(other: BoundingBox): booleanTest whether two axis-aligned bounding boxes intersect.

#### Parameters
other: BoundingBoxBounding box to test against.

#### Returns boolean

True if there is an intersection.

### intersectsBoundingSphere
- intersectsBoundingSphere(sphere: BoundingSphere): booleanTest if a Bounding Sphere is overlapping, enveloping, or inside this AABB.

#### Parameters
sphere: BoundingSphereBounding Sphere to test.

#### Returns boolean

True if the Bounding Sphere is overlapping, enveloping, or inside the
AABB and false otherwise.

### intersectsRay
- intersectsRay(ray: Ray, point?: Vec3): booleanTest if a ray intersects with the AABB.

#### Parameters
ray: RayRay to test against (direction must be normalized).
- `Optional`point: Vec3If there is an intersection, the intersection point will be copied
into here.

#### Returns boolean

True if there is an intersection.

### setFromTransformedAabb
- setFromTransformedAabb(aabb: BoundingBox, m: Mat4, ignoreScale?: boolean): voidSet an AABB to enclose the specified AABB if it were to be transformed by the specified 4x4
matrix.

#### Parameters
aabb: BoundingBoxBox to transform and enclose.
- m: Mat4Transformation matrix to apply to source AABB.
- ignoreScale: boolean = falseIf true is specified, a scale from the matrix is ignored. Defaults to false.

#### Returns void

### setMinMax
- setMinMax(min: Vec3, max: Vec3): voidSets the minimum and maximum corner of the AABB. Using this function is faster than
assigning min and max separately.

#### Parameters
min: Vec3The minimum corner of the AABB.
- max: Vec3The maximum corner of the AABB.

#### Returns void

### StaticcomputeMinMax
- computeMinMax(    vertices: number[] | Float32Array<ArrayBufferLike>,    min: Vec3,    max: Vec3,    numVerts?: number,): voidCompute the min and max bounding values to encapsulate all specified vertices.

#### Parameters
vertices: number[] | Float32Array<ArrayBufferLike>The vertices used to compute the new size for the
AABB.
- min: Vec3Stored computed min value.
- max: Vec3Stored computed max value.
- `Optional`numVerts: number = ...Number of vertices to use from the beginning of vertices array.
All vertices are used if not specified.

#### Returns void

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorPropertiescenterhalfExtentsMethodsaddcloneclosestPointcomputecontainsPointcopygetMaxgetMinintersectsintersectsBoundingSphereintersectsRaysetFromTransformedAabbsetMinMaxcomputeMinMax