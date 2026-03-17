# Plane

Source: https://api.playcanvas.com/engine/classes/Plane.html

- Plane

# Class Plane

An infinite plane. Internally, it's represented in a parametric equation form:
`ax + by + cz + distance = 0`.

##### Index

### Constructors
constructor

### Properties
distance
normal

### Methods
clone
copy
intersectsLine
intersectsRay
normalize
set
setFromPointNormal

## Constructors

### constructor
- new Plane(normal?: Vec3, distance?: number): PlaneCreate a new Plane instance.

#### Parameters
`Optional`normal: Vec3 = Vec3.UPNormal of the plane. The constructor copies this parameter. Defaults
to Vec3.UP.
- `Optional`distance: number = 0The distance from the plane to the origin, along its normal.
Defaults to 0.

#### Returns Plane

## Properties

### distance
distance: number
The distance from the plane to the origin, along its normal.

### normal
normal: Vec3 = ...
The normal of the plane.

## Methods

### clone
- clone(): PlaneReturns a clone of the specified plane.

#### Returns Plane
A duplicate plane.

### copy
- copy(src: Plane): PlaneCopies the contents of a source plane to a destination plane.

#### Parameters
src: PlaneA source plane to copy to the destination plane.

#### Returns Plane

Self for chaining.

### intersectsLine
- intersectsLine(start: Vec3, end: Vec3, point?: Vec3): booleanTest if the plane intersects between two points.

#### Parameters
start: Vec3Start position of line.
- end: Vec3End position of line.
- `Optional`point: Vec3If there is an intersection, the intersection point will be copied
into here.

#### Returns boolean

True if there is an intersection.

### intersectsRay
- intersectsRay(ray: Ray, point?: Vec3): booleanTest if a ray intersects with the infinite plane.

#### Parameters
ray: RayRay to test against (direction must be normalized).
- `Optional`point: Vec3If there is an intersection, the intersection point will be copied
into here.

#### Returns boolean

True if there is an intersection.

### normalize
- normalize(): PlaneNormalize the plane.

#### Returns Plane
Self for chaining.

### set
- set(nx: number, ny: number, nz: number, d: number): PlaneSets the plane based on a normal and a distance from the origin.

#### Parameters
nx: numberThe x-component of the normal.
- ny: numberThe y-component of the normal.
- nz: numberThe z-component of the normal.
- d: numberThe distance from the origin.

#### Returns Plane

Self for chaining.

### setFromPointNormal
- setFromPointNormal(point: Vec3, normal: Vec3): PlaneSets the plane based on a specified normal and a point on the plane.

#### Parameters
point: Vec3The point on the plane.
- normal: Vec3The normal of the plane.

#### Returns Plane

Self for chaining.

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorPropertiesdistancenormalMethodsclonecopyintersectsLineintersectsRaynormalizesetsetFromPointNormal