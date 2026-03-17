# Quat

Source: https://api.playcanvas.com/engine/classes/Quat.html

- Quat

# Class Quat

A quaternion representing rotation in 3D space. Quaternions are typically used to represent
rotations in 3D applications, offering advantages over Euler angles including no gimbal lock and
more efficient interpolation.

##### Index

### Constructors
constructor

### Properties
w
x
y
z
IDENTITY
ZERO

### Methods
clone
copy
dot
equals
equalsApprox
fromArray
getAxisAngle
getEulerAngles
invert
length
lengthSq
lerp
mul
mul2
mulScalar
normalize
set
setFromAxisAngle
setFromDirections
setFromEulerAngles
setFromMat4
slerp
toArray
toString
transformVector

## Constructors

### constructor
- new Quat(x?: number, y?: number, z?: number, w?: number): QuatCreates a new Quat instance.

#### Parameters
`Optional`x: numberThe x value. Defaults to 0.
- `Optional`y: numberThe y value. Defaults to 0.
- `Optional`z: numberThe z value. Defaults to 0.
- `Optional`w: numberThe w value. Defaults to 1.

#### Returns Quat

#### Example

`const q1 = new pc.Quat(); // defaults to 0, 0, 0, 1const q2 = new pc.Quat(1, 2, 3, 4);`Copy

- new Quat(arr: number[]): QuatCreates a new Quat instance.

#### Parameters
arr: number[]The array to set the quaternion values from.

#### Returns Quat

#### Example
`const q = new pc.Quat([1, 2, 3, 4]);`Copy

## Properties

### w
w: numberThe w component of the quaternion.

### x
x: number
The x component of the quaternion.

### y
y: number
The y component of the quaternion.

### z
z: number
The z component of the quaternion.

### Static ReadonlyIDENTITY
IDENTITY: Quat = ...
A constant quaternion set to [0, 0, 0, 1] (the identity). Represents no rotation.

### Static ReadonlyZERO
ZERO: Quat = ...
A constant quaternion set to [0, 0, 0, 0].

## Methods

### clone
- clone(): QuatReturns an identical copy of the specified quaternion.

#### Returns Quat
A new quaternion identical to this one.

#### Example
`const q = new pc.Quat(-0.11, -0.15, -0.46, 0.87);const qclone = q.clone();console.log("The result of the cloning is: " + qclone.toString());`Copy

### copy
- copy(rhs: Quat): QuatCopies the contents of a source quaternion to a destination quaternion.

#### Parameters
rhs: QuatThe quaternion to be copied.

#### Returns Quat

Self for chaining.

#### Example

`const src = new pc.Quat();const dst = new pc.Quat();dst.copy(src);console.log("The two quaternions are " + (src.equals(dst) ? "equal" : "different"));`Copy

### dot
- dot(other: Quat): numberCalculates the dot product of two quaternions.

#### Parameters
other: QuatThe quaternion to calculate the dot product with.

#### Returns number
The dot product of the two quaternions.

#### Example

`const a = new pc.Quat(1, 0, 0, 0);const b = new pc.Quat(0, 1, 0, 0);console.log("Dot product: " + a.dot(b)); // Outputs 0`Copy

### equals
- equals(rhs: Quat): booleanReports whether two quaternions are equal.

#### Parameters
rhs: QuatThe quaternion to be compared against.

#### Returns boolean
True if the quaternions are equal and false otherwise.

#### Example

`const a = new pc.Quat();const b = new pc.Quat();console.log("The two quaternions are " + (a.equals(b) ? "equal" : "different"));`Copy

### equalsApprox
- equalsApprox(rhs: Quat, epsilon?: number): booleanReports whether two quaternions are equal using an absolute error tolerance.

#### Parameters
rhs: QuatThe quaternion to be compared against.
- `Optional`epsilon: number = 1e-6The maximum difference between each component of the two
quaternions. Defaults to 1e-6.

#### Returns boolean
True if the quaternions are equal and false otherwise.

#### Example

`const a = new pc.Quat();const b = new pc.Quat();console.log("The two quaternions are approximately " + (a.equalsApprox(b, 1e-9) ? "equal" : "different"));`Copy

### fromArray
- fromArray(    arr: number[] | ArrayBufferView<ArrayBufferLike>,    offset?: number,): QuatSet the values of the quaternion from an array.

