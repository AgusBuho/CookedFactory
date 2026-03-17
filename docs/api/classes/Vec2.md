# Vec2

Source: https://api.playcanvas.com/engine/classes/Vec2.html

- Vec2

# Class Vec2

A 2-dimensional vector. Vec2 is commonly used to represent 2D positions, directions, texture
coordinates (UVs) or any pair of related numeric values.

##### Index

### Constructors
constructor

### Properties
x
y
DOWN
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
angle
angleTo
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
rotate
round
set
sub
sub2
subScalar
toArray
toString

## Constructors

### constructor
- new Vec2(x?: number, y?: number): Vec2Creates a new Vec2 instance.

#### Parameters
`Optional`x: numberThe x value. Defaults to 0.
- `Optional`y: numberThe y value. Defaults to 0.

#### Returns Vec2

#### Example

`const v1 = new pc.Vec2(); // defaults to 0, 0const v2 = new pc.Vec2(1, 2);`Copy

- new Vec2(arr: number[]): Vec2Creates a new Vec2 instance.

#### Parameters
arr: number[]The array to set the vector values from.

#### Returns Vec2

#### Example
`const v = new pc.Vec2([1, 2]);`Copy

## Properties

### x
x: numberThe first component of the vector.

### y
y: number
The second component of the vector.

### Static ReadonlyDOWN
DOWN: Vec2 = ...
A constant vector set to [0, -1].

### Static ReadonlyHALF
HALF: Vec2 = ...
A constant vector set to [0.5, 0.5].

### Static ReadonlyLEFT
LEFT: Vec2 = ...
A constant vector set to [-1, 0].

### Static ReadonlyONE
ONE: Vec2 = ...
A constant vector set to [1, 1].

### Static ReadonlyRIGHT
RIGHT: Vec2 = ...
A constant vector set to [1, 0].

### Static ReadonlyUP
UP: Vec2 = ...
A constant vector set to [0, 1].

### Static ReadonlyZERO
ZERO: Vec2 = ...
A constant vector set to [0, 0].

## Methods

### add
- add(rhs: Vec2): Vec2Adds a 2-dimensional vector to another in place.

#### Parameters
rhs: Vec2The vector to add to the specified vector.

#### Returns Vec2

Self for chaining.

#### Example

`const a = new pc.Vec2(10, 10);const b = new pc.Vec2(20, 20);a.add(b);// Outputs [30, 30]console.log("The result of the addition is: " + a.toString());`Copy

### add2
- add2(lhs: Vec2, rhs: Vec2): Vec2Adds two 2-dimensional vectors together and returns the result.

#### Parameters
lhs: Vec2The first vector operand for the addition.
- rhs: Vec2The second vector operand for the addition.

#### Returns Vec2
Self for chaining.

#### Example

`const a = new pc.Vec2(10, 10);const b = new pc.Vec2(20, 20);const r = new pc.Vec2();r.add2(a, b);// Outputs [30, 30]console.log("The result of the addition is: " + r.toString());`Copy

### addScalar
- addScalar(scalar: number): Vec2Adds a number to each element of a vector.

#### Parameters
scalar: numberThe number to add.

#### Returns Vec2
Self for chaining.

#### Example

`const vec = new pc.Vec2(3, 4);vec.addScalar(2);// Outputs [5, 6]console.log("The result of the addition is: " + vec.toString());`Copy

### addScaled
- addScaled(rhs: Vec2, scalar: number): Vec2Adds a 2-dimensional vector scaled by scalar value. Does not modify the vector being added.

#### Parameters
rhs: Vec2The vector to add to the specified vector.
- scalar: numberThe number to multiply the added vector with.

#### Returns Vec2
Self for chaining.

#### Example

`const vec = new pc.Vec2(1, 2);vec.addScaled(pc.Vec2.UP, 2);// Outputs [1, 4]console.log("The result of the addition is: " + vec.toString());`Copy

### angle
- angle(): numberReturns the angle in degrees of the specified 2-dimensional vector.

#### Returns number
The angle in degrees of the specified 2-dimensional vector.

#### Example
`const v = new pc.Vec2(6, 0);const angle = v.angle();// Outputs 90..console.log("The angle of the vector is: " + angle);`Copy

### angleTo
- angleTo(rhs: Vec2): numberReturns the shortest Euler angle between two 2-dimensional vectors.

#### Parameters
rhs: Vec2The 2-dimensional vector to calculate angle to.

#### Returns number
The shortest angle in degrees between two 2-dimensional vectors.

