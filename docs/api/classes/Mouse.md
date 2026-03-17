# Mouse

Source: https://api.playcanvas.com/engine/classes/Mouse.html

- Mouse

# Class Mouse

Manages mouse input by tracking button states and dispatching events. Extends EventHandler
to fire `mousedown`, `mouseup`, `mousemove` and `mousewheel` events (see MouseEvent).

Allows the state of mouse buttons to be queried to check if they are currently pressed or were
pressed/released since the last update. Provides methods to enable/disable pointer lock for
raw mouse movement input and control over the context menu. The Mouse instance must be attached
to a DOM element before it can detect mouse events.

Your application's Mouse instance is managed and accessible via AppBase#mouse.

#### Hierarchy (View Summary)
- EventHandlerMouse

##### Index

### Constructors
constructor

### Methods
attach
detach
disableContextMenu
disablePointerLock
enableContextMenu
enablePointerLock
fire
hasEvent
isPressed
off
on
once
update
wasPressed
wasReleased
isPointerLocked

### Events
EVENT_MOUSEDOWN
EVENT_MOUSEMOVE
EVENT_MOUSEUP
EVENT_MOUSEWHEEL

## Constructors

### constructor
- new Mouse(element?: Element): MouseCreate a new Mouse instance.

#### Parameters
`Optional`element: ElementThe Element that the mouse events are attached to.

#### Returns Mouse

## Methods

### attach
- attach(element: Element): voidAttach mouse events to an Element.

#### Parameters
element: ElementThe DOM element to attach the mouse to.

#### Returns void

### detach
- detach(): voidRemove mouse events from the element that it is attached to.

#### Returns void

### disableContextMenu
- disableContextMenu(): voidDisable the context menu usually activated with right-click.

#### Returns void

### disablePointerLock
- disablePointerLock(success?: LockMouseCallback): voidReturn control of the mouse cursor to the user.

#### Parameters
`Optional`success: LockMouseCallbackFunction called when the mouse lock is disabled.

#### Returns void

### enableContextMenu
- enableContextMenu(): voidEnable the context menu usually activated with right-click. This option is active by
default.

#### Returns void

### enablePointerLock
- enablePointerLock(success?: LockMouseCallback, error?: LockMouseCallback): voidRequest that the browser hides the mouse cursor and locks the mouse to the element. Allowing
raw access to mouse movement input without risking the mouse exiting the element. Notes:

In some browsers this will only work when the browser is running in fullscreen mode. See
Fullscreen API for
more details.

- Enabling pointer lock can only be initiated by a user action e.g. in the event handler for
a mouse or keyboard input.

#### Parameters
- `Optional`success: LockMouseCallbackFunction called if the request for mouse lock is
successful.
- `Optional`error: LockMouseCallbackFunction called if the request for mouse lock is
unsuccessful.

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
- isPressed(button: number): booleanReturns true if the mouse button is currently pressed.

#### Parameters
button: numberThe mouse button to test. Can be:

MOUSEBUTTON_LEFT

- MOUSEBUTTON_MIDDLE

- MOUSEBUTTON_RIGHT

#### Returns boolean
True if the mouse button is current pressed.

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

### update
- update(): voidUpdate method, should be called once per frame.

#### Returns void

### wasPressed
- wasPressed(button: number): booleanReturns true if the mouse button was pressed this frame (since the last call to update).

#### Parameters
button: numberThe mouse button to test. Can be:

MOUSEBUTTON_LEFT

- MOUSEBUTTON_MIDDLE

- MOUSEBUTTON_RIGHT

#### Returns boolean
True if the mouse button was pressed since the last update.

### wasReleased
- wasReleased(button: number): booleanReturns true if the mouse button was released this frame (since the last call to update).

#### Parameters
button: numberThe mouse button to test. Can be:

MOUSEBUTTON_LEFT

- MOUSEBUTTON_MIDDLE

- MOUSEBUTTON_RIGHT

#### Returns boolean

True if the mouse button was released since the last update.

### StaticisPointerLocked
- isPointerLocked(): booleanCheck if the mouse pointer has been locked, using Mouse#enablePointerLock.

#### Returns boolean
True if locked.

## Events

### StaticEVENT_MOUSEDOWN
EVENT_MOUSEDOWN: string = 'mousedown'
Fired when a mouse button is pressed. The handler is passed a MouseEvent.

#### Example

`app.mouse.on('mousedown', (e) => {    console.log(`The ${e.button} button was pressed at position: ${e.x}, ${e.y}`);});`Copy

### StaticEVENT_MOUSEMOVE
EVENT_MOUSEMOVE: string = 'mousemove'Fired when the mouse is moved. The handler is passed a MouseEvent.

#### Example

`app.mouse.on('mousemove', (e) => {    console.log(`Current mouse position is: ${e.x}, ${e.y}`);});`Copy

### StaticEVENT_MOUSEUP
EVENT_MOUSEUP: string = 'mouseup'Fired when a mouse button is released. The handler is passed a MouseEvent.

#### Example

`app.mouse.on('mouseup', (e) => {    console.log(`The ${e.button} button was released at position: ${e.x}, ${e.y}`);});`Copy

### StaticEVENT_MOUSEWHEEL
EVENT_MOUSEWHEEL: string = 'mousewheel'Fired when a mouse wheel is moved. The handler is passed a MouseEvent.

#### Example
`app.mouse.on('mousewheel', (e) => {    console.log(`The mouse wheel was moved by ${e.wheelDelta}`);});`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorMethodsattachdetachdisableContextMenudisablePointerLockenableContextMenuenablePointerLockfirehasEventisPressedoffononceupdatewasPressedwasReleasedisPointerLockedEventsEVENT_MOUSEDOWNEVENT_MOUSEMOVEEVENT_MOUSEUPEVENT_MOUSEWHEEL