# Mat4

Source: https://api.playcanvas.com/engine/classes/Mat4.html

- Mat4

# Class Mat4

A 4x4 matrix. Mat4 is commonly used to represent world, view and projection transformations in
3D graphics, combining rotation, translation and scale into a single matrix.

##### Index

### Constructors
constructor

### Properties
data
IDENTITY
ZERO

### Methods
add
add2
clone
copy
equals
getEulerAngles
getScale
getTranslation
getX
getY
getZ
invert
isIdentity
mul
mul2
mulAffine2
set
setFromAxisAngle
setFromEulerAngles
setIdentity
setLookAt
setOrtho
setPerspective
setReflection
setTRS
toString
transformPoint
transformVec4
transformVector
transpose

## Constructors

### constructor
- new Mat4(): Mat4Create a new Mat4 instance. It is initialized to the identity matrix.

#### Returns Mat4

## Properties

### data
data: Float32Array<ArrayBufferLike> = ...
Matrix elements in the form of a flat array.

### Static ReadonlyIDENTITY
IDENTITY: Mat4 = ...
A constant matrix set to the identity.

### Static ReadonlyZERO
ZERO: Mat4 = ...
A constant matrix with all elements set to 0.

## Methods

### add
- add(rhs: Mat4): Mat4Adds the specified 4x4 matrix to the current instance.

#### Parameters
rhs: Mat4The 4x4 matrix used as the second operand of the addition.

#### Returns Mat4

Self for chaining.

#### Example

`const m = new pc.Mat4();m.add(pc.Mat4.ONE);console.log("The result of the addition is: " + m.toString());`Copy

### add2
- add2(lhs: Mat4, rhs: Mat4): Mat4Adds the specified 4x4 matrices together and stores the result in the current instance.

#### Parameters
lhs: Mat4The 4x4 matrix used as the first operand of the addition.
- rhs: Mat4The 4x4 matrix used as the second operand of the addition.

#### Returns Mat4
Self for chaining.

#### Example

`const m = new pc.Mat4();m.add2(pc.Mat4.IDENTITY, pc.Mat4.ONE);console.log("The result of the addition is: " + m.toString());`Copy

### clone
- clone(): Mat4Creates a duplicate of the specified matrix.

#### Returns Mat4
A duplicate matrix.

#### Example
`const src = new pc.Mat4().setFromEulerAngles(10, 20, 30);const dst = src.clone();console.log("The two matrices are " + (src.equals(dst) ? "equal" : "different"));`Copy

### copy
- copy(rhs: Mat4): Mat4Copies the contents of a source 4x4 matrix to a destination 4x4 matrix.

#### Parameters
rhs: Mat4A 4x4 matrix to be copied.

#### Returns Mat4
Self for chaining.

#### Example

`const src = new pc.Mat4().setFromEulerAngles(10, 20, 30);const dst = new pc.Mat4();dst.copy(src);console.log("The two matrices are " + (src.equals(dst) ? "equal" : "different"));`Copy

### equals
- equals(rhs: Mat4): booleanReports whether two matrices are equal.

#### Parameters
rhs: Mat4The other matrix.

#### Returns boolean
True if the matrices are equal and false otherwise.

#### Example

`const a = new pc.Mat4().setFromEulerAngles(10, 20, 30);const b = new pc.Mat4();console.log("The two matrices are " + (a.equals(b) ? "equal" : "different"));`Copy

### getEulerAngles
- getEulerAngles(eulers?: Vec3): Vec3Extracts the Euler angles equivalent to the rotational portion of the specified matrix. The
returned Euler angles are in **intrinsic XYZ** order and in degrees.

#### Parameters
`Optional`eulers: Vec3 = ...A 3-d vector to receive the Euler angles.

#### Returns Vec3
A 3-d vector containing the Euler angles.

#### Example

`// Create a 4x4 rotation matrix of 45 degrees around the y-axisconst m = new pc.Mat4().setFromAxisAngle(pc.Vec3.UP, 45);const eulers = m.getEulerAngles();`Copy

### getScale
- getScale(scale?: Vec3): Vec3Extracts the scale component from the specified 4x4 matrix.

#### Parameters
`Optional`scale: Vec3 = ...Vector to receive the scale.

#### Returns Vec3
The scale in X, Y and Z of the specified 4x4 matrix.

#### Example

`// Query the scale componentconst scale = m.getScale();`Copy

### getTranslation
- getTranslation(t?: Vec3): Vec3Extracts the translational component from the specified 4x4 matrix.

