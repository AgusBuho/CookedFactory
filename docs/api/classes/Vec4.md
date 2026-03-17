# Vec4

Source: https://api.playcanvas.com/engine/classes/Vec4.html

- Vec4

# Class Vec4

A 4-dimensional vector. Vec4 is commonly used to represent homogeneous coordinates or shader
uniforms requiring four components.

##### Index

### Constructors
constructor

### Properties
w
x
y
z
HALF
ONE
ZERO

### Methods
add
add2
addScalar
addScaled
ceil
clone
copy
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
round
set
sub
sub2
subScalar
toArray
toString

## Constructors

### constructor
- new Vec4(x?: number, y?: number, z?: number, w?: number): Vec4Creates a new Vec4 instance.

#### Parameters
`Optional`x: numberThe x value. Defaults to 0.
- `Optional`y: numberThe y value. Defaults to 0.
- `Optional`z: numberThe z value. Defaults to 0.
- `Optional`w: numberThe w value. Defaults to 0.

#### Returns Vec4

#### Example

`const v1 = new pc.Vec4(); // defaults to 0, 0, 0, 0const v2 = new pc.Vec4(1, 2, 3, 4);`Copy

- new Vec4(arr: number[]): Vec4Creates a new Vec4 instance.

#### Parameters
arr: number[]The array to set the vector values from.

#### Returns Vec4

#### Example
`const v = new pc.Vec4([1, 2, 3, 4]);`Copy

## Properties

### w
w: numberThe fourth component of the vector.

### x
x: number
The first component of the vector.

### y
y: number
The second component of the vector.

### z
z: number
The third component of the vector.

### Static ReadonlyHALF
HALF: Vec4 = ...
A constant vector set to [0.5, 0.5, 0.5, 0.5].

### Static ReadonlyONE
ONE: Vec4 = ...
A constant vector set to [1, 1, 1, 1].

### Static ReadonlyZERO
ZERO: Vec4 = ...
A constant vector set to [0, 0, 0, 0].

## Methods

### add
- add(rhs: Vec4): Vec4Adds a 4-dimensional vector to another in place.

#### Parameters
rhs: Vec4The vector to add to the specified vector.

#### Returns Vec4

Self for chaining.

#### Example

`const a = new pc.Vec4(10, 10, 10, 10);const b = new pc.Vec4(20, 20, 20, 20);a.add(b);// Outputs [30, 30, 30, 30]console.log("The result of the addition is: " + a.toString());`Copy

### add2
- add2(lhs: Vec4, rhs: Vec4): Vec4Adds two 4-dimensional vectors together and returns the result.

#### Parameters
lhs: Vec4The first vector operand for the addition.
- rhs: Vec4The second vector operand for the addition.

#### Returns Vec4
Self for chaining.

#### Example

`const a = new pc.Vec4(10, 10, 10, 10);const b = new pc.Vec4(20, 20, 20, 20);const r = new pc.Vec4();r.add2(a, b);// Outputs [30, 30, 30, 30]console.log("The result of the addition is: " + r.toString());`Copy

### addScalar
- addScalar(scalar: number): Vec4Adds a number to each element of a vector.

#### Parameters
scalar: numberThe number to add.

#### Returns Vec4
Self for chaining.

#### Example

`const vec = new pc.Vec4(3, 4, 5, 6);vec.addScalar(2);// Outputs [5, 6, 7, 8]console.log("The result of the addition is: " + vec.toString());`Copy

### addScaled
- addScaled(rhs: Vec4, scalar: number): Vec4Adds a 4-dimensional vector scaled by scalar value. Does not modify the vector being added.

#### Parameters
rhs: Vec4The vector to add to the specified vector.
- scalar: numberThe number to multiply the added vector with.

#### Returns Vec4
Self for chaining.

#### Example

`const vec = new pc.Vec4(1, 2, 3, 4);vec.addScaled(pc.Vec4.ONE, 2);// Outputs [3, 4, 5, 6]console.log("The result of the addition is: " + vec.toString());`Copy

### ceil
- ceil(src?: Vec4): Vec4Each element is rounded up to the next largest integer.

#### Parameters
`Optional`src: Vec4 = ...The vector to ceil. If not set, the operation is done in place.

