# Vec3

Source: https://api.playcanvas.com/engine/classes/Vec3.html

- Vec3

# Class Vec3

A 3-dimensional vector. Vec3 is commonly used to represent 3D positions, directions, Euler
angles or scales.

##### Index

### Constructors
constructor

### Properties
x
y
z
BACK
DOWN
FORWARD
HALF
LEFT
ONE
RIGHT
UP
ZERO

### Methods
add
add2
addScalar
addScaled
ceil
clone
copy
cross
distance
div
div2
divScalar
dot
equals
equalsApprox
floor
fromArray
length
lengthSq
lerp
max
min
mul
mul2
mulScalar
normalize
project
round
set
sub
sub2
subScalar
toArray
toString

## Constructors

### constructor
- new Vec3(x?: number, y?: number, z?: number): Vec3Creates a new Vec3 instance.

#### Parameters
`Optional`x: numberThe x value. Defaults to 0.
- `Optional`y: numberThe y value. Defaults to 0.
- `Optional`z: numberThe z value. Defaults to 0.

#### Returns Vec3

#### Example

`const v1 = new pc.Vec3(); // defaults to 0, 0, 0const v2 = new pc.Vec3(1, 2, 3);`Copy

- new Vec3(arr: number[]): Vec3Creates a new Vec3 instance.

#### Parameters
arr: number[]The array to set the vector values from.

#### Returns Vec3

#### Example
`const v = new pc.Vec3([1, 2, 3]);`Copy

## Properties

### x
x: numberThe first component of the vector.

### y
y: number
The second component of the vector.

### z
z: number
The third component of the vector.

### Static ReadonlyBACK
BACK: Vec3 = ...
A constant vector set to [0, 0, 1].

### Static ReadonlyDOWN
DOWN: Vec3 = ...
A constant vector set to [0, -1, 0].

### Static ReadonlyFORWARD
FORWARD: Vec3 = ...
A constant vector set to [0, 0, -1].

### Static ReadonlyHALF
HALF: Vec3 = ...
A constant vector set to [0.5, 0.5, 0.5].

### Static ReadonlyLEFT
LEFT: Vec3 = ...
A constant vector set to [-1, 0, 0].

### Static ReadonlyONE
ONE: Vec3 = ...
A constant vector set to [1, 1, 1].

### Static ReadonlyRIGHT
RIGHT: Vec3 = ...
A constant vector set to [1, 0, 0].

### Static ReadonlyUP
UP: Vec3 = ...
A constant vector set to [0, 1, 0].

### Static ReadonlyZERO
ZERO: Vec3 = ...
A constant vector set to [0, 0, 0].

## Methods

### add
- add(rhs: Vec3): Vec3Adds a 3-dimensional vector to another in place.

#### Parameters
rhs: Vec3The vector to add to the specified vector.

#### Returns Vec3

Self for chaining.

#### Example

`const a = new pc.Vec3(10, 10, 10);const b = new pc.Vec3(20, 20, 20);a.add(b);// Outputs [30, 30, 30]console.log("The result of the addition is: " + a.toString());`Copy

### add2
- add2(lhs: Vec3, rhs: Vec3): Vec3Adds two 3-dimensional vectors together and returns the result.

#### Parameters
lhs: Vec3The first vector operand for the addition.
- rhs: Vec3The second vector operand for the addition.

#### Returns Vec3
Self for chaining.

#### Example

`const a = new pc.Vec3(10, 10, 10);const b = new pc.Vec3(20, 20, 20);const r = new pc.Vec3();r.add2(a, b);// Outputs [30, 30, 30]console.log("The result of the addition is: " + r.toString());`Copy

### addScalar
- addScalar(scalar: number): Vec3Adds a number to each element of a vector.

#### Parameters
scalar: numberThe number to add.

#### Returns Vec3
Self for chaining.

#### Example

`const vec = new pc.Vec3(3, 4, 5);vec.addScalar(2);// Outputs [5, 6, 7]console.log("The result of the addition is: " + vec.toString());`Copy

### addScaled
- addScaled(rhs: Vec3, scalar: number): Vec3Adds a 3-dimensional vector scaled by scalar value. Does not modify the vector being added.

#### Parameters
rhs: Vec3The vector to add to the specified vector.
- scalar: numberThe number to multiply the added vector with.

#### Returns Vec3
Self for chaining.

#### Example

`const vec = new pc.Vec3(1, 2, 3);vec.addScaled(pc.Vec3.UP, 2);// Outputs [1, 4, 3]console.log("The result of the addition is: " + vec.toString());`Copy

### ceil
- ceil(src?: Vec3): Vec3Each element is rounded up to the next largest integer.

#### Parameters
`Optional`src: Vec3 = ...The vector to ceil. If not set, the operation is done in place.

#### Returns Vec3
Self for chaining.