#### Example

`const a = new pc.Vec2(0, 10); // upconst b = new pc.Vec2(1, -1); // down-rightconst angle = a.angleTo(b);// Outputs 135..console.log("The angle between vectors a and b: " + angle);`Copy

### ceil
- ceil(src?: Vec2): Vec2Each element is rounded up to the next largest integer.

#### Parameters
`Optional`src: Vec2 = ...The vector to ceil. If not set, the operation is done in place.

#### Returns Vec2
Self for chaining.

#### Example

`const v = new pc.Vec2(1.2, 3.1);v.ceil();// v is now [2, 4]`Copy

### clone
- clone(): Vec2Returns an identical copy of the specified 2-dimensional vector.

#### Returns Vec2
A 2-dimensional vector containing the result of the cloning.

#### Example
`const v = new pc.Vec2(10, 20);const vclone = v.clone();console.log("The result of the cloning is: " + vclone.toString());`Copy

### copy
- copy(rhs: Vec2): Vec2Copies the contents of a source 2-dimensional vector to a destination 2-dimensional vector.

#### Parameters
rhs: Vec2A vector to copy to the specified vector.

#### Returns Vec2
Self for chaining.

#### Example

`const src = new pc.Vec2(10, 20);const dst = new pc.Vec2();dst.copy(src);console.log("The two vectors are " + (dst.equals(src) ? "equal" : "different"));`Copy

### cross
- cross(rhs: Vec2): numberReturns the result of a cross product operation performed on the two specified 2-dimensional
vectors.

#### Parameters
rhs: Vec2The second 2-dimensional vector operand of the cross product.

#### Returns number
The cross product of the two vectors.

#### Example

`const right = new pc.Vec2(1, 0);const up = new pc.Vec2(0, 1);const crossProduct = right.cross(up);// Prints 1console.log("The result of the cross product is: " + crossProduct);`Copy

### distance
- distance(rhs: Vec2): numberReturns the distance between the two specified 2-dimensional vectors.

#### Parameters
rhs: Vec2The second 2-dimensional vector to test.

#### Returns number
The distance between the two vectors.

#### Example

`const v1 = new pc.Vec2(5, 10);const v2 = new pc.Vec2(10, 20);const d = v1.distance(v2);console.log("The distance between v1 and v2 is: " + d);`Copy

### div
- div(rhs: Vec2): Vec2Divides a 2-dimensional vector by another in place.

#### Parameters
rhs: Vec2The vector to divide the specified vector by.

#### Returns Vec2
Self for chaining.

#### Example

`const a = new pc.Vec2(4, 9);const b = new pc.Vec2(2, 3);a.div(b);// Outputs [2, 3]console.log("The result of the division is: " + a.toString());`Copy

### div2
- div2(lhs: Vec2, rhs: Vec2): Vec2Divides one 2-dimensional vector by another and writes the result to the specified vector.

#### Parameters
lhs: Vec2The dividend vector (the vector being divided).
- rhs: Vec2The divisor vector (the vector dividing the dividend).

#### Returns Vec2
Self for chaining.

#### Example

`const a = new pc.Vec2(4, 9);const b = new pc.Vec2(2, 3);const r = new pc.Vec2();r.div2(a, b);// Outputs [2, 3]console.log("The result of the division is: " + r.toString());`Copy

### divScalar
- divScalar(scalar: number): Vec2Divides each element of a vector by a number.

#### Parameters
scalar: numberThe number to divide by.

#### Returns Vec2
Self for chaining.

#### Example

`const vec = new pc.Vec2(3, 6);vec.divScalar(3);// Outputs [1, 2]console.log("The result of the division is: " + vec.toString());`Copy

### dot
- dot(rhs: Vec2): numberReturns the result of a dot product operation performed on the two specified 2-dimensional
vectors.

#### Parameters
rhs: Vec2The second 2-dimensional vector operand of the dot product.

#### Returns number
The result of the dot product operation.

#### Example

`const v1 = new pc.Vec2(5, 10);const v2 = new pc.Vec2(10, 20);const v1dotv2 = v1.dot(v2);console.log("The result of the dot product is: " + v1dotv2);`Copy

### equals
- equals(rhs: Vec2): booleanReports whether two vectors are equal.

#### Parameters
rhs: Vec2The vector to compare to the specified vector.

#### Returns boolean
True if the vectors are equal and false otherwise.

#### Example

`const a = new pc.Vec2(1, 2);const b = new pc.Vec2(4, 5);console.log("The two vectors are " + (a.equals(b) ? "equal" : "different"));`Copy

