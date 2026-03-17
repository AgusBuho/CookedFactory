# SoundComponent

Source: https://api.playcanvas.com/engine/classes/SoundComponent.html

- SoundComponent

# Class SoundComponent

The SoundComponent enables an Entity to play audio. The SoundComponent can manage
multiple SoundSlots, each of which can play a different audio asset with its own set
of properties such as volume, pitch, and looping behavior.

The SoundComponent supports positional audio, meaning that the sound can be played relative
to the Entity's position in 3D space. This is useful for creating immersive audio experiences
where the sound's volume and panning are affected by the listener's position and orientation.
Positional audio requires that an Entity with an AudioListenerComponent be added to the
scene.

You should never need to use the SoundComponent constructor directly. To add a SoundComponent
to an Entity, use Entity#addComponent:

`const entity = new pc.Entity();entity.addComponent('sound', {    volume: 0.8,    positional: true});`Copy

Once the SoundComponent is added to the entity, you can access it via the Entity#sound
property:

`entity.sound.volume = 0.9;  // Set the volume for all soundsconsole.log(entity.sound.volume); // Get the volume and print it`Copy

Add individual sounds by creating sound slots on the component:

`entity.sound.addSlot('beep', {    asset: asset});`Copy

Relevant Engine API examples:

- Positional Sound

#### Hierarchy (View Summary)
- ComponentSoundComponent

##### Index

### Properties
entity
system

### Accessors
distanceModel
enabled
maxDistance
pitch
positional
refDistance
rollOffFactor
slots
volume

### Methods
addSlot
fire
hasEvent
isLoaded
isPaused
isPlaying
isStopped
off
on
once
pause
play
removeSlot
resume
slot
stop

### Events
EVENT_END
EVENT_PAUSE
EVENT_PLAY
EVENT_RESUME
EVENT_STOP

## Properties

### entity
entity: Entity
The Entity that this Component is attached to.

### system
system: ComponentSystem
The ComponentSystem used to create this Component.

## Accessors

### distanceModel
- get distanceModel(): stringGets which algorithm to use to reduce the volume of the sound as it moves away from the
listener.

#### Returns string
- set distanceModel(value: string): voidSets which algorithm to use to reduce the volume of the sound as it moves away from the
listener. Can be:

DISTANCE_LINEAR

- DISTANCE_INVERSE

- DISTANCE_EXPONENTIAL

Defaults to DISTANCE_LINEAR.

#### Parameters
- value: string

#### Returns void

### enabled
- get enabled(): booleanGets the enabled state of the component.

#### Returns boolean
- set enabled(arg: boolean): voidSets the enabled state of the component.

#### Parameters
arg: boolean

#### Returns void

### maxDistance
- get maxDistance(): numberGets the maximum distance from the listener at which audio falloff stops.

#### Returns number
- set maxDistance(value: number): voidSets the maximum distance from the listener at which audio falloff stops. Note that the
volume of the audio is not 0 after this distance, but just doesn't fall off anymore.
Defaults to 10000.

#### Parameters
value: number

#### Returns void

### pitch
- get pitch(): numberGets the pitch modifier to play the audio with.

#### Returns number
- set pitch(value: number): voidSets the pitch modifier to play the audio with. Must be larger than 0.01. Defaults to 1.

#### Parameters
value: number

#### Returns void

### positional
- get positional(): booleanGets whether the component plays positional sound.

#### Returns boolean
- set positional(newValue: boolean): voidSets whether the component plays positional sound. If true, the audio will play back at the
location of the Entity in space, so the audio will be affected by the position of the
AudioListenerComponent. Defaults to true.

#### Parameters
newValue: boolean

#### Returns void

### refDistance
- get refDistance(): numberGets the reference distance for reducing volume as the sound source moves further from the
listener.

#### Returns number
- set refDistance(value: number): voidSets the reference distance for reducing volume as the sound source moves further from the
listener. Defaults to 1.

#### Parameters
value: number

#### Returns void

