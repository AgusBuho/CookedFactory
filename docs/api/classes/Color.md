# Color

Source: https://api.playcanvas.com/engine/classes/Color.html

- Color

# Class Color

An RGBA color.

Each color component is a floating point value in the range 0 to 1. The r (red),
g (green) and b (blue) components define a color in RGB color space. The
a (alpha) component defines transparency. An alpha of 1 is fully opaque. An alpha of
0 is fully transparent.

##### Index

### Constructors
constructor

### Properties
a
b
g
r
BLACK
BLUE
CYAN
GRAY
GREEN
MAGENTA
RED
WHITE
YELLOW

### Methods
clone
copy
equals
fromArray
fromString
gamma
lerp
linear
mulScalar
set
toArray
toString

## Constructors

### constructor
- new Color(r?: number, g?: number, b?: number, a?: number): ColorCreates a new Color instance.

#### Parameters
`Optional`r: numberThe r value. Defaults to 0.
- `Optional`g: numberThe g value. Defaults to 0.
- `Optional`b: numberThe b value. Defaults to 0.
- `Optional`a: numberThe a value. Defaults to 1.

#### Returns Color

#### Example

`const c1 = new pc.Color(); // defaults to 0, 0, 0, 1const c2 = new pc.Color(0.1, 0.2, 0.3, 0.4);`Copy

- new Color(arr: number[]): ColorCreates a new Color instance.

#### Parameters
arr: number[]The array to set the color values from.

#### Returns Color

#### Example
`const c = new pc.Color([0.1, 0.2, 0.3, 0.4]);`Copy

## Properties

### a
a: numberThe alpha component of the color.

### b
b: number
The blue component of the color.

### g
g: number
The green component of the color.

### r
r: number
The red component of the color.

### Static ReadonlyBLACK
BLACK: Color = ...
A constant color set to black [0, 0, 0, 1].

### Static ReadonlyBLUE
BLUE: Color = ...
A constant color set to blue [0, 0, 1, 1].

### Static ReadonlyCYAN
CYAN: Color = ...
A constant color set to cyan [0, 1, 1, 1].

### Static ReadonlyGRAY
GRAY: Color = ...
A constant color set to gray [0.5, 0.5, 0.5, 1].

### Static ReadonlyGREEN
GREEN: Color = ...
A constant color set to green [0, 1, 0, 1].

### Static ReadonlyMAGENTA
MAGENTA: Color = ...
A constant color set to magenta [1, 0, 1, 1].

### Static ReadonlyRED
RED: Color = ...
A constant color set to red [1, 0, 0, 1].

### Static ReadonlyWHITE
WHITE: Color = ...
A constant color set to white [1, 1, 1, 1].

### Static ReadonlyYELLOW
YELLOW: Color = ...
A constant color set to yellow [1, 1, 0, 1].

## Methods

### clone
- clone(): ColorReturns a clone of the specified color.

#### Returns Color
A duplicate color object.

#### Example
`const c = new pc.Color(1, 0, 0, 1);const cClone = c.clone();// cClone is [1, 0, 0, 1]`Copy

### copy
- copy(rhs: Color): ColorCopies the contents of a source color to a destination color.

#### Parameters
rhs: ColorA color to copy to the specified color.

#### Returns Color

Self for chaining.

#### Example

`const src = new pc.Color(1, 0, 0, 1);const dst = new pc.Color();dst.copy(src);console.log("The two colors are " + (dst.equals(src) ? "equal" : "different"));`Copy

### equals
- equals(rhs: Color): booleanReports whether two colors are equal.

#### Parameters
rhs: ColorThe color to compare to the specified color.

#### Returns boolean
True if the colors are equal and false otherwise.

#### Example

`const a = new pc.Color(1, 0, 0, 1);const b = new pc.Color(1, 1, 0, 1);console.log("The two colors are " + (a.equals(b) ? "equal" : "different"));`Copy

### fromArray
- fromArray(arr: number[], offset?: number): ColorSet the values of the color from an array.

#### Parameters
arr: number[]The array to set the color values from.
- `Optional`offset: number = 0The zero-based index at which to start copying elements from the
array. Default is 0.

#### Returns Color
Self for chaining.

#### Example

`const c = new pc.Color();c.fromArray([1, 0, 1, 1]);// c is set to [1, 0, 1, 1]`Copy

### fromString
- fromString(hex: string): ColorSet the values of the color from a string representation '#11223344' or '#112233'.

