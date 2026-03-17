# ElementComponent

Source: https://api.playcanvas.com/engine/classes/ElementComponent.html

- ElementComponent

# Class ElementComponent

ElementComponents are used to construct user interfaces. The ElementComponent#type
property can be configured in 3 main ways: as a text element, as an image element or as a group
element. If the ElementComponent has a ScreenComponent ancestor in the hierarchy, it
will be transformed with respect to the coordinate system of the screen. If there is no
ScreenComponent ancestor, the ElementComponent will be transformed like any other
entity.

You should never need to use the ElementComponent constructor directly. To add an
ElementComponent to an Entity, use Entity#addComponent:

`const entity = pc.Entity();entity.addComponent('element'); // This defaults to a 'group' element`Copy

To create a simple text-based element:

`entity.addComponent('element', {    anchor: new pc.Vec4(0.5, 0.5, 0.5, 0.5), // centered anchor    fontAsset: fontAsset,    fontSize: 128,    pivot: new pc.Vec2(0.5, 0.5),            // centered pivot    text: 'Hello World!',    type: pc.ELEMENTTYPE_TEXT});`Copy

Once the ElementComponent is added to the entity, you can access it via the
Entity#element property:

`entity.element.color = pc.Color.RED; // Set the element's color to redconsole.log(entity.element.color);   // Get the element's color and print it`Copy

Relevant Engine API examples:

- Basic text rendering

- Auto font sizing

- Emojis

- Text localization

- Typewriter text

#### Hierarchy (View Summary)
- ComponentElementComponent

##### Index

### Properties
entity
screen
system

### Accessors
aabb
alignment
anchor
autoFitHeight
autoFitWidth
autoHeight
autoWidth
batchGroupId
bottom
calculatedHeight
calculatedWidth
canvasCorners
color
drawOrder
enabled
enableMarkup
fitMode
font
fontAsset
fontSize
height
key
layers
left
lineHeight
margin
mask
material
materialAsset
maxFontSize
maxLines
minFontSize
opacity
outlineColor
outlineThickness
pivot
pixelsPerUnit
rangeEnd
rangeStart
rect
right
rtlReorder
screenCorners
shadowColor
shadowOffset
spacing
sprite
spriteAsset
spriteFrame
text
textHeight
texture
textureAsset
textWidth
top
type
unicodeConverter
useInput
width
worldCorners
wrapLines

### Methods
fire
hasEvent
off
on
once

### Events
EVENT_CLICK
EVENT_MOUSEDOWN
EVENT_MOUSEENTER
EVENT_MOUSELEAVE
EVENT_MOUSEMOVE
EVENT_MOUSEUP
EVENT_MOUSEWHEEL
EVENT_TOUCHCANCEL
EVENT_TOUCHEND
EVENT_TOUCHMOVE
EVENT_TOUCHSTART

## Properties

### entity
entity: Entity
The Entity that this Component is attached to.

### screen
screen: Entity | null
The Entity with a ScreenComponent that this component belongs to. This is
automatically set when the component is a child of a ScreenComponent.

### system
system: ComponentSystem
The ComponentSystem used to create this Component.

## Accessors

### aabb
- get aabb(): BoundingBox | nullGets the world space axis-aligned bounding box for this element component.

#### Returns BoundingBox | null

### alignment
- get alignment(): Vec2Gets the horizontal and vertical alignment of the text.

#### Returns Vec2
- set alignment(arg: Vec2): voidSets the horizontal and vertical alignment of the text. Values range from 0 to 1 where
`[0, 0]` is the bottom left and `[1, 1]` is the top right.  Only works for
ELEMENTTYPE_TEXT types.

#### Parameters
arg: Vec2

#### Returns void

### anchor
- get anchor(): number[] | Vec4Gets the anchor for this element component.

#### Returns number[] | Vec4
- set anchor(value: number[] | Vec4): voidSets the anchor for this element component. Specifies where the left, bottom, right and top
edges of the component are anchored relative to its parent. Each value ranges from 0 to 1.
e.g. a value of `[0, 0, 0, 0]` means that the element will be anchored to the bottom left of
its parent. A value of `[1, 1, 1, 1]` means it will be anchored to the top right. A split
anchor is when the left-right or top-bottom pairs of the anchor are not equal. In that case,
the component will be resized to cover that entire area. For example, a value of `[0, 0, 1, 1]`
will make the component resize exactly as its parent.