#### Example

`const v = new pc.Vec3(1.2, 3.1, 5.9);v.ceil();// v is now [2, 4, 6]`Copy

### clone
- clone(): Vec3Returns an identical copy of the specified 3-dimensional vector.

#### Returns Vec3
A 3-dimensional vector containing the result of the cloning.

#### Example
`const v = new pc.Vec3(10, 20, 30);const vclone = v.clone();console.log("The result of the cloning is: " + vclone.toString());`Copy

### copy
- copy(rhs: Vec3): Vec3Copies the contents of a source 3-dimensional vector to a destination 3-dimensional vector.

#### Parameters
rhs: Vec3A vector to copy to the specified vector.

#### Returns Vec3
Self for chaining.

#### Example

`const src = new pc.Vec3(10, 20, 30);const dst = new pc.Vec3();dst.copy(src);console.log("The two vectors are " + (dst.equals(src) ? "equal" : "different"));`Copy

### cross
- cross(lhs: Vec3, rhs: Vec3): Vec3Returns the result of a cross product operation performed on the two specified 3-dimensional
vectors.

#### Parameters
lhs: Vec3The first 3-dimensional vector operand of the cross product.
- rhs: Vec3The second 3-dimensional vector operand of the cross product.

#### Returns Vec3
Self for chaining.

#### Example

`const back = new pc.Vec3().cross(pc.Vec3.RIGHT, pc.Vec3.UP);// Prints the Z axis (i.e. [0, 0, 1])console.log("The result of the cross product is: " + back.toString());`Copy

### distance
- distance(rhs: Vec3): numberReturns the distance between the two specified 3-dimensional vectors.

#### Parameters
rhs: Vec3The second 3-dimensional vector to test.

#### Returns number
The distance between the two vectors.

#### Example

`const v1 = new pc.Vec3(5, 10, 20);const v2 = new pc.Vec3(10, 20, 40);const d = v1.distance(v2);console.log("The distance between v1 and v2 is: " + d);`Copy

### div
- div(rhs: Vec3): Vec3Divides a 3-dimensional vector by another in place.

#### Parameters
rhs: Vec3The vector to divide the specified vector by.

#### Returns Vec3
Self for chaining.

#### Example

`const a = new pc.Vec3(4, 9, 16);const b = new pc.Vec3(2, 3, 4);a.div(b);// Outputs [2, 3, 4]console.log("The result of the division is: " + a.toString());`Copy

### div2
- div2(lhs: Vec3, rhs: Vec3): Vec3Divides one 3-dimensional vector by another and writes the result to the specified vector.

#### Parameters
lhs: Vec3The dividend vector (the vector being divided).
- rhs: Vec3The divisor vector (the vector dividing the dividend).

#### Returns Vec3
Self for chaining.

#### Example

`const a = new pc.Vec3(4, 9, 16);const b = new pc.Vec3(2, 3, 4);const r = new pc.Vec3();r.div2(a, b);// Outputs [2, 3, 4]console.log("The result of the division is: " + r.toString());`Copy

### divScalar
- divScalar(scalar: number): Vec3Divides each element of a vector by a number.

#### Parameters
scalar: numberThe number to divide by.

#### Returns Vec3
Self for chaining.

#### Example

`const vec = new pc.Vec3(3, 6, 9);vec.divScalar(3);// Outputs [1, 2, 3]console.log("The result of the division is: " + vec.toString());`Copy

### dot
- dot(rhs: Vec3): numberReturns the result of a dot product operation performed on the two specified 3-dimensional
vectors.

#### Parameters
rhs: Vec3The second 3-dimensional vector operand of the dot product.

#### Returns number
The result of the dot product operation.

#### Example

`const v1 = new pc.Vec3(5, 10, 20);const v2 = new pc.Vec3(10, 20, 40);const v1dotv2 = v1.dot(v2);console.log("The result of the dot product is: " + v1dotv2);`Copy

### equals
- equals(rhs: Vec3): booleanReports whether two vectors are equal.

#### Parameters
rhs: Vec3The vector to compare to the specified vector.

#### Returns boolean
True if the vectors are equal and false otherwise.

#### Example

`const a = new pc.Vec3(1, 2, 3);const b = new pc.Vec3(4, 5, 6);console.log("The two vectors are " + (a.equals(b) ? "equal" : "different"));`Copy

### equalsApprox
- equalsApprox(rhs: Vec3, epsilon?: number): booleanReports whether two vectors are equal using an absolute error tolerance.

#### Parameters
rhs: Vec3The vector to be compared against.
- `Optional`epsilon: number = 1e-6The maximum difference between each component of the two
vectors. Defaults to 1e-6.

#### Returns boolean
True if the vectors are equal and false otherwise.

#### Example

