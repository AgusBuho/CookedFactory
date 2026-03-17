# GamePads

Source: https://api.playcanvas.com/engine/classes/GamePads.html

- GamePads

# Class GamePads

Input handler for accessing GamePad input.

#### Hierarchy (View Summary)
- EventHandlerGamePads

##### Index

### Constructors
constructor

### Properties
current
gamepadsSupported

### Methods
findById
findByIndex
fire
getAxis
getMap
hasEvent
isPressed
off
on
once
poll
pulse
pulseAll
wasPressed
wasReleased

### Events
EVENT_GAMEPADCONNECTED
EVENT_GAMEPADDISCONNECTED

## Constructors

### constructor
- new GamePads(): GamePadsCreate a new GamePads instance.

#### Returns GamePads

## Properties

### current
current: GamePad[]
The list of current gamepads.

### gamepadsSupported
gamepadsSupported: boolean
Whether gamepads are supported by this device.

## Methods

### findById
- findById(id: string): GamePad | nullFind a connected GamePad from its identifier.

#### Parameters
id: stringThe identifier to search for.

#### Returns GamePad | null

The GamePad with the matching identifier or null if no gamepad is found or the gamepad is not connected.

### findByIndex
- findByIndex(index: number): GamePad | nullFind a connected GamePad from its device index.

#### Parameters
index: numberThe device index to search for.

#### Returns GamePad | null

The GamePad with the matching device index or null if no gamepad is found or the gamepad is not connected.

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

### getAxis
- getAxis(orderIndex: number, axis: number): numberGet the value of one of the analog axes of the pad.

#### Parameters
orderIndex: numberThe index of the pad to check, use constants PAD_1, PAD_2, etc. For gamepad index call the function from the pad.
- axis: numberThe axis to get the value of, use constants PAD_L_STICK_X, etc.

#### Returns number
The value of the axis between -1 and 1.

### getMap
- getMap(pad: Gamepad): anyRetrieve the order for buttons and axes for given HTML5 Gamepad.

#### Parameters
pad: GamepadThe HTML5 Gamepad object.

#### Returns any

Object defining the order of buttons and axes for given HTML5 Gamepad.

### hasEvent
- hasEvent(name: string): booleanTest if there are any handlers bound to an event name.

#### Parameters
name: stringThe name of the event to test.

#### Returns boolean

True if the object has handlers bound to the specified event name.

#### Example

`obj.on('test', () => {}); // bind an event to 'test'obj.hasEvent('test'); // returns trueobj.hasEvent('hello'); // returns false`Copy

### isPressed
- isPressed(orderIndex: number, button: number): booleanReturns true if the button on the pad requested is pressed.

#### Parameters
orderIndex: numberThe order index of the pad to check, use constants PAD_1, PAD_2, etc. For gamepad index call the function from the pad.
- button: numberThe button to test, use constants PAD_FACE_1, etc.

#### Returns boolean
True if the button is pressed.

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

### poll
- poll(pads?: GamePad[]): GamePad[]Poll for the latest data from the gamepad API.

#### Parameters
`Optional`pads: GamePad[] = []An optional array used to receive the gamepads mapping. This
array will be returned by this function.

#### Returns GamePad[]
An array of gamepads and mappings for the model of gamepad that is
attached.

#### Example

`const gamepads = new pc.GamePads();const pads = gamepads.poll();`Copy

### pulse
- pulse(    orderIndex: number,    intensity: number,    duration: number,    options?: {        startDelay?: number;        strongMagnitude?: number;        weakMagnitude?: number;    },): Promise<boolean>Make the gamepad vibrate.

#### Parameters
orderIndex: numberThe index of the pad to check, use constants PAD_1, PAD_2, etc. For gamepad index call the function from the pad.
- intensity: numberIntensity for the vibration in the range 0 to 1.
- duration: numberDuration for the vibration in milliseconds.
- `Optional`options: { startDelay?: number; strongMagnitude?: number; weakMagnitude?: number }Options for special vibration pattern.

##### OptionalstartDelay?: number
Delay before the pattern starts, in milliseconds. Defaults to 0.
- ##### OptionalstrongMagnitude?: number
Intensity for strong actuators in the range 0 to 1. Defaults to intensity.
- ##### OptionalweakMagnitude?: number
Intensity for weak actuators in the range 0 to 1. Defaults to intensity.

#### Returns Promise<boolean>
Return a Promise resulting in true if the pulse was successfully completed.

### pulseAll
- pulseAll(    intensity: number,    duration: number,    options?: {        startDelay?: number;        strongMagnitude?: number;        weakMagnitude?: number;    },): Promise<boolean[]>Make all gamepads vibrate.

#### Parameters
intensity: numberIntensity for the vibration in the range 0 to 1.
- duration: numberDuration for the vibration in milliseconds.
- `Optional`options: { startDelay?: number; strongMagnitude?: number; weakMagnitude?: number }Options for special vibration pattern.

##### OptionalstartDelay?: number
Delay before the pattern starts, in milliseconds. Defaults to 0.
- ##### OptionalstrongMagnitude?: number
Intensity for strong actuators in the range 0 to 1. Defaults to intensity.
- ##### OptionalweakMagnitude?: number
Intensity for weak actuators in the range 0 to 1. Defaults to intensity.

#### Returns Promise<boolean[]>

Return a Promise resulting in an array of booleans defining if the pulse was successfully completed for every gamepads.

### wasPressed
- wasPressed(orderIndex: number, button: number): booleanReturns true if the button was pressed since the last frame.

#### Parameters
orderIndex: numberThe index of the pad to check, use constants PAD_1, PAD_2, etc. For gamepad index call the function from the pad.
- button: numberThe button to test, use constants PAD_FACE_1, etc.

#### Returns boolean

True if the button was pressed since the last frame.

### wasReleased
- wasReleased(orderIndex: number, button: number): booleanReturns true if the button was released since the last frame.

#### Parameters
orderIndex: numberThe index of the pad to check, use constants PAD_1, PAD_2, etc. For gamepad index call the function from the pad.
- button: numberThe button to test, use constants PAD_FACE_1, etc.

#### Returns boolean

True if the button was released since the last frame.

## Events

### StaticEVENT_GAMEPADCONNECTED
EVENT_GAMEPADCONNECTED: string = 'gamepadconnected'
Fired when a gamepad is connected. The handler is passed the GamePad object that was
connected.

#### Example

`const onPadConnected = (pad) => {    if (!pad.mapping) {        // Map the gamepad as the system could not find the proper map.    } else {        // Make the gamepad pulse.    }};app.keyboard.on("gamepadconnected", onPadConnected, this);`Copy

### StaticEVENT_GAMEPADDISCONNECTED
EVENT_GAMEPADDISCONNECTED: string = 'gamepaddisconnected'Fired when a gamepad is disconnected. The handler is passed the GamePad object that
was disconnected.

#### Example
`const onPadDisconnected = (pad) => {    // Pause the game.};app.keyboard.on("gamepaddisconnected", onPadDisconnected, this);`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorPropertiescurrentgamepadsSupportedMethodsfindByIdfindByIndexfiregetAxisgetMaphasEventisPressedoffononcepollpulsepulseAllwasPressedwasReleasedEventsEVENT_GAMEPADCONNECTEDEVENT_GAMEPADDISCONNECTED