#### Parameters
value: number[] | Vec4

#### Returns void

#### Example

`this.entity.element.anchor = new pc.Vec4(Math.random() * 0.1, 0, 1, 0);`Copy

#### Example
`this.entity.element.anchor = [Math.random() * 0.1, 0, 1, 0];`Copy

### autoFitHeight
- get autoFitHeight(): booleanGets whether the font size and line height will scale so that the text fits inside the
height of the Element.

#### Returns boolean
- set autoFitHeight(arg: boolean): voidSets whether the font size and line height will scale so that the text fits inside the
height of the Element. The font size will be scaled between minFontSize and
maxFontSize. The value of autoFitHeight will be ignored if
autoHeight is true.

#### Parameters
arg: boolean

#### Returns void

### autoFitWidth
- get autoFitWidth(): booleanGets whether the font size and line height will scale so that the text fits inside the width
of the Element.

#### Returns boolean
- set autoFitWidth(arg: boolean): voidSets whether the font size and line height will scale so that the text fits inside the width
of the Element. The font size will be scaled between minFontSize and
maxFontSize. The value of autoFitWidth will be ignored if autoWidth
is true.

#### Parameters
arg: boolean

#### Returns void

### autoHeight
- get autoHeight(): booleanGets whether to automatically set the height of the component to be the same as the
textHeight.

#### Returns boolean
- set autoHeight(arg: boolean): voidSets whether to automatically set the height of the component to be the same as the
textHeight. Only works for ELEMENTTYPE_TEXT types.

#### Parameters
arg: boolean

#### Returns void

### autoWidth
- get autoWidth(): booleanGets whether to automatically set the width of the component to be the same as the
textWidth.

#### Returns boolean
- set autoWidth(arg: boolean): voidSets whether to automatically set the width of the component to be the same as the
textWidth. Only works for ELEMENTTYPE_TEXT types.

#### Parameters
arg: boolean

#### Returns void

### batchGroupId
- get batchGroupId(): numberGets the batch group (see BatchGroup) for this element.

#### Returns number
- set batchGroupId(value: number): voidSets the batch group (see BatchGroup) for this element. Default is -1 (no group).

#### Parameters
value: number

#### Returns void

### bottom
- get bottom(): numberGets the distance from the bottom edge of the anchor.

#### Returns number
- set bottom(value: number): voidSets the distance from the bottom edge of the anchor. Can be used in combination with a
split anchor to make the component's top edge always be 'top' units away from the top.

#### Parameters
value: number

#### Returns void

### calculatedHeight
- get calculatedHeight(): numberGets the height at which the element will be rendered.

#### Returns number
- set calculatedHeight(value: number): voidSets the height at which the element will be rendered. In most cases this will be the same
as height. However, in some cases the engine may calculate a different height for
the element, such as when the element is under the control of a LayoutGroupComponent.
In these scenarios, `calculatedHeight` may be smaller or larger than the height that was set
in the editor.

#### Parameters
value: number

#### Returns void

### calculatedWidth
- get calculatedWidth(): numberGets the width at which the element will be rendered.

#### Returns number
- set calculatedWidth(value: number): voidSets the width at which the element will be rendered. In most cases this will be the same as
width. However, in some cases the engine may calculate a different width for the
element, such as when the element is under the control of a LayoutGroupComponent. In
these scenarios, `calculatedWidth` may be smaller or larger than the width that was set in
the editor.

#### Parameters
value: number

#### Returns void

### canvasCorners
- get canvasCorners(): Vec2[]Gets the array of 4 Vec2s that represent the bottom left, bottom right, top right
and top left corners of the component in canvas pixels. Only works for screen space element
components.

#### Returns Vec2[]

### color
- get color(): ColorGets the color of the element.