#### Parameters
hex: stringA string representation in the format '#RRGGBBAA' or '#RRGGBB'. Where
RR, GG, BB, AA are red, green, blue and alpha values. This is the same format used in
HTML/CSS.

#### Returns Color
Self for chaining.

#### Example

`const c = new pc.Color();c.fromString('#ff0000');// c is now [1, 0, 0, 1]`Copy

### gamma
- gamma(src?: Color): ColorConverts the color from linear to gamma color space.

#### Parameters
`Optional`src: Color = ...The color to convert to gamma color space. If not set, the operation is
done in place.

#### Returns Color
Self for chaining.

#### Example

`const c = new pc.Color(0.218, 0.218, 0.218, 1);c.gamma();// c is now approximately [0.5, 0.5, 0.5, 1]`Copy

### lerp
- lerp(lhs: Color, rhs: Color, alpha: number): ColorReturns the result of a linear interpolation between two specified colors.

#### Parameters
lhs: ColorThe color to interpolate from.
- rhs: ColorThe color to interpolate to.
- alpha: numberThe value controlling the point of interpolation. Between 0 and 1,
the linear interpolant will occur on a straight line between lhs and rhs. Outside of this
range, the linear interpolant will occur on a ray extrapolated from this line.

#### Returns Color
Self for chaining.

#### Example

`const a = new pc.Color(0, 0, 0);const b = new pc.Color(1, 1, 0.5);const r = new pc.Color();r.lerp(a, b, 0);   // r is equal to ar.lerp(a, b, 0.5); // r is 0.5, 0.5, 0.25r.lerp(a, b, 1);   // r is equal to b`Copy

### linear
- linear(src?: Color): ColorConverts the color from gamma to linear color space.

#### Parameters
`Optional`src: Color = ...The color to convert to linear color space. If not set, the operation
is done in place.

#### Returns Color
Self for chaining.

#### Example

`const c = new pc.Color(0.5, 0.5, 0.5, 1);c.linear();// c is now approximately [0.218, 0.218, 0.218, 1]`Copy

### mulScalar
- mulScalar(scalar: number): ColorMultiplies RGB elements of a Color by a number. Note that the alpha value is left unchanged.

#### Parameters
scalar: numberThe number to multiply by.

#### Returns Color
Self for chaining.

#### Example

`const c = new pc.Color(0.2, 0.4, 0.6, 1);c.mulScalar(2);// c is now [0.4, 0.8, 1.2, 1]`Copy

### set
- set(r: number, g: number, b: number, a?: number): ColorAssign values to the color components, including alpha.

#### Parameters
r: numberThe value for red (0-1).
- g: numberThe value for green (0-1).
- b: numberThe value for blue (0-1).
- `Optional`a: number = 1The value for the alpha (0-1), defaults to 1.

#### Returns Color
Self for chaining.

#### Example

`const c = new pc.Color();c.set(1, 0, 0, 1);// c is now red [1, 0, 0, 1]`Copy

### toArray
- toArray(arr?: number[], offset?: number): number[]
#### Parameters
`Optional`arr: number[]The array to populate with the color's number
components. If not specified, a new array is created.
- `Optional`offset: numberThe zero-based index at which to start copying elements to the
array. Default is 0.

#### Returns number[]
The color as an array.

- toArray(arr: ArrayBufferView, offset?: number): ArrayBufferView
#### Parameters
arr: ArrayBufferViewThe array to populate with the color's number
components. If not specified, a new array is created.
- `Optional`offset: numberThe zero-based index at which to start copying elements to the
array. Default is 0.

#### Returns ArrayBufferView

The color as an array.

### toString
- toString(alpha: boolean, asArray?: boolean): stringConverts the color to string form. The format is '#RRGGBBAA', where RR, GG, BB, AA are the
red, green, blue and alpha values. When the alpha value is not included (the default), this
is the same format as used in HTML/CSS.

#### Parameters
alpha: booleanIf true, the output string will include the alpha value.
- `Optional`asArray: booleanIf true, the output will be an array of numbers. Defaults to false.

#### Returns string

The color in string form.

#### Example
`const c = new pc.Color(1, 1, 1);// Outputs #ffffffconsole.log(c.toString());`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorPropertiesabgrBLACKBLUECYANGRAYGREENMAGENTAREDWHITEYELLOWMethodsclonecopyequalsfromArrayfromStringgammalerplinearmulScalarsettoArraytoString