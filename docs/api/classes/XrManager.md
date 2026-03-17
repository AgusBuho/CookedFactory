# XrManager

Source: https://api.playcanvas.com/engine/classes/XrManager.html

- XrManager

# Class XrManager

XrManager provides a comprehensive interface for WebXR integration in PlayCanvas applications.
It manages the full lifecycle of XR sessions (VR/AR), handles device capabilities, and provides
access to various XR features through specialized subsystems.

In order for XR to be available, ensure that your application is served over HTTPS or localhost.

The AppBase class automatically creates an instance of this class and makes it available
as AppBase#xr.

#### Hierarchy (View Summary)
- EventHandlerXrManager

##### Index

### Properties
anchors
domOverlay
hitTest
imageTracking
input
lightEstimation
meshDetection
planeDetection
views

### Accessors
active
camera
fixedFoveation
framebufferScaleFactor
frameRate
session
spaceType
supported
supportedFrameRates
type

### Methods
end
fire
hasEvent
initiateRoomCapture
isAvailable
off
on
once
start
updateTargetFrameRate

### Events
EVENT_AVAILABLE
EVENT_END
EVENT_ERROR
EVENT_START
EVENT_UPDATE

## Properties

### anchors
anchors: XrAnchors
Provides access to Anchors.

### domOverlay
domOverlay: XrDomOverlay
Provides access to DOM overlay capabilities.

### hitTest
hitTest: XrHitTest
Provides the ability to perform hit tests on the representation of real world geometry
of the underlying AR system.

### imageTracking
imageTracking: XrImageTracking
Provides access to image tracking capabilities.

### input
input: XrInput
Provides access to Input Sources.

### lightEstimation
lightEstimation: XrLightEstimation
Provides access to light estimation capabilities.

### meshDetection
meshDetection: XrMeshDetection
Provides access to mesh detection capabilities.

### planeDetection
planeDetection: XrPlaneDetection
Provides access to plane detection capabilities.

### views
views: XrViews
Provides access to views and their capabilities.

## Accessors

### active
- get active(): booleanTrue if XR session is running.

#### Returns boolean

### camera
- get camera(): Entity | nullActive camera for which XR session is running or null.

#### Returns Entity | null

### fixedFoveation
- get fixedFoveation(): number | nullGets the current fixed foveation level, which is between 0 and 1. 0 is no forveation and 1
is highest foveation. If fixed foveation is not supported, this value returns null.

#### Returns number | null
- set fixedFoveation(value: number | null): voidSet fixed foveation to the value between 0 and 1. Where 0 is no foveation and 1 is highest
foveation. It only can be set during an active XR session. Fixed foveation will reduce the
resolution of the back buffer at the edges of the screen, which can improve rendering
performance.

#### Parameters
value: number | null

#### Returns void

### framebufferScaleFactor
- get framebufferScaleFactor(): numberFramebuffer scale factor. This value is read-only and can only be set when starting a new
XR session.

#### Returns number

### frameRate
- get frameRate(): number | nullXR session frameRate or null if this information is not available. This value can change
during an active XR session.

#### Returns number | null

### session
- get session(): XRSession | nullProvides access to XRSession of WebXR.

#### Returns XRSession | null

### spaceType
- get spaceType(): string | nullReturns reference space type of currently running XR session or null if no session is
running. Can be any of XRSPACE_*.

#### Returns string | null

### supported
- get supported(): booleanTrue if XR is supported.

#### Returns boolean

### supportedFrameRates
- get supportedFrameRates(): number[] | nullList of supported frame rates, or null if this data is not available.

#### Returns number[] | null

### type
- get type(): string | nullReturns type of currently running XR session or null if no session is running. Can be any of
XRTYPE_*.

#### Returns string | null

## Methods

### end
- end(callback?: XrErrorCallback): voidAttempts to end XR session and optionally fires callback when session is ended or failed to
end.

#### Parameters
`Optional`callback: XrErrorCallbackOptional callback function called once session is
ended. The callback has one argument Error - it is null if successfully ended XR session.

#### Returns void

#### Example

`app.keyboard.on('keydown', (evt) => {    if (evt.key === pc.KEY_ESCAPE && app.xr.active) {        app.xr.end();    }});`Copy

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

