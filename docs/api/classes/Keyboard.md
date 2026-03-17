# Keyboard

Source: https://api.playcanvas.com/engine/classes/Keyboard.html

- Keyboard

# Class Keyboard

Manages keyboard input by tracking key states and dispatching events. Extends EventHandler
in order to fire `keydown` and `keyup` events (see KeyboardEvent).

Allows the state of individual keys to be queried to check if they are currently pressed or were
pressed/released since the last update. The class automatically handles browser visibility
changes and window blur events by clearing key states. The Keyboard instance must be attached to
a DOM element before it can detect key events.

Your application's Keyboard instance is managed and accessible via AppBase#keyboard.

#### Hierarchy (View Summary)
- EventHandlerKeyboard

##### Index

### Constructors
constructor

### Methods
attach
detach
fire
hasEvent
isPressed
off
on
once
wasPressed
wasReleased

### Events
EVENT_KEYDOWN
EVENT_KEYUP

## Constructors

### constructor
- new Keyboard(    element?: Element | Window,    options?: { preventDefault?: boolean; stopPropagation?: boolean },): KeyboardCreate a new Keyboard instance.

#### Parameters
`Optional`element: Element | WindowElement to attach Keyboard to. Note that elements like
<div> can't accept focus by default. To use keyboard events on an element like this it
must have a value of 'tabindex' e.g. tabindex="0". See
here for more details.
- `Optional`options: { preventDefault?: boolean; stopPropagation?: boolean } = {}Optional options object.

##### OptionalpreventDefault?: boolean
Call preventDefault() in key event handlers.
This stops the default action of the event occurring. e.g. Ctrl+T will not open a new
browser tab.
- ##### OptionalstopPropagation?: boolean
Call stopPropagation() in key event handlers.
This stops the event bubbling up the DOM so no parent handlers will be notified of the
event.

#### Returns Keyboard

#### Example

`// attach keyboard listeners to the windowconst keyboard = new pc.Keyboard(window);`Copy

## Methods

### attach
- attach(element: Element | Window): voidAttach the keyboard event handlers to an Element.

#### Parameters
element: Element | WindowThe element to listen for keyboard events on.

#### Returns void

### detach
- detach(): voidDetach the keyboard event handlers from the element it is attached to.

#### Returns void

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

### isPressed
- isPressed(key: number): booleanReturn true if the key is currently down.

#### Parameters
key: numberThe keyCode of the key to test. See the KEY_* constants.

#### Returns boolean
True if the key was pressed, false if not.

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

### wasPressed
- wasPressed(key: number): booleanReturns true if the key was pressed since the last update.

#### Parameters
key: numberThe keyCode of the key to test. See the KEY_* constants.

#### Returns boolean
True if the key was pressed.

### wasReleased
- wasReleased(key: number): booleanReturns true if the key was released since the last update.

#### Parameters
key: numberThe keyCode of the key to test. See the KEY_* constants.

#### Returns boolean

True if the key was pressed.

## Events

### StaticEVENT_KEYDOWN
EVENT_KEYDOWN: string = 'keydown'
Fired when a key is pressed. The handler is passed a KeyboardEvent.

#### Example

`const onKeyDown = (e) => {    if (e.key === pc.KEY_SPACE) {        // space key pressed    }    e.event.preventDefault(); // Use original browser event to prevent browser action.};app.keyboard.on('keydown', onKeyDown, this);`Copy

### StaticEVENT_KEYUP
EVENT_KEYUP: string = 'keyup'Fired when a key is released. The handler is passed a KeyboardEvent.

#### Example
`const onKeyUp = (e) => {    if (e.key === pc.KEY_SPACE) {        // space key released    }    e.event.preventDefault(); // Use original browser event to prevent browser action.};app.keyboard.on('keyup', onKeyUp, this);`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorMethodsattachdetachfirehasEventisPressedoffononcewasPressedwasReleasedEventsEVENT_KEYDOWNEVENT_KEYUP