### rollOffFactor
- get rollOffFactor(): numberGets the factor used in the falloff equation.

#### Returns number
- set rollOffFactor(value: number): voidSets the factor used in the falloff equation. Defaults to 1.

#### Parameters
value: number

#### Returns void

### slots
- get slots(): {}Gets a dictionary that contains the SoundSlots managed by this SoundComponent.

#### Returns {}
- set slots(newValue: {}): voidSets a dictionary that contains the SoundSlots managed by this SoundComponent.

#### Parameters
newValue: {}

#### Returns void

### volume
- get volume(): numberGets the volume modifier to play the audio with.

#### Returns number
- set volume(value: number): voidSets the volume modifier to play the audio with. In range 0-1. Defaults to 1.

#### Parameters
value: number

#### Returns void

## Methods

### addSlot
- addSlot(    name: string,    options?: {        asset?: number;        autoPlay?: boolean;        duration?: number;        loop?: boolean;        overlap?: boolean;        pitch?: number;        startTime?: number;        volume?: number;    },): SoundSlot| nullCreates a new SoundSlot with the specified name.

#### Parameters
name: stringThe name of the slot.
- `Optional`options: {    asset?: number;    autoPlay?: boolean;    duration?: number;    loop?: boolean;    overlap?: boolean;    pitch?: number;    startTime?: number;    volume?: number;}Settings for the slot.

##### Optionalasset?: number
The asset id of the audio asset that is going to be played
by this slot.
- ##### OptionalautoPlay?: boolean
If true, the slot will start playing as soon as its
audio asset is loaded. Defaults to false.
- ##### Optionalduration?: number
The duration of the sound that the slot will play
starting from startTime. Defaults to `null` which means play to end of the sound.
- ##### Optionalloop?: boolean
If true, the sound will restart when it reaches the end.
Defaults to false.
- ##### Optionaloverlap?: boolean
If true, then sounds played from slot will be played
independently of each other. Otherwise the slot will first stop the current sound before
starting the new one. Defaults to false.
- ##### Optionalpitch?: number
The relative pitch. Defaults to 1 (plays at normal pitch).
- ##### OptionalstartTime?: number
The start time from which the sound will start playing.
Defaults to 0 to start at the beginning.
- ##### Optionalvolume?: number
The playback volume, between 0 and 1. Defaults to 1.

#### Returns SoundSlot | null

The new slot or null if the slot already exists.

#### Example

`// get an asset by idconst asset = app.assets.get(10);// add a slotthis.entity.sound.addSlot('beep', {    asset: asset});// playthis.entity.sound.play('beep');`Copy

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

### isLoaded
- isLoaded(name: string): booleanReturns true if the asset of the slot with the specified name is loaded..

#### Parameters
name: stringThe name of the SoundSlot to look for.

#### Returns boolean
True if the slot with the specified name exists and its asset is loaded.

### isPaused
- isPaused(name: string): booleanReturns true if the slot with the specified name is currently paused.

#### Parameters
name: stringThe name of the SoundSlot to look for.

#### Returns boolean

True if the slot with the specified name exists and is currently paused.

### isPlaying
- isPlaying(name: string): booleanReturns true if the slot with the specified name is currently playing.

#### Parameters
name: stringThe name of the SoundSlot to look for.

#### Returns boolean

True if the slot with the specified name exists and is currently playing.

### isStopped
- isStopped(name: string): booleanReturns true if the slot with the specified name is currently stopped.

#### Parameters
name: stringThe name of the SoundSlot to look for.

#### Returns boolean

True if the slot with the specified name exists and is currently stopped.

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

### pause
- pause(name?: string): voidPauses playback of the slot with the specified name. If the name is undefined then all slots
currently played will be paused. The slots can be resumed by calling SoundComponent#resume.

#### Parameters
`Optional`name: stringThe name of the slot to pause. Leave undefined to pause everything.

#### Returns void

#### Example
`// pause all soundsthis.entity.sound.pause();// pause a specific soundthis.entity.sound.pause('beep');`Copy