### initiateRoomCapture
- initiateRoomCapture(callback: XrRoomCaptureCallback): voidInitiate manual room capture. If the underlying XR system supports manual capture of the
room, it will start the capturing process, which can affect plane and mesh detection,
and improve hit-test quality against real-world geometry.

#### Parameters
callback: XrRoomCaptureCallbackCallback that will be fired once capture is complete
or failed.

#### Returns void

#### Example
`this.app.xr.initiateRoomCapture((err) => {    if (err) {        // capture failed        return;    }    // capture was successful});`Copy

### isAvailable
- isAvailable(type: string): booleanCheck if the specified type of session is available.

#### Parameters
type: stringSession type. Can be one of the following:

XRTYPE_INLINE: Inline - always available type of session. It has limited features
availability and is rendered into HTML element.

- XRTYPE_VR: Immersive VR - session that provides exclusive access to VR device with
best available tracking features.

- XRTYPE_AR: Immersive AR - session that provides exclusive access to VR/AR device
that is intended to be blended with real-world environment.

#### Returns boolean
True if the specified session type is available.

#### Example

`if (app.xr.isAvailable(pc.XRTYPE_VR)) {    // VR is available}`Copy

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

### start
- start(    camera: CameraComponent,    type: string,    spaceType: string,    options?: {        anchors?: boolean;        callback?: XrErrorCallback;        depthSensing?: { dataFormatPreference?: string; usagePreference?: string };        framebufferScaleFactor?: number;        imageTracking?: boolean;        meshDetection?: boolean;        optionalFeatures?: string[];        planeDetection?: boolean;    },): voidAttempts to start XR session for provided CameraComponent and optionally fires
callback when session is created or failed to create. Integrated XR APIs need to be enabled
by providing relevant options.
Note that the start method needs to be called in response to user action, such as a button
click. It will not work if called in response to a timer or other event.

#### Parameters
camera: CameraComponentIt will be used to render XR session and manipulated based
on pose tracking.
- type: stringSession type. Can be one of the following:

XRTYPE_INLINE: Inline - always available type of session. It has limited features
availability and is rendered into HTML element.

- XRTYPE_VR: Immersive VR - session that provides exclusive access to VR device with
best available tracking features.

- XRTYPE_AR: Immersive AR - session that provides exclusive access to VR/AR device
that is intended to be blended with real-world environment.

- spaceType: stringReference space type. Can be one of the following:

XRSPACE_VIEWER: Viewer - always supported space with some basic tracking
capabilities.

- XRSPACE_LOCAL: Local - represents a tracking space with a native origin near the
viewer at the time of creation. It is meant for seated or basic local XR sessions.

- XRSPACE_LOCALFLOOR: Local Floor - represents a tracking space with a native origin
at the floor in a safe position for the user to stand. The y axis equals 0 at floor level.
Floor level value might be estimated by the underlying platform. It is meant for seated or
basic local XR sessions.

- XRSPACE_BOUNDEDFLOOR: Bounded Floor - represents a tracking space with its native
origin at the floor, where the user is expected to move within a pre-established boundary.

- XRSPACE_UNBOUNDED: Unbounded - represents a tracking space where the user is
expected to move freely around their environment, potentially long distances from their
starting point.

- `Optional`options: {    anchors?: boolean;    callback?: XrErrorCallback;    depthSensing?: { dataFormatPreference?: string; usagePreference?: string };    framebufferScaleFactor?: number;    imageTracking?: boolean;    meshDetection?: boolean;    optionalFeatures?: string[];    planeDetection?: boolean;}Object with additional options for XR session initialization.

##### Optionalanchors?: boolean
Set to true to attempt to enable
XrAnchors.
- ##### Optionalcallback?: XrErrorCallback
Optional callback function called once session
is started. The callback has one argument Error - it is null if successfully started XR
session.
- ##### OptionaldepthSensing?: { dataFormatPreference?: string; usagePreference?: string }
Optional object with parameters to attempt to enable
depth sensing.

