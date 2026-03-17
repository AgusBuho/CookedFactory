# TouchDevice

Source: https://api.playcanvas.com/engine/classes/TouchDevice.html

- TouchDevice

# Class TouchDevice

Manages touch input by handling and dispatching touch events. Extends EventHandler
to fire `touchstart`, `touchend`, `touchmove`, and `touchcancel` events (see TouchEvent).

Detects and processes touch interactions with the attached DOM element, allowing applications
to respond to common touch gestures. The TouchDevice instance must be attached to a DOM element
before it can detect touch events.

Your application's TouchDevice instance is managed and accessible via AppBase#touch.

#### Hierarchy (View Summary)
- EventHandlerTouchDevice

##### Index

### Constructors
constructor

### Methods
attach
detach
fire
hasEvent
off
on
once

### Events
EVENT_TOUCHCANCEL
EVENT_TOUCHEND
EVENT_TOUCHMOVE
EVENT_TOUCHSTART

## Constructors

### constructor
- new TouchDevice(element: Element): TouchDeviceCreate a new touch device and attach it to an element.

#### Parameters
element: ElementThe element to attach listen for events on.

#### Returns TouchDevice

## Methods

### attach
- attach(element: Element): voidAttach a device to an element in the DOM. If the device is already attached to an element
this method will detach it first.

#### Parameters
element: ElementThe element to attach to.

#### Returns void

### detach
- detach(): voidDetach a device from the element it is attached to.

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

### StaticEVENT_TOUCHCANCEL
EVENT_TOUCHCANCEL: string = 'touchcancel'Fired when a touch is interrupted in some way. The exact reasons for canceling a touch can
vary from device to device. For example, a modal alert pops up during the interaction; the
touch point leaves the document area, or there are more touch points than the device
supports, in which case the earliest touch point is canceled. The handler is passed a
TouchEvent.

#### Example

`app.touch.on('touchcancel', (e) => {    console.log(`Touch canceled at position: ${e.x}, ${e.y}`);});`Copy

### StaticEVENT_TOUCHEND
EVENT_TOUCHEND: string = 'touchend'Fired when a touch ends. The handler is passed a TouchEvent.

#### Example

`app.touch.on('touchend', (e) => {    console.log(`Touch ended at position: ${e.x}, ${e.y}`);});`Copy

### StaticEVENT_TOUCHMOVE
EVENT_TOUCHMOVE: string = 'touchmove'Fired when a touch moves. The handler is passed a TouchEvent.

#### Example

`app.touch.on('touchmove', (e) => {    console.log(`Touch moved to position: ${e.x}, ${e.y}`);});`Copy

### StaticEVENT_TOUCHSTART
EVENT_TOUCHSTART: string = 'touchstart'Fired when a touch starts. The handler is passed a TouchEvent.

#### Example
`app.touch.on('touchstart', (e) => {    console.log(`Touch started at position: ${e.x}, ${e.y}`);});`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorMethodsattachdetachfirehasEventoffononceEventsEVENT_TOUCHCANCELEVENT_TOUCHENDEVENT_TOUCHMOVEEVENT_TOUCHSTART