#### Parameters
`Optional`t: Vec3 = ...The vector to receive the translation of the matrix.

#### Returns Vec3
The translation of the specified 4x4 matrix.

#### Example

`// Create a 4x4 matrixconst m = new pc.Mat4();// Query the translation componentconst t = new pc.Vec3();m.getTranslation(t);`Copy

### getX
- getX(x?: Vec3): Vec3Extracts the x-axis from the specified 4x4 matrix.

#### Parameters
`Optional`x: Vec3 = ...The vector to receive the x axis of the matrix.

#### Returns Vec3
The x-axis of the specified 4x4 matrix.

#### Example

`// Create a 4x4 matrixconst m = new pc.Mat4();// Query the x-axis componentconst x = new pc.Vec3();m.getX(x);`Copy

### getY
- getY(y?: Vec3): Vec3Extracts the y-axis from the specified 4x4 matrix.

#### Parameters
`Optional`y: Vec3 = ...The vector to receive the y axis of the matrix.

#### Returns Vec3
The y-axis of the specified 4x4 matrix.

#### Example

`// Create a 4x4 matrixconst m = new pc.Mat4();// Query the y-axis componentconst y = new pc.Vec3();m.getY(y);`Copy

### getZ
- getZ(z?: Vec3): Vec3Extracts the z-axis from the specified 4x4 matrix.

#### Parameters
`Optional`z: Vec3 = ...The vector to receive the z axis of the matrix.

#### Returns Vec3
The z-axis of the specified 4x4 matrix.

#### Example

`// Create a 4x4 matrixconst m = new pc.Mat4();// Query the z-axis componentconst z = new pc.Vec3();m.getZ(z);`Copy

### invert
- invert(src?: Mat4): Mat4Sets the matrix to the inverse of a source matrix.

#### Parameters
`Optional`src: Mat4 = ...The matrix to invert. If not set, the matrix is inverted in-place.

#### Returns Mat4
Self for chaining.

#### Example

`// Create a 4x4 rotation matrix of 180 degrees around the y-axisconst rot = new pc.Mat4().setFromAxisAngle(pc.Vec3.UP, 180);// Invert in placerot.invert();`Copy

### isIdentity
- isIdentity(): booleanReports whether the specified matrix is the identity matrix.

#### Returns boolean
True if the matrix is identity and false otherwise.

#### Example
`const m = new pc.Mat4();console.log("The matrix is " + (m.isIdentity() ? "identity" : "not identity"));`Copy

### mul
- mul(rhs: Mat4): Mat4Multiplies the current instance by the specified 4x4 matrix.

#### Parameters
rhs: Mat4The 4x4 matrix used as the second multiplicand of the operation.

#### Returns Mat4
Self for chaining.

#### Example

`const a = new pc.Mat4().setFromEulerAngles(10, 20, 30);const b = new pc.Mat4().setFromAxisAngle(pc.Vec3.UP, 180);// a = a * ba.mul(b);console.log("The result of the multiplication is: " + a.toString());`Copy

### mul2
- mul2(lhs: Mat4, rhs: Mat4): Mat4Multiplies the specified 4x4 matrices together and stores the result in the current
instance.

#### Parameters
lhs: Mat4The 4x4 matrix used as the first multiplicand of the operation.
- rhs: Mat4The 4x4 matrix used as the second multiplicand of the operation.

#### Returns Mat4
Self for chaining.

#### Example

`const a = new pc.Mat4().setFromEulerAngles(10, 20, 30);const b = new pc.Mat4().setFromAxisAngle(pc.Vec3.UP, 180);const r = new pc.Mat4();// r = a * br.mul2(a, b);console.log("The result of the multiplication is: " + r.toString());`Copy

### mulAffine2
- mulAffine2(lhs: Mat4, rhs: Mat4): Mat4Multiplies the specified 4x4 matrices together and stores the result in the current
instance. This function assumes the matrices are affine transformation matrices, where the
upper left 3x3 elements are a rotation matrix, and the bottom left 3 elements are
translation. The rightmost column is assumed to be [0, 0, 0, 1]. The parameters are not
verified to be in the expected format. This function is faster than general
Mat4#mul2.

#### Parameters
lhs: Mat4The affine transformation 4x4 matrix used as the first multiplicand of
the operation.
- rhs: Mat4The affine transformation 4x4 matrix used as the second multiplicand of
the operation.

#### Returns Mat4
Self for chaining.

#### Example