`const a = new pc.Vec3();const b = new pc.Vec3();console.log("The two vectors are approximately " + (a.equalsApprox(b, 1e-9) ? "equal" : "different"));`Copy

### floor
- floor(src?: Vec3): Vec3Each element is set to the largest integer less than or equal to its value.

#### Parameters
`Optional`src: Vec3 = ...The vector to floor. If not set, the operation is done in place.

#### Returns Vec3
Self for chaining.

#### Example

`const v = new pc.Vec3(1.2, 3.9, 5.5);v.floor();// v is now [1, 3, 5]`Copy

### fromArray
- fromArray(    arr: number[] | ArrayBufferView<ArrayBufferLike>,    offset?: number,): Vec3Set the values of the vector from an array.

#### Parameters
arr: number[] | ArrayBufferView<ArrayBufferLike>The array to set the vector values from.
- `Optional`offset: number = 0The zero-based index at which to start copying elements from the
array. Default is 0.

#### Returns Vec3
Self for chaining.

#### Example

`const v = new pc.Vec3();v.fromArray([20, 10, 5]);// v is set to [20, 10, 5]`Copy

### length
- length(): numberReturns the magnitude of the specified 3-dimensional vector.

#### Returns number
The magnitude of the specified 3-dimensional vector.

#### Example
`const vec = new pc.Vec3(3, 4, 0);const len = vec.length();// Outputs 5console.log("The length of the vector is: " + len);`Copy

### lengthSq
- lengthSq(): numberReturns the magnitude squared of the specified 3-dimensional vector.

#### Returns number
The magnitude squared of the specified 3-dimensional vector.

#### Example
`const vec = new pc.Vec3(3, 4, 0);const len = vec.lengthSq();// Outputs 25console.log("The length squared of the vector is: " + len);`Copy

### lerp
- lerp(lhs: Vec3, rhs: Vec3, alpha: number): Vec3Returns the result of a linear interpolation between two specified 3-dimensional vectors.

#### Parameters
lhs: Vec3The 3-dimensional vector to interpolate from.
- rhs: Vec3The 3-dimensional vector to interpolate to.
- alpha: numberThe value controlling the point of interpolation. Between 0 and 1,
the linear interpolant will occur on a straight line between lhs and rhs. Outside of this
range, the linear interpolant will occur on a ray extrapolated from this line.

#### Returns Vec3
Self for chaining.

#### Example

`const a = new pc.Vec3(0, 0, 0);const b = new pc.Vec3(10, 10, 10);const r = new pc.Vec3();r.lerp(a, b, 0);   // r is equal to ar.lerp(a, b, 0.5); // r is 5, 5, 5r.lerp(a, b, 1);   // r is equal to b`Copy

### max
- max(rhs: Vec3): Vec3Each element is assigned a value from rhs parameter if it is larger.

#### Parameters
rhs: Vec3The 3-dimensional vector used as the source of elements to compare to.

#### Returns Vec3
Self for chaining.

#### Example

`const a = new pc.Vec3(5, 1, 7);const b = new pc.Vec3(2, 8, 3);a.max(b);// a is now [5, 8, 7]`Copy

### min
- min(rhs: Vec3): Vec3Each element is assigned a value from rhs parameter if it is smaller.

#### Parameters
rhs: Vec3The 3-dimensional vector used as the source of elements to compare to.

#### Returns Vec3
Self for chaining.

#### Example

`const a = new pc.Vec3(5, 1, 7);const b = new pc.Vec3(2, 8, 3);a.min(b);// a is now [2, 1, 3]`Copy

### mul
- mul(rhs: Vec3): Vec3Multiplies a 3-dimensional vector to another in place.

#### Parameters
rhs: Vec3The 3-dimensional vector used as the second multiplicand of the operation.

#### Returns Vec3
Self for chaining.

#### Example

`const a = new pc.Vec3(2, 3, 4);const b = new pc.Vec3(4, 5, 6);a.mul(b);// Outputs [8, 15, 24]console.log("The result of the multiplication is: " + a.toString());`Copy

### mul2
- mul2(lhs: Vec3, rhs: Vec3): Vec3Returns the result of multiplying the specified 3-dimensional vectors together.

#### Parameters
lhs: Vec3The 3-dimensional vector used as the first multiplicand of the operation.
- rhs: Vec3The 3-dimensional vector used as the second multiplicand of the operation.

#### Returns Vec3
Self for chaining.

#### Example

`const a = new pc.Vec3(2, 3, 4);const b = new pc.Vec3(4, 5, 6);const r = new pc.Vec3();r.mul2(a, b);// Outputs [8, 15, 24]console.log("The result of the multiplication is: " + r.toString());`Copy

### mulScalar
- mulScalar(scalar: number): Vec3Multiplies each element of a vector by a number.

#### Parameters
scalar: numberThe number to multiply by.