#### Parameters
arr: number[] | ArrayBufferView<ArrayBufferLike>The array to set the quaternion values from.
- `Optional`offset: number = 0The zero-based index at which to start copying elements from the
array. Default is 0.

#### Returns Quat
Self for chaining.

#### Example

`const q = new pc.Quat();q.fromArray([20, 10, 5, 0]);// q is set to [20, 10, 5, 0]`Copy

### getAxisAngle
- getAxisAngle(axis: Vec3): numberGets the rotation axis and angle for a given quaternion. If a quaternion is created with
`setFromAxisAngle`, this method will return the same values as provided in the original
parameter list OR functionally equivalent values.

#### Parameters
axis: Vec3The 3-dimensional vector to receive the axis of rotation.

#### Returns number
Angle, in degrees, of the rotation.

#### Example

`const q = new pc.Quat();q.setFromAxisAngle(new pc.Vec3(0, 1, 0), 90);const v = new pc.Vec3();const angle = q.getAxisAngle(v);// Outputs 90console.log(angle);// Outputs [0, 1, 0]console.log(v.toString());`Copy

### getEulerAngles
- getEulerAngles(eulers?: Vec3): Vec3Converts this quaternion to Euler angles, specified in degrees. The decomposition uses an
**intrinsic XYZ** order, representing the angles required to achieve the quaternion's
orientation by rotating sequentially: first around the X-axis, then around the newly
transformed Y-axis, and finally around the resulting Z-axis.

#### Parameters
`Optional`eulers: Vec3 = ...An optional 3-dimensional vector to receive the calculated
Euler angles (output parameter). If not provided, a new Vec3 object will be allocated
and returned.

#### Returns Vec3
The 3-dimensional vector holding the Euler angles in degrees. This will be
the same object passed in as the `eulers` parameter (if one was provided).

#### Example

`const q = new pc.Quat();q.setFromAxisAngle(pc.Vec3.UP, 90);const e = new pc.Vec3();q.getEulerAngles(e);// Outputs [0, 90, 0]console.log(e.toString());`Copy

### invert
- invert(src?: Quat): QuatGenerates the inverse of the specified quaternion.

#### Parameters
`Optional`src: Quat = ...The quaternion to invert. If not set, the operation is done in place.

#### Returns Quat
Self for chaining.

#### Example

`// Create a quaternion rotated 180 degrees around the y-axisconst rot = new pc.Quat().setFromEulerAngles(0, 180, 0);// Invert in placerot.invert();`Copy

### length
- length(): numberReturns the magnitude of the specified quaternion.

#### Returns number
The magnitude of the specified quaternion.

#### Example
`const q = new pc.Quat(0, 0, 0, 5);const len = q.length();// Outputs 5console.log("The length of the quaternion is: " + len);`Copy

### lengthSq
- lengthSq(): numberReturns the magnitude squared of the specified quaternion.

#### Returns number
The magnitude squared of the quaternion.

#### Example
`const q = new pc.Quat(3, 4, 0, 0);const lenSq = q.lengthSq();// Outputs 25console.log("The length squared of the quaternion is: " + lenSq);`Copy

### lerp
- lerp(lhs: Quat, rhs: Quat, alpha: number): QuatPerforms a linear interpolation between two quaternions. The result of the interpolation
is written to the quaternion calling the function.

#### Parameters
lhs: QuatThe quaternion to interpolate from.
- rhs: QuatThe quaternion to interpolate to.
- alpha: numberThe value controlling the interpolation in relation to the two input
quaternions. The value is in the range 0 to 1, 0 generating q1, 1 generating q2 and anything
in between generating a linear interpolation between the two.

#### Returns Quat
Self for chaining.

#### Example

`const q1 = new pc.Quat(-0.11, -0.15, -0.46, 0.87);const q2 = new pc.Quat(-0.21, -0.21, -0.67, 0.68);const result = new pc.Quat();result.lerp(q1, q2, 0);   // Return q1result.lerp(q1, q2, 0.5); // Return the midpoint interpolantresult.lerp(q1, q2, 1);   // Return q2`Copy

### mul
- mul(rhs: Quat): QuatReturns the result of multiplying the specified quaternions together.