### equalsApprox
- equalsApprox(rhs: Vec2, epsilon?: number): booleanReports whether two vectors are equal using an absolute error tolerance.

#### Parameters
rhs: Vec2The vector to be compared against.
- `Optional`epsilon: number = 1e-6The maximum difference between each component of the two
vectors. Defaults to 1e-6.

#### Returns boolean
True if the vectors are equal and false otherwise.

#### Example

`const a = new pc.Vec2();const b = new pc.Vec2();console.log("The two vectors are approximately " + (a.equalsApprox(b, 1e-9) ? "equal" : "different"));`Copy

### floor
- floor(src?: Vec2): Vec2Each element is set to the largest integer less than or equal to its value.

#### Parameters
`Optional`src: Vec2 = ...The vector to floor. If not set, the operation is done in place.

#### Returns Vec2
Self for chaining.

#### Example

`const v = new pc.Vec2(1.2, 3.9);v.floor();// v is now [1, 3]`Copy

### fromArray
- fromArray(    arr: number[] | ArrayBufferView<ArrayBufferLike>,    offset?: number,): Vec2Set the values of the vector from an array.

#### Parameters
arr: number[] | ArrayBufferView<ArrayBufferLike>The array to set the vector values from.
- `Optional`offset: number = 0The zero-based index at which to start copying elements from the
array. Default is 0.

#### Returns Vec2
Self for chaining.

#### Example

`const v = new pc.Vec2();v.fromArray([20, 10]);// v is set to [20, 10]`Copy

### length
- length(): numberReturns the magnitude of the specified 2-dimensional vector.

#### Returns number
The magnitude of the specified 2-dimensional vector.

#### Example
`const vec = new pc.Vec2(3, 4);const len = vec.length();// Outputs 5console.log("The length of the vector is: " + len);`Copy

### lengthSq
- lengthSq(): numberReturns the magnitude squared of the specified 2-dimensional vector.

#### Returns number
The magnitude squared of the specified 2-dimensional vector.

#### Example
`const vec = new pc.Vec2(3, 4);const len = vec.lengthSq();// Outputs 25console.log("The length squared of the vector is: " + len);`Copy

### lerp
- lerp(lhs: Vec2, rhs: Vec2, alpha: number): Vec2Returns the result of a linear interpolation between two specified 2-dimensional vectors.

#### Parameters
lhs: Vec2The 2-dimensional vector to interpolate from.
- rhs: Vec2The 2-dimensional vector to interpolate to.
- alpha: numberThe value controlling the point of interpolation. Between 0 and 1,
the linear interpolant will occur on a straight line between lhs and rhs. Outside of this
range, the linear interpolant will occur on a ray extrapolated from this line.

#### Returns Vec2
Self for chaining.

#### Example

`const a = new pc.Vec2(0, 0);const b = new pc.Vec2(10, 10);const r = new pc.Vec2();r.lerp(a, b, 0);   // r is equal to ar.lerp(a, b, 0.5); // r is 5, 5r.lerp(a, b, 1);   // r is equal to b`Copy

### max
- max(rhs: Vec2): Vec2Each element is assigned a value from rhs parameter if it is larger.

#### Parameters
rhs: Vec2The 2-dimensional vector used as the source of elements to compare to.

#### Returns Vec2
Self for chaining.

#### Example

`const a = new pc.Vec2(5, 1);const b = new pc.Vec2(2, 8);a.max(b);// a is now [5, 8]`Copy

### min
- min(rhs: Vec2): Vec2Each element is assigned a value from rhs parameter if it is smaller.

#### Parameters
rhs: Vec2The 2-dimensional vector used as the source of elements to compare to.

#### Returns Vec2
Self for chaining.

#### Example

`const a = new pc.Vec2(5, 1);const b = new pc.Vec2(2, 8);a.min(b);// a is now [2, 1]`Copy

### mul
- mul(rhs: Vec2): Vec2Multiplies a 2-dimensional vector to another in place.

#### Parameters
rhs: Vec2The 2-dimensional vector used as the second multiplicand of the operation.

#### Returns Vec2
Self for chaining.

#### Example

`const a = new pc.Vec2(2, 3);const b = new pc.Vec2(4, 5);a.mul(b);// Outputs 8, 15console.log("The result of the multiplication is: " + a.toString());`Copy

### mul2
- mul2(lhs: Vec2, rhs: Vec2): Vec2Returns the result of multiplying the specified 2-dimensional vectors together.