#### Returns Color
- set color(arg: Color): voidSets the color of the image for ELEMENTTYPE_IMAGE types or the color of the text for
ELEMENTTYPE_TEXT types.

#### Parameters
arg: Color

#### Returns void

### drawOrder
- get drawOrder(): numberGets the draw order of the component.

#### Returns number
- set drawOrder(value: number): voidSets the draw order of the component. A higher value means that the component will be
rendered on top of other components.

#### Parameters
value: number

#### Returns void

### enabled
- get enabled(): booleanGets the enabled state of the component.

#### Returns boolean
- set enabled(value: boolean): voidSets the enabled state of the component.

#### Parameters
value: boolean

#### Returns void

### enableMarkup
- get enableMarkup(): booleanGets whether markup processing is enabled for this element.

#### Returns boolean
- set enableMarkup(arg: boolean): voidSets whether markup processing is enabled for this element. Only works for
ELEMENTTYPE_TEXT types. Defaults to false.

#### Parameters
arg: boolean

#### Returns void

### fitMode
- get fitMode(): stringGets the fit mode of the element.

#### Returns string
- set fitMode(value: string): voidSets the fit mode of the element. Controls how the content should be fitted and preserve the
aspect ratio of the source texture or sprite. Only works for ELEMENTTYPE_IMAGE
types. Can be:

FITMODE_STRETCH: Fit the content exactly to Element's bounding box.

- FITMODE_CONTAIN: Fit the content within the Element's bounding box while
preserving its Aspect Ratio.

- FITMODE_COVER: Fit the content to cover the entire Element's bounding box while
preserving its Aspect Ratio.

#### Parameters
- value: string

#### Returns void

### font
- get font(): Font | CanvasFontGets the font used for rendering the text.

#### Returns Font | CanvasFont
- set font(arg: Font | CanvasFont): voidSets the font used for rendering the text. Only works for ELEMENTTYPE_TEXT types.

#### Parameters
arg: Font | CanvasFont

#### Returns void

### fontAsset
- get fontAsset(): numberGets the id of the font asset used for rendering the text.

#### Returns number
- set fontAsset(arg: number): voidSets the id of the font asset used for rendering the text. Only works for ELEMENTTYPE_TEXT
types.

#### Parameters
arg: number

#### Returns void

### fontSize
- get fontSize(): numberGets the size of the font.

#### Returns number
- set fontSize(arg: number): voidSets the size of the font. Only works for ELEMENTTYPE_TEXT types.

#### Parameters
arg: number

#### Returns void

### height
- get height(): numberGets the height of the element.

#### Returns number
- set height(value: number): voidSets the height of the element as set in the editor. Note that in some cases this may not
reflect the true height at which the element is rendered, such as when the element is under
the control of a LayoutGroupComponent. See calculatedHeight in order to
ensure you are reading the true height at which the element will be rendered.

#### Parameters
value: number

#### Returns void

### key
- get key(): stringGets the localization key to use to get the localized text from Application#i18n.

#### Returns string
- set key(arg: string): voidSets the localization key to use to get the localized text from Application#i18n.
Only works for ELEMENTTYPE_TEXT types.

#### Parameters
arg: string

#### Returns void