#### Returns Vec4
Self for chaining.

#### Example

`const v = new pc.Vec4(1.2, 3.1, 5.9, 7.4);v.ceil();// v is now [2, 4, 6, 8]`Copy

### clone
- clone(): Vec4Returns an identical copy of the specified 4-dimensional vector.

#### Returns Vec4
A 4-dimensional vector containing the result of the cloning.

#### Example
`const v = new pc.Vec4(10, 20, 30, 40);const vclone = v.clone();console.log("The result of the cloning is: " + vclone.toString());`Copy

### copy
- copy(rhs: Vec4): Vec4Copies the contents of a source 4-dimensional vector to a destination 4-dimensional vector.

#### Parameters
rhs: Vec4A vector to copy to the specified vector.

#### Returns Vec4
Self for chaining.

#### Example

`const src = new pc.Vec4(10, 20, 30, 40);const dst = new pc.Vec4();dst.copy(src);console.log("The two vectors are " + (dst.equals(src) ? "equal" : "different"));`Copy

### div
- div(rhs: Vec4): Vec4Divides a 4-dimensional vector by another in place.

#### Parameters
rhs: Vec4The vector to divide the specified vector by.

#### Returns Vec4
Self for chaining.

#### Example

`const a = new pc.Vec4(4, 9, 16, 25);const b = new pc.Vec4(2, 3, 4, 5);a.div(b);// Outputs [2, 3, 4, 5]console.log("The result of the division is: " + a.toString());`Copy

### div2
- div2(lhs: Vec4, rhs: Vec4): Vec4Divides one 4-dimensional vector by another and writes the result to the specified vector.

#### Parameters
lhs: Vec4The dividend vector (the vector being divided).
- rhs: Vec4The divisor vector (the vector dividing the dividend).

#### Returns Vec4
Self for chaining.

#### Example

`const a = new pc.Vec4(4, 9, 16, 25);const b = new pc.Vec4(2, 3, 4, 5);const r = new pc.Vec4();r.div2(a, b);// Outputs [2, 3, 4, 5]console.log("The result of the division is: " + r.toString());`Copy

### divScalar
- divScalar(scalar: number): Vec4Divides each element of a vector by a number.

#### Parameters
scalar: numberThe number to divide by.

#### Returns Vec4
Self for chaining.

#### Example

`const vec = new pc.Vec4(3, 6, 9, 12);vec.divScalar(3);// Outputs [1, 2, 3, 4]console.log("The result of the division is: " + vec.toString());`Copy

### dot
- dot(rhs: Vec4): numberReturns the result of a dot product operation performed on the two specified 4-dimensional
vectors.

#### Parameters
rhs: Vec4The second 4-dimensional vector operand of the dot product.

#### Returns number
The result of the dot product operation.

#### Example

`const v1 = new pc.Vec4(5, 10, 20, 40);const v2 = new pc.Vec4(10, 20, 40, 80);const v1dotv2 = v1.dot(v2);console.log("The result of the dot product is: " + v1dotv2);`Copy

### equals
- equals(rhs: Vec4): booleanReports whether two vectors are equal.

#### Parameters
rhs: Vec4The vector to compare to the specified vector.

#### Returns boolean
True if the vectors are equal and false otherwise.

#### Example

`const a = new pc.Vec4(1, 2, 3, 4);const b = new pc.Vec4(5, 6, 7, 8);console.log("The two vectors are " + (a.equals(b) ? "equal" : "different"));`Copy

### equalsApprox
- equalsApprox(rhs: Vec4, epsilon?: number): booleanReports whether two vectors are equal using an absolute error tolerance.

#### Parameters
rhs: Vec4The vector to be compared against.
- `Optional`epsilon: number = 1e-6The maximum difference between each component of the two
vectors. Defaults to 1e-6.

#### Returns boolean
True if the vectors are equal and false otherwise.

#### Example

`const a = new pc.Vec4();const b = new pc.Vec4();console.log("The two vectors are approximately " + (a.equalsApprox(b, 1e-9) ? "equal" : "different"));`Copy

### floor
- floor(src?: Vec4): Vec4Each element is set to the largest integer less than or equal to its value.

