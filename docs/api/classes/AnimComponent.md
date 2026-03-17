# AnimComponent

Source: https://api.playcanvas.com/engine/classes/AnimComponent.html

- AnimComponent

# Class AnimComponent

The AnimComponent allows an Entity to playback animations on models and entity
properties.

#### Hierarchy (View Summary)
- ComponentAnimComponent

##### Index

### Properties
entity
system

### Accessors
activate
baseLayer
enabled
layers
normalizeWeights
playable
playing
rootBone
speed

### Methods
addLayer
assignAnimation
findAnimationLayer
fire
getBoolean
getFloat
getInteger
getTrigger
hasEvent
loadStateGraph
off
on
once
rebind
removeNodeAnimations
removeStateGraph
reset
resetTrigger
setBoolean
setFloat
setInteger
setTrigger

## Properties

### entity
entity: Entity
The Entity that this Component is attached to.

### system
system: ComponentSystem
The ComponentSystem used to create this Component.

## Accessors

### activate
- get activate(): booleanGets whether the first animation will begin playing when the scene is loaded.

#### Returns boolean
- set activate(value: boolean): voidSets whether the first animation will begin playing when the scene is loaded.

#### Parameters
value: boolean

#### Returns void

### baseLayer
- get baseLayer(): AnimComponentLayer | nullReturns the base layer of the state graph.

#### Returns AnimComponentLayer | null

### enabled
- get enabled(): booleanGets the enabled state of the component.

#### Returns boolean
- set enabled(arg: boolean): voidSets the enabled state of the component.

#### Parameters
arg: boolean

#### Returns void

### layers
- get layers(): AnimComponentLayer[]Returns the animation layers available in this anim component.

#### Returns AnimComponentLayer[]

### normalizeWeights
- get normalizeWeights(): booleanGets whether the animation component will normalize the weights of its layers by their sum total.

#### Returns boolean
- set normalizeWeights(value: boolean): voidSets whether the animation component will normalize the weights of its layers by their sum total.

#### Parameters
value: boolean

#### Returns void

### playable
- get playable(): booleanReturns whether all component layers are currently playable.

#### Returns boolean

### playing
- get playing(): booleanGets whether to play or pause all animations in the component.

#### Returns boolean
- set playing(value: boolean): voidSets whether to play or pause all animations in the component.

#### Parameters
value: boolean

#### Returns void

### rootBone
- get rootBone(): EntityGets the entity that this anim component should use as the root of the animation hierarchy.

#### Returns Entity
- set rootBone(value: Entity): voidSets the entity that this anim component should use as the root of the animation hierarchy.

#### Parameters
value: Entity

#### Returns void

### speed
- get speed(): numberGets the speed multiplier for animation play back speed.

#### Returns number
- set speed(value: number): voidSets the speed multiplier for animation play back speed. 1.0 is playback at normal speed, 0.0 pauses
the animation.

#### Parameters
value: number

#### Returns void

## Methods

### addLayer
- addLayer(    name: string,    weight?: number,    mask?: any[],    blendType?: string,): AnimComponentLayerAdds a new anim component layer to the anim component.

#### Parameters
name: stringThe name of the layer to create.
- `Optional`weight: numberThe blending weight of the layer. Defaults to 1.
- `Optional`mask: any[]A list of paths to bones in the model which should be animated in
this layer. If omitted the full model is used. Defaults to null.
- `Optional`blendType: stringDefines how properties animated by this layer blend with
animations of those properties in previous layers. Defaults to pc.ANIM_LAYER_OVERWRITE.

#### Returns AnimComponentLayer

The created anim component layer.

### assignAnimation
- assignAnimation(    nodePath: string,    animTrack: AnimTrack,    layerName?: string,    speed?: number,    loop?: boolean,): voidAssociates an animation with a state or blend tree node in the loaded state graph. If all
states are linked and the activate value was set to true then the component will
begin playing. If no state graph is loaded, a default state graph will be created with a
single state based on the provided nodePath parameter.

#### Parameters
nodePath: stringEither the state name or the path to a blend tree node that this
animation should be associated with. Each section of a blend tree path is split using a
period (`.`) therefore state names should not include this character (e.g "MyStateName" or
"MyStateName.BlendTreeNode").
- animTrack: AnimTrackThe animation track that will be assigned to this state and
played whenever this state is active.
- `Optional`layerName: stringThe name of the anim component layer to update. If omitted the
default layer is used. If no state graph has been previously loaded this parameter is
ignored.
- `Optional`speed: number = 1Update the speed of the state you are assigning an animation to.
Defaults to 1.
- `Optional`loop: boolean = trueUpdate the loop property of the state you are assigning an
animation to. Defaults to true.