##### OptionaldataFormatPreference?: string
Optional data format
preference for depth sensing, can be 'luminance-alpha' or 'float32'
(XRDEPTHSENSINGFORMAT_*), defaults to 'luminance-alpha'. Most preferred and supported will
be chosen by the underlying depth sensing system.
- ##### OptionalusagePreference?: string
Optional usage preference for depth
sensing, can be 'cpu-optimized' or 'gpu-optimized' (XRDEPTHSENSINGUSAGE_*), defaults to
'cpu-optimized'. Most preferred and supported will be chosen by the underlying depth sensing
system.

- ##### OptionalframebufferScaleFactor?: number
Framebuffer scale factor should
be higher than 0.0, by default 1.0 (no scaling). A value of 0.5 will reduce the resolution
of an XR session in half, and a value of 2.0 will double the resolution.
- ##### OptionalimageTracking?: boolean
Set to true to attempt to enable
XrImageTracking.
- ##### OptionalmeshDetection?: boolean
Set to true to attempt to enable
XrMeshDetection.
- ##### OptionaloptionalFeatures?: string[]
Optional features for XRSession start. It is
used for getting access to additional WebXR spec extensions.
- ##### OptionalplaneDetection?: boolean
Set to true to attempt to enable
XrPlaneDetection.

#### Returns void

#### Example
`button.on('click', () => {    app.xr.start(camera, pc.XRTYPE_VR, pc.XRSPACE_LOCALFLOOR);});`Copy

#### Example
`button.on('click', () => {    app.xr.start(camera, pc.XRTYPE_AR, pc.XRSPACE_LOCALFLOOR, {        anchors: true,        imageTracking: true,        depthSensing: { }    });});`Copy

### updateTargetFrameRate
- updateTargetFrameRate(frameRate: number, callback?: Function): voidUpdate target frame rate of an XR session to one of supported value provided by
supportedFrameRates list.

#### Parameters
frameRate: numberTarget frame rate. It should be any value from the list
of supportedFrameRates.
- `Optional`callback: FunctionCallback that will be called when frameRate has been
updated or failed to update with error provided.

#### Returns void

## Events

### StaticEVENT_AVAILABLE
EVENT_AVAILABLE: string = 'available'Fired when availability of the XR type is changed. This event is available in two
forms. They are as follows:

- `available` - Fired when availability of any XR type is changed. The handler is passed
the session type that has changed availability and a boolean representing the availability.

- `available:[type]` - Fired when availability of specific XR type is changed. The handler
is passed a boolean representing the availability.

#### Example

`app.xr.on('available', (type, available) => {    console.log(`XR type ${type} is now ${available ? 'available' : 'unavailable'}`);});`Copy

#### Example
`app.xr.on(`available:${pc.XRTYPE_VR}`, (available) => {    console.log(`XR type VR is now ${available ? 'available' : 'unavailable'}`);});`Copy

### StaticEVENT_END
EVENT_END: string = 'end'Fired when XR session is ended.

#### Example

`app.xr.on('end', () => {    // XR session has ended});`Copy

### StaticEVENT_ERROR
EVENT_ERROR: string = 'error'Fired when XR session is failed to start or failed to check for session type support. The handler
is passed the Error
object related to failure of session start or check of session type support.

#### Example

`app.xr.on('error', (error) => {    console.error(error.message);});`Copy

### StaticEVENT_START
EVENT_START: string = 'start'Fired when XR session is started.

#### Example

`app.xr.on('start', () => {    // XR session has started});`Copy

### StaticEVENT_UPDATE
EVENT_UPDATE: string = 'update'Fired when XR session is updated, providing relevant XRFrame object. The handler is passed
XRFrame object that can be used
for interfacing directly with WebXR APIs.

#### Example
`app.xr.on('update', (frame) => {    console.log('XR frame updated');});`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
PropertiesanchorsdomOverlayhitTestimageTrackinginputlightEstimationmeshDetectionplaneDetectionviewsAccessorsactivecamerafixedFoveationframebufferScaleFactorframeRatesessionspaceTypesupportedsupportedFrameRatestypeMethodsendfirehasEventinitiateRoomCaptureisAvailableoffononcestartupdateTargetFrameRateEventsEVENT_AVAILABLEEVENT_ENDEVENT_ERROREVENT_STARTEVENT_UPDATE