#### Parameters
rhs: QuatThe quaternion used as the second multiplicand of the operation.

#### Returns Quat
Self for chaining.

#### Example

`const a = new pc.Quat().setFromEulerAngles(0, 30, 0);const b = new pc.Quat().setFromEulerAngles(0, 60, 0);// a becomes a 90 degree rotation around the Y axis// In other words, a = a * ba.mul(b);console.log("The result of the multiplication is: " + a.toString());`Copy

### mul2
- mul2(lhs: Quat, rhs: Quat): QuatReturns the result of multiplying the specified quaternions together.

#### Parameters
lhs: QuatThe quaternion used as the first multiplicand of the operation.
- rhs: QuatThe quaternion used as the second multiplicand of the operation.

#### Returns Quat
Self for chaining.

#### Example

`const a = new pc.Quat().setFromEulerAngles(0, 30, 0);const b = new pc.Quat().setFromEulerAngles(0, 60, 0);const r = new pc.Quat();// r is set to a 90 degree rotation around the Y axis// In other words, r = a * br.mul2(a, b);`Copy

### mulScalar
- mulScalar(scalar: number, src?: Quat): QuatMultiplies each element of a quaternion by a number.

#### Parameters
scalar: numberThe number to multiply by.
- `Optional`src: Quat = ...The quaternion to scale. If not set, the operation is done in place.

#### Returns Quat
Self for chaining.

#### Example

`const q = new pc.Quat(1, 2, 3, 4);q.mulScalar(2);// q is now [2, 4, 6, 8]`Copy

### normalize
- normalize(src?: Quat): QuatNormalizes the specified quaternion.

#### Parameters
`Optional`src: Quat = ...The quaternion to normalize. If not set, the operation is done in place.

#### Returns Quat
Self for chaining.

#### Example

`const v = new pc.Quat(0, 0, 0, 5);v.normalize();// Outputs [0, 0, 0, 1]console.log(v.toString());`Copy

### set
- set(x: number, y: number, z: number, w: number): QuatSets the specified quaternion to the supplied numerical values.

#### Parameters
x: numberThe x component of the quaternion.
- y: numberThe y component of the quaternion.
- z: numberThe z component of the quaternion.
- w: numberThe w component of the quaternion.

#### Returns Quat
Self for chaining.

#### Example

`const q = new pc.Quat();q.set(1, 0, 0, 0);// Outputs 1, 0, 0, 0console.log("The result of the quaternion set is: " + q.toString());`Copy

### setFromAxisAngle
- setFromAxisAngle(axis: Vec3, angle: number): QuatSets a quaternion from an angular rotation around an axis.

#### Parameters
axis: Vec3World space axis around which to rotate. Should be normalized.
- angle: numberAngle to rotate around the given axis in degrees.

#### Returns Quat
Self for chaining.

#### Example

`const q = new pc.Quat();q.setFromAxisAngle(pc.Vec3.UP, 90);`Copy

### setFromDirections
- setFromDirections(from: Vec3, to: Vec3): QuatSet the quaternion that represents the shortest rotation from one direction to another.

#### Parameters
from: Vec3The direction to rotate from. It should be normalized.
- to: Vec3The direction to rotate to. It should be normalized.

#### Returns Quat
Self for chaining.

#### Example

`const q = new pc.Quat();const from = new pc.Vec3(0, 0, 1);const to = new pc.Vec3(0, 1, 0);q.setFromDirections(from, to);`Copy

### setFromEulerAngles
- setFromEulerAngles(ex: number | Vec3, ey?: number, ez?: number): QuatSets this quaternion to represent a rotation specified by Euler angles in degrees.
The rotation is applied using an **intrinsic XYZ** order: first around the X-axis, then
around the newly transformed Y-axis, and finally around the resulting Z-axis.

#### Parameters
ex: number | Vec3The angle to rotate around the X-axis in degrees, or a Vec3
object containing the X, Y, and Z angles in degrees in its respective components (`ex.x`,
`ex.y`, `ex.z`).
- `Optional`ey: numberThe angle to rotate around the Y-axis in degrees. This parameter is
only used if `ex` is provided as a number.
- `Optional`ez: numberThe angle to rotate around the Z-axis in degrees. This parameter is
only used if `ex` is provided as a number.