`const a = new pc.Mat4().setFromEulerAngles(10, 20, 30);const b = new pc.Mat4().setFromAxisAngle(pc.Vec3.UP, 180);const r = new pc.Mat4();// r = a * b (optimized for affine transforms)r.mulAffine2(a, b);`Copy

### set
- set(src: number[]): Mat4Sets matrix data from an array.

#### Parameters
src: number[]Source array. Must have 16 values.

#### Returns Mat4
Self for chaining.

#### Example

`const m = new pc.Mat4();m.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 10, 20, 30, 1]);`Copy

### setFromAxisAngle
- setFromAxisAngle(axis: Vec3, angle: number): Mat4Sets the specified matrix to a rotation matrix equivalent to a rotation around an axis. The
axis must be normalized (unit length) and the angle must be specified in degrees.

#### Parameters
axis: Vec3The normalized axis vector around which to rotate.
- angle: numberThe angle of rotation in degrees.

#### Returns Mat4
Self for chaining.

#### Example

`// Create a 4x4 rotation matrixconst rm = new pc.Mat4().setFromAxisAngle(pc.Vec3.UP, 90);`Copy

### setFromEulerAngles
- setFromEulerAngles(ex: number, ey: number, ez: number): Mat4Sets the specified matrix to a rotation matrix defined by Euler angles. The rotation is
applied using an **intrinsic XYZ** order: first around the X-axis, then around the newly
transformed Y-axis, and finally around the resulting Z-axis. Angles are specified in
degrees.

#### Parameters
ex: numberAngle to rotate around X axis in degrees.
- ey: numberAngle to rotate around Y axis in degrees.
- ez: numberAngle to rotate around Z axis in degrees.

#### Returns Mat4
Self for chaining.

#### Example

`const m = new pc.Mat4();m.setFromEulerAngles(45, 90, 180);`Copy

### setIdentity
- setIdentity(): Mat4Sets the specified matrix to the identity matrix.

#### Returns Mat4
Self for chaining.

#### Example
`m.setIdentity();console.log("The matrix is " + (m.isIdentity() ? "identity" : "not identity"));`Copy

### setLookAt
- setLookAt(position: Vec3, target: Vec3, up: Vec3): Mat4Sets the specified matrix to a viewing matrix derived from an eye point, a target point and
an up vector. The matrix maps the target point to the negative z-axis and the eye point to
the origin, so that when you use a typical projection matrix, the center of the scene maps
to the center of the viewport. Similarly, the direction described by the up vector projected
onto the viewing plane is mapped to the positive y-axis so that it points upward in the
viewport. The up vector must not be parallel to the line of sight from the eye to the
reference point.

#### Parameters
position: Vec33-d vector holding view position.
- target: Vec33-d vector holding reference point.
- up: Vec33-d vector holding the up direction.

#### Returns Mat4
Self for chaining.

#### Example

`const position = new pc.Vec3(10, 10, 10);const target = new pc.Vec3(0, 0, 0);const up = new pc.Vec3(0, 1, 0);const m = new pc.Mat4().setLookAt(position, target, up);`Copy

### setOrtho
- setOrtho(    left: number,    right: number,    bottom: number,    top: number,    near: number,    far: number,): Mat4Sets the specified matrix to an orthographic projection matrix. The function's parameters
define the shape of a cuboid-shaped frustum.

#### Parameters
left: numberThe x-coordinate for the left edge of the camera's projection plane
in eye space.
- right: numberThe x-coordinate for the right edge of the camera's projection plane
in eye space.
- bottom: numberThe y-coordinate for the bottom edge of the camera's projection
plane in eye space.
- top: numberThe y-coordinate for the top edge of the camera's projection plane in
eye space.
- near: numberThe near clip plane in eye coordinates.
- far: numberThe far clip plane in eye coordinates.

#### Returns Mat4
Self for chaining.

#### Example

`// Create a 4x4 orthographic projection matrixconst ortho = new pc.Mat4().setOrtho(-2, 2, -2, 2, 1, 1000);`Copy

### setPerspective
- setPerspective(    fov: number,    aspect: number,    znear: number,    zfar: number,    fovIsHorizontal?: boolean,): Mat4Sets the specified matrix to a perspective projection matrix. The function's parameters
define the shape of a frustum.

#### Parameters
fov: numberThe frustum's field of view in degrees. The fovIsHorizontal parameter
controls whether this is a vertical or horizontal field of view. By default, it's a vertical
field of view.
- aspect: numberThe aspect ratio of the frustum's projection plane
(width / height).
- znear: numberThe near clip plane in eye coordinates.
- zfar: numberThe far clip plane in eye coordinates.
- `Optional`fovIsHorizontal: booleanSet to true to treat the fov as horizontal (x-axis) and
false for vertical (y-axis). Defaults to false.