### play
- play(name: string): SoundInstance | nullBegins playing the sound slot with the specified name. The slot will restart playing if it
is already playing unless the overlap field is true in which case a new sound will be
created and played.

#### Parameters
name: stringThe name of the SoundSlot to play.

#### Returns SoundInstance | null
The sound instance that will be played. Returns null if the
component or its parent entity is disabled or if the SoundComponent has no slot with the
specified name.

#### Example

`// get asset by idconst asset = app.assets.get(10);// create a slot and play itthis.entity.sound.addSlot('beep', {    asset: asset});this.entity.sound.play('beep');`Copy

### removeSlot
- removeSlot(name: string): voidRemoves the SoundSlot with the specified name.

#### Parameters
name: stringThe name of the slot.

#### Returns void

#### Example
`// remove a slot called 'beep'this.entity.sound.removeSlot('beep');`Copy

### resume
- resume(name?: string): voidResumes playback of the sound slot with the specified name if it's paused. If no name is
specified all slots will be resumed.

#### Parameters
`Optional`name: stringThe name of the slot to resume. Leave undefined to resume everything.

#### Returns void

#### Example
`// resume all soundsthis.entity.sound.resume();// resume a specific soundthis.entity.sound.resume('beep');`Copy

### slot
- slot(name: string): SoundSlot | undefinedReturns the slot with the specified name.

#### Parameters
name: stringThe name of the slot.

#### Returns SoundSlot | undefined
The slot.

#### Example

`// get a slot and set its volumethis.entity.sound.slot('beep').volume = 0.5;`Copy

### stop
- stop(name?: string): voidStops playback of the sound slot with the specified name if it's paused. If no name is
specified all slots will be stopped.

#### Parameters
`Optional`name: stringThe name of the slot to stop. Leave undefined to stop everything.

#### Returns void

#### Example
`// stop all soundsthis.entity.sound.stop();// stop a specific soundthis.entity.sound.stop('beep');`Copy

## Events

### StaticEVENT_END
EVENT_END: string = 'end'Fired when a sound instance stops playing because it reached its end. The handler is passed
the SoundSlot and the SoundInstance that ended.

#### Example

`entity.sound.on('end', (slot, instance) => {    console.log(`Sound ${slot.name} ended`);});`Copy

### StaticEVENT_PAUSE
EVENT_PAUSE: string = 'pause'Fired when a sound instance is paused. The handler is passed the SoundSlot and the
SoundInstance that was paused.

#### Example

`entity.sound.on('pause', (slot, instance) => {    console.log(`Sound ${slot.name} paused`);});`Copy

### StaticEVENT_PLAY
EVENT_PLAY: string = 'play'Fired when a sound instance starts playing. The handler is passed the SoundSlot and
the SoundInstance that started playing.

#### Example

`entity.sound.on('play', (slot, instance) => {    console.log(`Sound ${slot.name} started playing`);});`Copy

### StaticEVENT_RESUME
EVENT_RESUME: string = 'resume'Fired when a sound instance is resumed. The handler is passed the SoundSlot and the
SoundInstance that was resumed.

#### Example

`entity.sound.on('resume', (slot, instance) => {    console.log(`Sound ${slot.name} resumed`);});`Copy

### StaticEVENT_STOP
EVENT_STOP: string = 'stop'Fired when a sound instance is stopped. The handler is passed the SoundSlot and the
SoundInstance that was stopped.

#### Example
`entity.sound.on('stop', (slot, instance) => {    console.log(`Sound ${slot.name} stopped`);});`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
PropertiesentitysystemAccessorsdistanceModelenabledmaxDistancepitchpositionalrefDistancerollOffFactorslotsvolumeMethodsaddSlotfirehasEventisLoadedisPausedisPlayingisStoppedoffononcepauseplayremoveSlotresumeslotstopEventsEVENT_ENDEVENT_PAUSEEVENT_PLAYEVENT_RESUMEEVENT_STOP