#### Parameters
lhs: Vec2The 2-dimensional vector used as the first multiplicand of the operation.
- rhs: Vec2The 2-dimensional vector used as the second multiplicand of the operation.

#### Returns Vec2
Self for chaining.

#### Example

`const a = new pc.Vec2(2, 3);const b = new pc.Vec2(4, 5);const r = new pc.Vec2();r.mul2(a, b);// Outputs 8, 15console.log("The result of the multiplication is: " + r.toString());`Copy

### mulScalar
- mulScalar(scalar: number): Vec2Multiplies each element of a vector by a number.

#### Parameters
scalar: numberThe number to multiply by.

#### Returns Vec2
Self for chaining.

#### Example

`const vec = new pc.Vec2(3, 6);vec.mulScalar(3);// Outputs [9, 18]console.log("The result of the multiplication is: " + vec.toString());`Copy

### normalize
- normalize(src?: Vec2): Vec2Returns this 2-dimensional vector converted to a unit vector in place. If the vector has a
length of zero, the vector's elements will be set to zero.

#### Parameters
`Optional`src: Vec2 = ...The vector to normalize. If not set, the operation is done in place.

#### Returns Vec2
Self for chaining.

#### Example

`const v = new pc.Vec2(25, 0);v.normalize();// Outputs 1, 0console.log("The result of the vector normalization is: " + v.toString());`Copy

### rotate
- rotate(degrees: number): Vec2Rotate a vector by an angle in degrees.

#### Parameters
degrees: numberThe number to degrees to rotate the vector by.

#### Returns Vec2
Self for chaining.

#### Example

`const v = new pc.Vec2(0, 10);v.rotate(45); // rotates by 45 degrees// Outputs [7.071068.., 7.071068..]console.log("Vector after rotation is: " + v.toString());`Copy

### round
- round(src?: Vec2): Vec2Each element is rounded up or down to the nearest integer.

#### Parameters
`Optional`src: Vec2 = ...The vector to round. If not set, the operation is done in place.

#### Returns Vec2
Self for chaining.

#### Example

`const v = new pc.Vec2(1.4, 3.6);v.round();// v is now [1, 4]`Copy

### set
- set(x: number, y: number): Vec2Sets the specified 2-dimensional vector to the supplied numerical values.

#### Parameters
x: numberThe value to set on the first component of the vector.
- y: numberThe value to set on the second component of the vector.

#### Returns Vec2
Self for chaining.

#### Example

`const v = new pc.Vec2();v.set(5, 10);// Outputs 5, 10console.log("The result of the vector set is: " + v.toString());`Copy

### sub
- sub(rhs: Vec2): Vec2Subtracts a 2-dimensional vector from another in place.

#### Parameters
rhs: Vec2The vector to subtract from the specified vector.

#### Returns Vec2
Self for chaining.

#### Example

`const a = new pc.Vec2(10, 10);const b = new pc.Vec2(20, 20);a.sub(b);// Outputs [-10, -10]console.log("The result of the subtraction is: " + a.toString());`Copy

### sub2
- sub2(lhs: Vec2, rhs: Vec2): Vec2Subtracts two 2-dimensional vectors from one another and returns the result.

#### Parameters
lhs: Vec2The first vector operand for the subtraction.
- rhs: Vec2The second vector operand for the subtraction.

#### Returns Vec2
Self for chaining.

#### Example

`const a = new pc.Vec2(10, 10);const b = new pc.Vec2(20, 20);const r = new pc.Vec2();r.sub2(a, b);// Outputs [-10, -10]console.log("The result of the subtraction is: " + r.toString());`Copy

### subScalar
- subScalar(scalar: number): Vec2Subtracts a number from each element of a vector.

#### Parameters
scalar: numberThe number to subtract.

#### Returns Vec2
Self for chaining.

#### Example

`const vec = new pc.Vec2(3, 4);vec.subScalar(2);// Outputs [1, 2]console.log("The result of the subtraction is: " + vec.toString());`Copy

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
`const v = new pc.Vec2(20, 10);// Outputs [20, 10]console.log(v.toString());`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorPropertiesxyDOWNHALFLEFTONERIGHTUPZEROMethodsaddadd2addScalaraddScaledangleangleToceilclonecopycrossdistancedivdiv2divScalardotequalsequalsApproxfloorfromArraylengthlengthSqlerpmaxminmulmul2mulScalarnormalizerotateroundsetsubsub2subScalartoArraytoString