#### Returns Mat4
Self for chaining.

#### Example

`// Create a 4x4 perspective projection matrixconst persp = new pc.Mat4().setPerspective(45, 16 / 9, 1, 1000);`Copy

### setReflection
- setReflection(normal: Vec3, distance: number): Mat4Sets the matrix to a reflection matrix, which can be used as a mirror transformation by the
plane.

#### Parameters
normal: Vec3The normal of the plane to reflect by.
- distance: numberThe distance of plane to reflect by.

#### Returns Mat4
Self for chaining.

#### Example

`// Create a reflection matrix for a horizontal plane at y=0const reflection = new pc.Mat4().setReflection(pc.Vec3.UP, 0);`Copy

### setTRS
- setTRS(t: Vec3, r: Quat, s: Vec3): Mat4Sets the specified matrix to the concatenation of a translation, a quaternion rotation and a
scale.

#### Parameters
t: Vec3A 3-d vector translation.
- r: QuatA quaternion rotation.
- s: Vec3A 3-d vector scale.

#### Returns Mat4
Self for chaining.

#### Example

`const t = new pc.Vec3(10, 20, 30);const r = new pc.Quat();const s = new pc.Vec3(2, 2, 2);const m = new pc.Mat4();m.setTRS(t, r, s);`Copy

### toString
- toString(): stringConverts the specified matrix to string form.

#### Returns string
The matrix in string form.

#### Example
`const m = new pc.Mat4();// Outputs [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]console.log(m.toString());`Copy

### transformPoint
- transformPoint(vec: Vec3, res?: Vec3): Vec3Transforms a 3-dimensional point by a 4x4 matrix.

#### Parameters
vec: Vec3The 3-dimensional point to be transformed.
- `Optional`res: Vec3 = ...An optional 3-dimensional point to receive the result of the
transformation.

#### Returns Vec3
The input point v transformed by the current instance.

#### Example

`// Create a 3-dimensional pointconst v = new pc.Vec3(1, 2, 3);// Create a 4x4 rotation matrixconst m = new pc.Mat4().setFromEulerAngles(10, 20, 30);const tv = m.transformPoint(v);`Copy

### transformVec4
- transformVec4(vec: Vec4, res?: Vec4): Vec4Transforms a 4-dimensional vector by a 4x4 matrix.

#### Parameters
vec: Vec4The 4-dimensional vector to be transformed.
- `Optional`res: Vec4 = ...An optional 4-dimensional vector to receive the result of the
transformation.

#### Returns Vec4
The input vector v transformed by the current instance.

#### Example

`// Create an input 4-dimensional vectorconst v = new pc.Vec4(1, 2, 3, 4);// Create an output 4-dimensional vectorconst result = new pc.Vec4();// Create a 4x4 rotation matrixconst m = new pc.Mat4().setFromEulerAngles(10, 20, 30);m.transformVec4(v, result);`Copy

### transformVector
- transformVector(vec: Vec3, res?: Vec3): Vec3Transforms a 3-dimensional vector by a 4x4 matrix.

#### Parameters
vec: Vec3The 3-dimensional vector to be transformed.
- `Optional`res: Vec3 = ...An optional 3-dimensional vector to receive the result of the
transformation.

#### Returns Vec3
The input vector v transformed by the current instance.

#### Example

`// Create a 3-dimensional vectorconst v = new pc.Vec3(1, 2, 3);// Create a 4x4 rotation matrixconst m = new pc.Mat4().setFromEulerAngles(10, 20, 30);const tv = m.transformVector(v);`Copy

### transpose
- transpose(src?: Mat4): Mat4Sets the matrix to the transpose of a source matrix.

#### Parameters
`Optional`src: Mat4 = ...The matrix to transpose. If not set, the matrix is transposed in-place.

#### Returns Mat4
Self for chaining.

#### Example
`const m = new pc.Mat4();// Transpose in placem.transpose();`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorPropertiesdataIDENTITYZEROMethodsaddadd2clonecopyequalsgetEulerAnglesgetScalegetTranslationgetXgetYgetZinvertisIdentitymulmul2mulAffine2setsetFromAxisAnglesetFromEulerAnglessetIdentitysetLookAtsetOrthosetPerspectivesetReflectionsetTRStoStringtransformPointtransformVec4transformVectortranspose