#### Returns Vec3
Self for chaining.

#### Example

`const vec = new pc.Vec3(3, 6, 9);vec.mulScalar(3);// Outputs [9, 18, 27]console.log("The result of the multiplication is: " + vec.toString());`Copy

### normalize
- normalize(src?: Vec3): Vec3Returns this 3-dimensional vector converted to a unit vector in place. If the vector has a
length of zero, the vector's elements will be set to zero.

#### Parameters
`Optional`src: Vec3 = ...The vector to normalize. If not set, the operation is done in place.

#### Returns Vec3
Self for chaining.

#### Example

`const v = new pc.Vec3(25, 0, 0);v.normalize();// Outputs [1, 0, 0]console.log("The result of the vector normalization is: " + v.toString());`Copy

### project
- project(rhs: Vec3): Vec3Projects this 3-dimensional vector onto the specified vector.

#### Parameters
rhs: Vec3The vector onto which the original vector will be projected on.

#### Returns Vec3
Self for chaining.

#### Example

`const v = new pc.Vec3(5, 5, 5);const normal = new pc.Vec3(1, 0, 0);v.project(normal);// Outputs [5, 0, 0]console.log("The result of the vector projection is: " + v.toString());`Copy

### round
- round(src?: Vec3): Vec3Each element is rounded up or down to the nearest integer.

#### Parameters
`Optional`src: Vec3 = ...The vector to round. If not set, the operation is done in place.

#### Returns Vec3
Self for chaining.

#### Example

`const v = new pc.Vec3(1.4, 3.6, 5.5);v.round();// v is now [1, 4, 6]`Copy

### set
- set(x: number, y: number, z: number): Vec3Sets the specified 3-dimensional vector to the supplied numerical values.

#### Parameters
x: numberThe value to set on the first component of the vector.
- y: numberThe value to set on the second component of the vector.
- z: numberThe value to set on the third component of the vector.

#### Returns Vec3
Self for chaining.

#### Example

`const v = new pc.Vec3();v.set(5, 10, 20);// Outputs [5, 10, 20]console.log("The result of the vector set is: " + v.toString());`Copy

### sub
- sub(rhs: Vec3): Vec3Subtracts a 3-dimensional vector from another in place.

#### Parameters
rhs: Vec3The vector to subtract from the specified vector.

#### Returns Vec3
Self for chaining.

#### Example

`const a = new pc.Vec3(10, 10, 10);const b = new pc.Vec3(20, 20, 20);a.sub(b);// Outputs [-10, -10, -10]console.log("The result of the subtraction is: " + a.toString());`Copy

### sub2
- sub2(lhs: Vec3, rhs: Vec3): Vec3Subtracts two 3-dimensional vectors from one another and returns the result.

#### Parameters
lhs: Vec3The first vector operand for the subtraction.
- rhs: Vec3The second vector operand for the subtraction.

#### Returns Vec3
Self for chaining.

#### Example

`const a = new pc.Vec3(10, 10, 10);const b = new pc.Vec3(20, 20, 20);const r = new pc.Vec3();r.sub2(a, b);// Outputs [-10, -10, -10]console.log("The result of the subtraction is: " + r.toString());`Copy

### subScalar
- subScalar(scalar: number): Vec3Subtracts a number from each element of a vector.

#### Parameters
scalar: numberThe number to subtract.

#### Returns Vec3
Self for chaining.

#### Example

`const vec = new pc.Vec3(3, 4, 5);vec.subScalar(2);// Outputs [1, 2, 3]console.log("The result of the subtraction is: " + vec.toString());`Copy

### toArray
- toArray(arr?: number[], offset?: number): number[]
#### Parameters
`Optional`arr: number[]The array to populate with the vector's number
components. If not specified, a new array is created.
- `Optional`offset: numberThe zero-based index at which to start copying elements to the
array. Default is 0.

#### Returns number[]
The vector as an array.

- toArray(arr: ArrayBufferView, offset?: number): ArrayBufferView
#### Parameters
arr: ArrayBufferViewThe array to populate with the vector's number
components. If not specified, a new array is created.
- `Optional`offset: numberThe zero-based index at which to start copying elements to the
array. Default is 0.

#### Returns ArrayBufferView

The vector as an array.

### toString
- toString(): stringConverts the vector to string form.

#### Returns string
The vector in string form.

#### Example
`const v = new pc.Vec3(20, 10, 5);// Outputs [20, 10, 5]console.log(v.toString());`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorPropertiesxyzBACKDOWNFORWARDHALFLEFTONERIGHTUPZEROMethodsaddadd2addScalaraddScaledceilclonecopycrossdistancedivdiv2divScalardotequalsequalsApproxfloorfromArraylengthlengthSqlerpmaxminmulmul2mulScalarnormalizeprojectroundsetsubsub2subScalartoArraytoString