#### Returns void

### findAnimationLayer
- findAnimationLayer(name: string): AnimComponentLayerFinds an AnimComponentLayer in this component.

#### Parameters
name: stringThe name of the anim component layer to find.

#### Returns AnimComponentLayer

Layer.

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

### getBoolean
- getBoolean(name: string): booleanReturns a boolean parameter value by name.

#### Parameters
name: stringThe name of the boolean to return the value of.

#### Returns boolean
A boolean.

### getFloat
- getFloat(name: string): numberReturns a float parameter value by name.

#### Parameters
name: stringThe name of the float to return the value of.

#### Returns number

A float.

### getInteger
- getInteger(name: string): numberReturns an integer parameter value by name.

#### Parameters
name: stringThe name of the integer to return the value of.

#### Returns number

An integer.

### getTrigger
- getTrigger(name: string): booleanReturns a trigger parameter value by name.

#### Parameters
name: stringThe name of the trigger to return the value of.

#### Returns boolean

A boolean.

### hasEvent
- hasEvent(name: string): booleanTest if there are any handlers bound to an event name.

#### Parameters
name: stringThe name of the event to test.

#### Returns boolean

True if the object has handlers bound to the specified event name.

#### Example

`obj.on('test', () => {}); // bind an event to 'test'obj.hasEvent('test'); // returns trueobj.hasEvent('hello'); // returns false`Copy

### loadStateGraph
- loadStateGraph(stateGraph: any): voidInitializes component animation controllers using the provided state graph.

#### Parameters
stateGraph: anyThe state graph asset to load into the component. Contains the
states, transitions and parameters used to define a complete animation controller.

#### Returns void

#### Example
`entity.anim.loadStateGraph({    "layers": [        {            "name": layerName,            "states": [                {                    "name": "START",                    "speed": 1                },                {                    "name": "Initial State",                    "speed": speed,                    "loop": loop,                    "defaultState": true                }            ],            "transitions": [                {                    "from": "START",                    "to": "Initial State"                }            ]        }    ],    "parameters": {}});`Copy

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

### rebind
- rebind(): voidRebind all of the components layers.

#### Returns void

### removeNodeAnimations
- removeNodeAnimations(nodeName: string, layerName?: string): voidRemoves animations from a node in the loaded state graph.

#### Parameters
nodeName: stringThe name of the node that should have its animation tracks removed.
- `Optional`layerName: stringThe name of the anim component layer to update. If omitted the
default layer is used.

#### Returns void

### removeStateGraph
- removeStateGraph(): voidRemoves all layers from the anim component.

#### Returns void

### reset
- reset(): voidReset all of the components layers and parameters to their initial states. If a layer was
playing before it will continue playing.

#### Returns void

### resetTrigger
- resetTrigger(name: string): voidResets the value of a trigger parameter that was defined in the animation components state
graph to false.

#### Parameters
name: stringThe name of the parameter to set.

#### Returns void

### setBoolean
- setBoolean(name: string, value: boolean): voidSets the value of a boolean parameter that was defined in the animation components state
graph.

#### Parameters
name: stringThe name of the parameter to set.
- value: booleanThe new boolean value to set this parameter to.

#### Returns void

### setFloat
- setFloat(name: string, value: number): voidSets the value of a float parameter that was defined in the animation components state graph.

#### Parameters
name: stringThe name of the parameter to set.
- value: numberThe new float value to set this parameter to.

#### Returns void

### setInteger
- setInteger(name: string, value: number): voidSets the value of an integer parameter that was defined in the animation components state
graph.

#### Parameters
name: stringThe name of the parameter to set.
- value: numberThe new integer value to set this parameter to.

#### Returns void

### setTrigger
- setTrigger(name: string, singleFrame?: boolean): voidSets the value of a trigger parameter that was defined in the animation components state
graph to true.

#### Parameters
name: stringThe name of the parameter to set.
- `Optional`singleFrame: boolean = falseIf true, this trigger will be set back to false at the end
of the animation update. Defaults to false.

#### Returns void

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
PropertiesentitysystemAccessorsactivatebaseLayerenabledlayersnormalizeWeightsplayableplayingrootBonespeedMethodsaddLayerassignAnimationfindAnimationLayerfiregetBooleangetFloatgetIntegergetTriggerhasEventloadStateGraphoffononcerebindremoveNodeAnimationsremoveStateGraphresetresetTriggersetBooleansetFloatsetIntegersetTrigger