#### Parameters
`Optional`src: Vec4 = ...The vector to floor. If not set, the operation is done in place.

#### Returns Vec4
Self for chaining.

#### Example

`const v = new pc.Vec4(1.2, 3.9, 5.5, 7.8);v.floor();// v is now [1, 3, 5, 7]`Copy

### fromArray
- fromArray(    arr: number[] | ArrayBufferView<ArrayBufferLike>,    offset?: number,): Vec4Set the values of the vector from an array.

#### Parameters
arr: number[] | ArrayBufferView<ArrayBufferLike>The array to set the vector values from.
- `Optional`offset: number = 0The zero-based index at which to start copying elements from the
array. Default is 0.

#### Returns Vec4
Self for chaining.

#### Example

`const v = new pc.Vec4();v.fromArray([20, 10, 5, 0]);// v is set to [20, 10, 5, 0]`Copy

### length
- length(): numberReturns the magnitude of the specified 4-dimensional vector.

#### Returns number
The magnitude of the specified 4-dimensional vector.

#### Example
`const vec = new pc.Vec4(3, 4, 0, 0);const len = vec.length();// Outputs 5console.log("The length of the vector is: " + len);`Copy

### lengthSq
- lengthSq(): numberReturns the magnitude squared of the specified 4-dimensional vector.

#### Returns number
The magnitude squared of the specified 4-dimensional vector.

#### Example
`const vec = new pc.Vec4(3, 4, 0, 0);const len = vec.lengthSq();// Outputs 25console.log("The length squared of the vector is: " + len);`Copy

### lerp
- lerp(lhs: Vec4, rhs: Vec4, alpha: number): Vec4Returns the result of a linear interpolation between two specified 4-dimensional vectors.

#### Parameters
lhs: Vec4The 4-dimensional vector to interpolate from.
- rhs: Vec4The 4-dimensional vector to interpolate to.
- alpha: numberThe value controlling the point of interpolation. Between 0 and 1,
the linear interpolant will occur on a straight line between lhs and rhs. Outside of this
range, the linear interpolant will occur on a ray extrapolated from this line.

#### Returns Vec4
Self for chaining.

#### Example

`const a = new pc.Vec4(0, 0, 0, 0);const b = new pc.Vec4(10, 10, 10, 10);const r = new pc.Vec4();r.lerp(a, b, 0);   // r is equal to ar.lerp(a, b, 0.5); // r is 5, 5, 5, 5r.lerp(a, b, 1);   // r is equal to b`Copy

### max
- max(rhs: Vec4): Vec4Each element is assigned a value from rhs parameter if it is larger.

#### Parameters
rhs: Vec4The 4-dimensional vector used as the source of elements to compare to.

#### Returns Vec4
Self for chaining.

#### Example

`const a = new pc.Vec4(5, 1, 7, 3);const b = new pc.Vec4(2, 8, 3, 9);a.max(b);// a is now [5, 8, 7, 9]`Copy

### min
- min(rhs: Vec4): Vec4Each element is assigned a value from rhs parameter if it is smaller.

#### Parameters
rhs: Vec4The 4-dimensional vector used as the source of elements to compare to.

#### Returns Vec4
Self for chaining.

#### Example

`const a = new pc.Vec4(5, 1, 7, 3);const b = new pc.Vec4(2, 8, 3, 9);a.min(b);// a is now [2, 1, 3, 3]`Copy

### mul
- mul(rhs: Vec4): Vec4Multiplies a 4-dimensional vector to another in place.

#### Parameters
rhs: Vec4The 4-dimensional vector used as the second multiplicand of the operation.

#### Returns Vec4
Self for chaining.

#### Example

`const a = new pc.Vec4(2, 3, 4, 5);const b = new pc.Vec4(4, 5, 6, 7);a.mul(b);// Outputs 8, 15, 24, 35console.log("The result of the multiplication is: " + a.toString());`Copy

### mul2
- mul2(lhs: Vec4, rhs: Vec4): Vec4Returns the result of multiplying the specified 4-dimensional vectors together.

#### Parameters
lhs: Vec4The 4-dimensional vector used as the first multiplicand of the operation.
- rhs: Vec4The 4-dimensional vector used as the second multiplicand of the operation.