### layers
- get layers(): number[]Gets the array of layer IDs (Layer#id) to which this element belongs.

#### Returns number[]
- set layers(value: number[]): voidSets the array of layer IDs (Layer#id) to which this element should belong. Don't
push, pop, splice or modify this array. If you want to change it, set a new one instead.

#### Parameters
value: number[]

#### Returns void

### left
- get left(): numberGets the distance from the left edge of the anchor.

#### Returns number
- set left(value: number): voidSets the distance from the left edge of the anchor. Can be used in combination with a split
anchor to make the component's left edge always be 'left' units away from the left.

#### Parameters
value: number

#### Returns void

### lineHeight
- get lineHeight(): numberGets the height of each line of text.

#### Returns number
- set lineHeight(arg: number): voidSets the height of each line of text. Only works for ELEMENTTYPE_TEXT types.

#### Parameters
arg: number

#### Returns void

### margin
- get margin(): Vec4Gets the distance from the left, bottom, right and top edges of the anchor.

#### Returns Vec4
- set margin(value: Vec4): voidSets the distance from the left, bottom, right and top edges of the anchor. For example, if
we are using a split anchor like `[0, 0, 1, 1]` and the margin is `[0, 0, 0, 0]` then the
component will be the same width and height as its parent.

#### Parameters
value: Vec4

#### Returns void

### mask
- get mask(): booleanGets whether the Image Element should be treated as a mask.

#### Returns boolean
- set mask(arg: boolean): voidSets whether the Image Element should be treated as a mask. Masks do not render into the
scene, but instead limit child elements to only be rendered where this element is rendered.

#### Parameters
arg: boolean

#### Returns void

### material
- get material(): MaterialGets the material to use when rendering an image.

#### Returns Material
- set material(arg: Material): voidSets the material to use when rendering an image. Only works for ELEMENTTYPE_IMAGE types.

#### Parameters
arg: Material

#### Returns void

### materialAsset
- get materialAsset(): numberGets the id of the material asset to use when rendering an image.

#### Returns number
- set materialAsset(arg: number): voidSets the id of the material asset to use when rendering an image. Only works for
ELEMENTTYPE_IMAGE types.

#### Parameters
arg: number

#### Returns void

### maxFontSize
- get maxFontSize(): numberGets the maximum size that the font can scale to when autoFitWidth or
autoFitHeight are true.

#### Returns number
- set maxFontSize(arg: number): voidSets the maximum size that the font can scale to when autoFitWidth or
autoFitHeight are true.

#### Parameters
arg: number

#### Returns void

### maxLines
- get maxLines(): number | nullGets the maximum number of lines that the Element can wrap to. Returns null for unlimited
lines.

#### Returns number | null
- set maxLines(arg: number | null): voidSets the maximum number of lines that the Element can wrap to. Any leftover text will be
appended to the last line. Set this to null to allow unlimited lines.

#### Parameters
arg: number | null

#### Returns void

### minFontSize
- get minFontSize(): numberGets the minimum size that the font can scale to when autoFitWidth or
autoFitHeight are true.

#### Returns number
- set minFontSize(arg: number): voidSets the minimum size that the font can scale to when autoFitWidth or
autoFitHeight are true.

#### Parameters
arg: number

#### Returns void

### opacity
- get opacity(): numberGets the opacity of the element.

#### Returns number
- set opacity(arg: number): voidSets the opacity of the element. This works for both ELEMENTTYPE_IMAGE and
ELEMENTTYPE_TEXT element types.

#### Parameters
arg: number

#### Returns void

### outlineColor
- get outlineColor(): ColorGets the text outline effect color and opacity.

#### Returns Color
- set outlineColor(arg: Color): voidSets the text outline effect color and opacity. Only works for ELEMENTTYPE_TEXT types.

#### Parameters
arg: Color

#### Returns void

### outlineThickness
- get outlineThickness(): numberGets the width of the text outline effect.

#### Returns number
- set outlineThickness(arg: number): voidSets the width of the text outline effect. Only works for ELEMENTTYPE_TEXT types.

#### Parameters
arg: number

#### Returns void

### pivot
- get pivot(): number[] | Vec2Gets the position of the pivot of the component relative to its anchor.

#### Returns number[] | Vec2
- set pivot(value: number[] | Vec2): voidSets the position of the pivot of the component relative to its anchor. Each value ranges
from 0 to 1 where `[0, 0]` is the bottom left and `[1, 1]` is the top right.

#### Parameters
value: number[] | Vec2

#### Returns void

#### Example
`this.entity.element.pivot = [Math.random() * 0.1, Math.random() * 0.1];`Copy

#### Example
`this.entity.element.pivot = new pc.Vec2(Math.random() * 0.1, Math.random() * 0.1);`Copy

### pixelsPerUnit
- get pixelsPerUnit(): numberGets the number of pixels that map to one PlayCanvas unit.

#### Returns number
- set pixelsPerUnit(arg: number): voidSets the number of pixels that map to one PlayCanvas unit. Only works for
ELEMENTTYPE_IMAGE types who have a sliced sprite assigned.

#### Parameters
arg: number

#### Returns void

### rangeEnd
- get rangeEnd(): numberGets the index of the last character to render.

#### Returns number
- set rangeEnd(arg: number): voidSets the index of the last character to render. Only works for ELEMENTTYPE_TEXT types.

#### Parameters
arg: number

#### Returns void

### rangeStart
- get rangeStart(): numberGets the index of the first character to render.

#### Returns number
- set rangeStart(arg: number): voidSets the index of the first character to render. Only works for ELEMENTTYPE_TEXT types.

#### Parameters
arg: number

#### Returns void

### rect
- get rect(): Vec4Gets the region of the texture to use in order to render an image.

#### Returns Vec4
- set rect(arg: Vec4): voidSets the region of the texture to use in order to render an image. Values range from 0 to 1
and indicate u, v, width, height. Only works for ELEMENTTYPE_IMAGE types.

#### Parameters
arg: Vec4

#### Returns void

### right
- get right(): numberGets the distance from the right edge of the anchor.

#### Returns number
- set right(value: number): voidSets the distance from the right edge of the anchor. Can be used in combination with a split
anchor to make the component's right edge always be 'right' units away from the right.

#### Parameters
value: number

#### Returns void

### rtlReorder
- get rtlReorder(): booleanGets whether to reorder the text for RTL languages.

#### Returns boolean
- set rtlReorder(arg: boolean): voidSets whether to reorder the text for RTL languages. The reordering uses a function
registered by `app.systems.element.registerUnicodeConverter`.

#### Parameters
arg: boolean

#### Returns void

### screenCorners
- get screenCorners(): Vec3[]Gets the array of 4 Vec3s that represent the bottom left, bottom right, top right
and top left corners of the component relative to its parent ScreenComponent.

#### Returns Vec3[]

### shadowColor
- get shadowColor(): ColorGets the text shadow effect color and opacity.

#### Returns Color
- set shadowColor(arg: Color): voidSets the text shadow effect color and opacity. Only works for ELEMENTTYPE_TEXT types.

#### Parameters
arg: Color

#### Returns void

### shadowOffset
- get shadowOffset(): numberGets the text shadow effect shift amount from original text.

#### Returns number
- set shadowOffset(arg: number): voidSets the text shadow effect shift amount from original text. Only works for
ELEMENTTYPE_TEXT types.

#### Parameters
arg: number

#### Returns void

### spacing
- get spacing(): numberGets the spacing between the letters of the text.

#### Returns number
- set spacing(arg: number): voidSets the spacing between the letters of the text. Only works for ELEMENTTYPE_TEXT types.

#### Parameters
arg: number

#### Returns void

### sprite
- get sprite(): SpriteGets the sprite to render.

#### Returns Sprite
- set sprite(arg: Sprite): voidSets the sprite to render. Only works for ELEMENTTYPE_IMAGE types which can render
either a texture or a sprite.

#### Parameters
arg: Sprite

#### Returns void

### spriteAsset
- get spriteAsset(): numberGets the id of the sprite asset to render.

#### Returns number
- set spriteAsset(arg: number): voidSets the id of the sprite asset to render. Only works for ELEMENTTYPE_IMAGE types which
can render either a texture or a sprite.

#### Parameters
arg: number

#### Returns void

### spriteFrame
- get spriteFrame(): numberGets the frame of the sprite to render.

#### Returns number
- set spriteFrame(arg: number): voidSets the frame of the sprite to render. Only works for ELEMENTTYPE_IMAGE types who have a
sprite assigned.

#### Parameters
arg: number

#### Returns void

### text
- get text(): stringGets the text to render.

#### Returns string
- set text(arg: string): voidSets the text to render. Only works for ELEMENTTYPE_TEXT types. To override certain
text styling properties on a per-character basis, the text can optionally include markup
tags contained within square brackets. Supported tags are:

`color` - override the element's color property. Examples:

`[color="#ff0000"]red text[/color]`

- `[color="#00ff00"]green text[/color]`

- `[color="#0000ff"]blue text[/color]`

- `outline` - override the element's outlineColor and outlineThickness
properties. Example:

`[outline color="#ffffff" thickness="0.5"]text[/outline]`

- `shadow` - override the element's shadowColor and shadowOffset
properties. Examples:

`[shadow color="#ffffff" offset="0.5"]text[/shadow]`

- `[shadow color="#000000" offsetX="0.1" offsetY="0.2"]text[/shadow]`

Note that markup tags are only processed if the text element's enableMarkup property
is set to true.

#### Parameters
- arg: string

#### Returns void

### textHeight
- get textHeight(): numberGets the height of the text rendered by the component. Only works for
ELEMENTTYPE_TEXT types.

#### Returns number

### texture
- get texture(): TextureGets the texture to render.

#### Returns Texture
- set texture(arg: Texture): voidSets the texture to render. Only works for ELEMENTTYPE_IMAGE types.

#### Parameters
arg: Texture

#### Returns void

### textureAsset
- get textureAsset(): numberGets the id of the texture asset to render.

#### Returns number
- set textureAsset(arg: number): voidSets the id of the texture asset to render. Only works for ELEMENTTYPE_IMAGE types.

#### Parameters
arg: number

#### Returns void

### textWidth
- get textWidth(): numberGets the width of the text rendered by the component. Only works for
ELEMENTTYPE_TEXT types.

#### Returns number

### top
- get top(): numberGets the distance from the top edge of the anchor.

#### Returns number
- set top(value: number): voidSets the distance from the top edge of the anchor. Can be used in combination with a split
anchor to make the component's bottom edge always be 'bottom' units away from the bottom.

#### Parameters
value: number

#### Returns void

### type
- get type(): stringGets the type of the ElementComponent.

#### Returns string
- set type(value: string): voidSets the type of the ElementComponent. Can be:

ELEMENTTYPE_GROUP: The component can be used as a layout mechanism to create
groups of ElementComponents e.g. panels.

- ELEMENTTYPE_IMAGE: The component will render an image

- ELEMENTTYPE_TEXT: The component will render text

#### Parameters
- value: string

#### Returns void

### unicodeConverter
- get unicodeConverter(): booleanGets whether to convert unicode characters.

#### Returns boolean
- set unicodeConverter(arg: boolean): voidSets whether to convert unicode characters. This uses a function registered by
`app.systems.element.registerUnicodeConverter`.

#### Parameters
arg: boolean

#### Returns void

### useInput
- get useInput(): booleanGets whether the component will receive mouse and touch input events.

#### Returns boolean
- set useInput(value: boolean): voidSets whether the component will receive mouse and touch input events.

#### Parameters
value: boolean

#### Returns void

### width
- get width(): numberGets the width of the element.

#### Returns number
- set width(value: number): voidSets the width of the element as set in the editor. Note that in some cases this may not
reflect the true width at which the element is rendered, such as when the element is under
the control of a LayoutGroupComponent. See calculatedWidth in order to
ensure you are reading the true width at which the element will be rendered.

#### Parameters
value: number

#### Returns void

### worldCorners
- get worldCorners(): Vec3[]Gets the array of 4 Vec3s that represent the bottom left, bottom right, top right
and top left corners of the component in world space. Only works for 3D element components.

#### Returns Vec3[]

### wrapLines
- get wrapLines(): booleanGets whether to automatically wrap lines based on the element width.

#### Returns boolean
- set wrapLines(arg: boolean): voidSets whether to automatically wrap lines based on the element width. Only works for
ELEMENTTYPE_TEXT types, and when autoWidth is set to false.

#### Parameters
arg: boolean

#### Returns void

## Methods

### fire
- fire(    name: string,    arg1?: any,    arg2?: any,    arg3?: any,    arg4?: any,    arg5?: any,    arg6?: any,    arg7?: any,    arg8?: any,): EventHandlerFire an event, all additional arguments are passed on to the event listener.

#### Parameters
name: stringName of event to fire.
- `Optional`arg1: anyFirst argument that is passed to the event handler.
- `Optional`arg2: anySecond argument that is passed to the event handler.
- `Optional`arg3: anyThird argument that is passed to the event handler.
- `Optional`arg4: anyFourth argument that is passed to the event handler.
- `Optional`arg5: anyFifth argument that is passed to the event handler.
- `Optional`arg6: anySixth argument that is passed to the event handler.
- `Optional`arg7: anySeventh argument that is passed to the event handler.
- `Optional`arg8: anyEighth argument that is passed to the event handler.

#### Returns EventHandler

Self for chaining.

#### Example

`obj.fire('test', 'This is the message');`Copy

### hasEvent
- hasEvent(name: string): booleanTest if there are any handlers bound to an event name.

#### Parameters
name: stringThe name of the event to test.

#### Returns boolean
True if the object has handlers bound to the specified event name.

#### Example

`obj.on('test', () => {}); // bind an event to 'test'obj.hasEvent('test'); // returns trueobj.hasEvent('hello'); // returns false`Copy

### off
- off(name?: string, callback?: HandleEventCallback, scope?: any): EventHandlerDetach an event handler from an event. If callback is not provided then all callbacks are
unbound from the event, if scope is not provided then all events with the callback will be
unbound.

#### Parameters
`Optional`name: stringName of the event to unbind.
- `Optional`callback: HandleEventCallbackFunction to be unbound.
- `Optional`scope: anyScope that was used as the this when the event is fired.

#### Returns EventHandler
Self for chaining.

#### Example

`const handler = () => {};obj.on('test', handler);obj.off(); // Removes all eventsobj.off('test'); // Removes all events called 'test'obj.off('test', handler); // Removes all handler functions, called 'test'obj.off('test', handler, this); // Removes all handler functions, called 'test' with scope this`Copy

### on
- on(name: string, callback: HandleEventCallback, scope?: any): EventHandleAttach an event handler to an event.

#### Parameters
name: stringName of the event to bind the callback to.
- callback: HandleEventCallbackFunction that is called when event is fired. Note
the callback is limited to 8 arguments.
- `Optional`scope: any = ...Object to use as 'this' when the event is fired, defaults to
current this.

#### Returns EventHandle
Can be used for removing event in the future.

#### Example

`obj.on('test', (a, b) => {    console.log(a + b);});obj.fire('test', 1, 2); // prints 3 to the console`Copy

#### Example
`const evt = obj.on('test', (a, b) => {    console.log(a + b);});// some time laterevt.off();`Copy

### once
- once(name: string, callback: HandleEventCallback, scope?: any): EventHandleAttach an event handler to an event. This handler will be removed after being fired once.

#### Parameters
name: stringName of the event to bind the callback to.
- callback: HandleEventCallbackFunction that is called when event is fired. Note
the callback is limited to 8 arguments.
- `Optional`scope: any = ...Object to use as 'this' when the event is fired, defaults to
current this.

#### Returns EventHandle
Can be used for removing event in the future.

#### Example

`obj.once('test', (a, b) => {    console.log(a + b);});obj.fire('test', 1, 2); // prints 3 to the consoleobj.fire('test', 1, 2); // not going to get handled`Copy

## Events

### StaticEVENT_CLICK
EVENT_CLICK: string = 'click'Fired when the mouse is pressed and released on the component or when a touch starts and
ends on the component. Only fired when useInput is true. The handler is passed an
ElementMouseEvent or ElementTouchEvent.

#### Example

`entity.element.on('click', (event) => {    console.log(`Click event on entity ${entity.name}`);});`Copy

### StaticEVENT_MOUSEDOWN
EVENT_MOUSEDOWN: string = 'mousedown'Fired when the mouse is pressed while the cursor is on the component. Only fired when
useInput is true. The handler is passed an ElementMouseEvent.

#### Example

`entity.element.on('mousedown', (event) => {    console.log(`Mouse down event on entity ${entity.name}`);});`Copy

### StaticEVENT_MOUSEENTER
EVENT_MOUSEENTER: string = 'mouseenter'Fired when the mouse cursor enters the component. Only fired when useInput is true. The
handler is passed an ElementMouseEvent.

#### Example

`entity.element.on('mouseenter', (event) => {    console.log(`Mouse enter event on entity ${entity.name}`);});`Copy

### StaticEVENT_MOUSELEAVE
EVENT_MOUSELEAVE: string = 'mouseleave'Fired when the mouse cursor leaves the component. Only fired when useInput is true. The
handler is passed an ElementMouseEvent.

#### Example

`entity.element.on('mouseleave', (event) => {    console.log(`Mouse leave event on entity ${entity.name}`);});`Copy

### StaticEVENT_MOUSEMOVE
EVENT_MOUSEMOVE: string = 'mousemove'Fired when the mouse cursor is moved on the component. Only fired when useInput is true. The
handler is passed an ElementMouseEvent.

#### Example

`entity.element.on('mousemove', (event) => {    console.log(`Mouse move event on entity ${entity.name}`);});`Copy

### StaticEVENT_MOUSEUP
EVENT_MOUSEUP: string = 'mouseup'Fired when the mouse is released while the cursor is on the component. Only fired when
useInput is true. The handler is passed an ElementMouseEvent.

#### Example

`entity.element.on('mouseup', (event) => {    console.log(`Mouse up event on entity ${entity.name}`);});`Copy

### StaticEVENT_MOUSEWHEEL
EVENT_MOUSEWHEEL: string = 'mousewheel'Fired when the mouse wheel is scrolled on the component. Only fired when useInput is true.
The handler is passed an ElementMouseEvent.

#### Example

`entity.element.on('mousewheel', (event) => {    console.log(`Mouse wheel event on entity ${entity.name}`);});`Copy

### StaticEVENT_TOUCHCANCEL
EVENT_TOUCHCANCEL: string = 'touchcancel'Fired when a touch is canceled on the component. Only fired when useInput is true. The
handler is passed an ElementTouchEvent.

#### Example

`entity.element.on('touchcancel', (event) => {    console.log(`Touch cancel event on entity ${entity.name}`);});`Copy

### StaticEVENT_TOUCHEND
EVENT_TOUCHEND: string = 'touchend'Fired when a touch ends on the component. Only fired when useInput is true. The handler is
passed an ElementTouchEvent.

#### Example

`entity.element.on('touchend', (event) => {    console.log(`Touch end event on entity ${entity.name}`);});`Copy

### StaticEVENT_TOUCHMOVE
EVENT_TOUCHMOVE: string = 'touchmove'Fired when a touch moves after it started touching the component. Only fired when useInput
is true. The handler is passed an ElementTouchEvent.

#### Example

`entity.element.on('touchmove', (event) => {    console.log(`Touch move event on entity ${entity.name}`);});`Copy

### StaticEVENT_TOUCHSTART
EVENT_TOUCHSTART: string = 'touchstart'Fired when a touch starts on the component. Only fired when useInput is true. The handler is
passed an ElementTouchEvent.

#### Example
`entity.element.on('touchstart', (event) => {    console.log(`Touch start event on entity ${entity.name}`);});`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
PropertiesentityscreensystemAccessorsaabbalignmentanchorautoFitHeightautoFitWidthautoHeightautoWidthbatchGroupIdbottomcalculatedHeightcalculatedWidthcanvasCornerscolordrawOrderenabledenableMarkupfitModefontfontAssetfontSizeheightkeylayersleftlineHeightmarginmaskmaterialmaterialAssetmaxFontSizemaxLinesminFontSizeopacityoutlineColoroutlineThicknesspivotpixelsPerUnitrangeEndrangeStartrectrightrtlReorderscreenCornersshadowColorshadowOffsetspacingspritespriteAssetspriteFrametexttextHeighttexturetextureAssettextWidthtoptypeunicodeConverteruseInputwidthworldCornerswrapLinesMethodsfirehasEventoffononceEventsEVENT_CLICKEVENT_MOUSEDOWNEVENT_MOUSEENTEREVENT_MOUSELEAVEEVENT_MOUSEMOVEEVENT_MOUSEUPEVENT_MOUSEWHEELEVENT_TOUCHCANCELEVENT_TOUCHENDEVENT_TOUCHMOVEEVENT_TOUCHSTART