#### Returns Quat
The quaternion itself (this), now representing the orientation from the
specified XYZ Euler angles. Allows for method chaining.

#### Example

`// Create a quaternion from 3 individual Euler angles (interpreted as X, Y, Z order)const q1 = new pc.Quat();q1.setFromEulerAngles(45, 90, 180); // 45 deg around X, then 90 deg around Y', then 180 deg around Z''console.log("From numbers:", q1.toString());`Copy

#### Example
`// Create the same quaternion from a Vec3 containing the angles (X, Y, Z)const anglesVec = new pc.Vec3(45, 90, 180);const q2 = new pc.Quat();q2.setFromEulerAngles(anglesVec);console.log("From Vec3:", q2.toString()); // Should match q1`Copy

### setFromMat4
- setFromMat4(m: Mat4): QuatConverts the specified 4x4 matrix to a quaternion. Note that since a quaternion is purely a
representation for orientation, only the rotational part of the matrix is used.

#### Parameters
m: Mat4The 4x4 matrix to convert.

#### Returns Quat
Self for chaining.

#### Example

`// Create a 4x4 rotation matrix of 180 degrees around the y-axisconst rot = new pc.Mat4().setFromAxisAngle(pc.Vec3.UP, 180);// Convert to a quaternionconst q = new pc.Quat().setFromMat4(rot);`Copy

### slerp
- slerp(lhs: Quat, rhs: Quat, alpha: number): QuatPerforms a spherical interpolation between two quaternions. The result of the interpolation
is written to the quaternion calling the function.

#### Parameters
lhs: QuatThe quaternion to interpolate from.
- rhs: QuatThe quaternion to interpolate to.
- alpha: numberThe value controlling the interpolation in relation to the two input
quaternions. The value is in the range 0 to 1, 0 generating q1, 1 generating q2 and anything
in between generating a spherical interpolation between the two.

#### Returns Quat
Self for chaining.

#### Example

`const q1 = new pc.Quat(-0.11, -0.15, -0.46, 0.87);const q2 = new pc.Quat(-0.21, -0.21, -0.67, 0.68);const result = new pc.Quat();result.slerp(q1, q2, 0);   // Return q1result.slerp(q1, q2, 0.5); // Return the midpoint interpolantresult.slerp(q1, q2, 1);   // Return q2`Copy

### toArray
- toArray(arr?: number[], offset?: number): number[]
#### Parameters
`Optional`arr: number[]The array to populate with the quaternion's number
components. If not specified, a new array is created.
- `Optional`offset: numberThe zero-based index at which to start copying elements to the
array. Default is 0.

#### Returns number[]
The quaternion as an array.

- toArray(arr: ArrayBufferView, offset?: number): ArrayBufferView
#### Parameters
arr: ArrayBufferViewThe array to populate with the quaternion's number
components. If not specified, a new array is created.
- `Optional`offset: numberThe zero-based index at which to start copying elements to the
array. Default is 0.

#### Returns ArrayBufferView

The quaternion as an array.

### toString
- toString(): stringConverts the quaternion to string form.

#### Returns string
The quaternion in string form.

#### Example
`const q = new pc.Quat(0, 0, 0, 1);// Outputs [0, 0, 0, 1]console.log(q.toString());`Copy

### transformVector
- transformVector(vec: Vec3, res?: Vec3): Vec3Transforms a 3-dimensional vector by the specified quaternion.

#### Parameters
vec: Vec3The 3-dimensional vector to be transformed.
- `Optional`res: Vec3 = ...An optional 3-dimensional vector to receive the result of the transformation.

#### Returns Vec3

The transformed vector (res if specified, otherwise a new Vec3).

#### Example
`// Create a 3-dimensional vectorconst v = new pc.Vec3(1, 2, 3);// Create a quaternion rotationconst q = new pc.Quat().setFromEulerAngles(10, 20, 30);const tv = q.transformVector(v);`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorPropertieswxyzIDENTITYZEROMethodsclonecopydotequalsequalsApproxfromArraygetAxisAnglegetEulerAnglesinvertlengthlengthSqlerpmulmul2mulScalarnormalizesetsetFromAxisAnglesetFromDirectionssetFromEulerAnglessetFromMat4slerptoArraytoStringtransformVector