#### Returns Vec4
Self for chaining.

#### Example

`const a = new pc.Vec4(2, 3, 4, 5);const b = new pc.Vec4(4, 5, 6, 7);const r = new pc.Vec4();r.mul2(a, b);// Outputs 8, 15, 24, 35console.log("The result of the multiplication is: " + r.toString());`Copy

### mulScalar
- mulScalar(scalar: number): Vec4Multiplies each element of a vector by a number.

#### Parameters
scalar: numberThe number to multiply by.

#### Returns Vec4
Self for chaining.

#### Example

`const vec = new pc.Vec4(3, 6, 9, 12);vec.mulScalar(3);// Outputs [9, 18, 27, 36]console.log("The result of the multiplication is: " + vec.toString());`Copy

### normalize
- normalize(src?: Vec4): Vec4Returns this 4-dimensional vector converted to a unit vector in place. If the vector has a
length of zero, the vector's elements will be set to zero.

#### Parameters
`Optional`src: Vec4 = ...The vector to normalize. If not set, the operation is done in place.

#### Returns Vec4
Self for chaining.

#### Example

`const v = new pc.Vec4(25, 0, 0, 0);v.normalize();// Outputs 1, 0, 0, 0console.log("The result of the vector normalization is: " + v.toString());`Copy

### round
- round(src?: Vec4): Vec4Each element is rounded up or down to the nearest integer.

#### Parameters
`Optional`src: Vec4 = ...The vector to round. If not set, the operation is done in place.

#### Returns Vec4
Self for chaining.

#### Example

`const v = new pc.Vec4(1.4, 3.6, 5.5, 7.2);v.round();// v is now [1, 4, 6, 7]`Copy

### set
- set(x: number, y: number, z: number, w: number): Vec4Sets the specified 4-dimensional vector to the supplied numerical values.

#### Parameters
x: numberThe value to set on the first component of the vector.
- y: numberThe value to set on the second component of the vector.
- z: numberThe value to set on the third component of the vector.
- w: numberThe value to set on the fourth component of the vector.

#### Returns Vec4
Self for chaining.

#### Example

`const v = new pc.Vec4();v.set(5, 10, 20, 40);// Outputs 5, 10, 20, 40console.log("The result of the vector set is: " + v.toString());`Copy

### sub
- sub(rhs: Vec4): Vec4Subtracts a 4-dimensional vector from another in place.

#### Parameters
rhs: Vec4The vector to subtract from the specified vector.

#### Returns Vec4
Self for chaining.

#### Example

`const a = new pc.Vec4(10, 10, 10, 10);const b = new pc.Vec4(20, 20, 20, 20);a.sub(b);// Outputs [-10, -10, -10, -10]console.log("The result of the subtraction is: " + a.toString());`Copy

### sub2
- sub2(lhs: Vec4, rhs: Vec4): Vec4Subtracts two 4-dimensional vectors from one another and returns the result.

#### Parameters
lhs: Vec4The first vector operand for the subtraction.
- rhs: Vec4The second vector operand for the subtraction.

#### Returns Vec4
Self for chaining.

#### Example

`const a = new pc.Vec4(10, 10, 10, 10);const b = new pc.Vec4(20, 20, 20, 20);const r = new pc.Vec4();r.sub2(a, b);// Outputs [-10, -10, -10, -10]console.log("The result of the subtraction is: " + r.toString());`Copy

### subScalar
- subScalar(scalar: number): Vec4Subtracts a number from each element of a vector.

#### Parameters
scalar: numberThe number to subtract.

#### Returns Vec4
Self for chaining.

#### Example

`const vec = new pc.Vec4(3, 4, 5, 6);vec.subScalar(2);// Outputs [1, 2, 3, 4]console.log("The result of the subtraction is: " + vec.toString());`Copy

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
`const v = new pc.Vec4(20, 10, 5, 0);// Outputs [20, 10, 5, 0]console.log(v.toString());`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorPropertieswxyzHALFONEZEROMethodsaddadd2addScalaraddScaledceilclonecopydivdiv2divScalardotequalsequalsApproxfloorfromArraylengthlengthSqlerpmaxminmulmul2mulScalarnormalizeroundsetsubsub2subScalartoArraytoString