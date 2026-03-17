# BoundingSphere

Source: https://api.playcanvas.com/engine/classes/BoundingSphere.html

- BoundingSphere

# Class BoundingSphere

A bounding sphere is a volume for facilitating fast intersection testing.

##### Index

### Constructors
constructor

### Properties
center
radius

### Methods
containsPoint
intersectsBoundingSphere
intersectsRay

## Constructors

### constructor
- new BoundingSphere(center?: Vec3, radius?: number): BoundingSphereCreates a new BoundingSphere instance.

#### Parameters
`Optional`center: Vec3 = ...The world space coordinate marking the center of the sphere. The
constructor takes a reference of this parameter.
- `Optional`radius: number = 0.5The radius of the bounding sphere. Defaults to 0.5.

#### Returns BoundingSphere

#### Example

`// Create a new bounding sphere centered on the origin with a radius of 0.5const sphere = new pc.BoundingSphere();`Copy

## Properties

### Readonlycenter
center: Vec3Center of sphere.

### radius
radius: number
The radius of the bounding sphere.

## Methods

### containsPoint
- containsPoint(point: Vec3): booleanTest if a point is inside the sphere.

#### Parameters
point: Vec3Point to test.

#### Returns boolean

True if the point is inside the sphere and false otherwise.

#### Example

`const sphere = new pc.BoundingSphere(new pc.Vec3(0, 0, 0), 1);const point = new pc.Vec3(0.5, 0, 0);const isInside = sphere.containsPoint(point); // true`Copy

### intersectsBoundingSphere
- intersectsBoundingSphere(sphere: BoundingSphere): booleanTest if a Bounding Sphere is overlapping, enveloping, or inside this Bounding Sphere.

#### Parameters
sphere: BoundingSphereBounding Sphere to test.

#### Returns boolean
True if the Bounding Sphere is overlapping, enveloping, or inside this Bounding Sphere and false otherwise.

### intersectsRay
- intersectsRay(ray: Ray, point?: Vec3): booleanTest if a ray intersects with the sphere.

#### Parameters
ray: RayRay to test against (direction must be normalized).
- `Optional`point: Vec3If there is an intersection, the intersection point will be copied
into here.

#### Returns boolean

True if there is an intersection.

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorPropertiescenterradiusMethodscontainsPointintersectsBoundingSphereintersectsRay