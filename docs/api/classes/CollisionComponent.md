# CollisionComponent

Source: https://api.playcanvas.com/engine/classes/CollisionComponent.html

- CollisionComponent

# Class CollisionComponent

The CollisionComponent enables an Entity to act as a collision volume. Use it on its own
to define a trigger volume. Or use it in conjunction with a RigidBodyComponent to make a
collision volume that can be simulated using the physics engine.

When an entity is configured as a trigger volume, if an entity with a dynamic or kinematic body
enters or leaves that trigger volume, both entities will receive trigger events.

You should never need to use the CollisionComponent constructor directly. To add an
CollisionComponent to an Entity, use Entity#addComponent:

`const entity = pc.Entity();entity.addComponent('collision'); // This defaults to 1x1x1 box-shaped trigger volume`Copy

To create a 0.5 radius dynamic rigid body sphere:

`const entity = pc.Entity();entity.addComponent('collision', {    type: 'sphere'});entity.addComponent('rigidbody', {    type: 'dynamic'});`Copy

Once the CollisionComponent is added to the entity, you can access it via the
Entity#collision property:

`entity.collision.type = 'cylinder'; // Set the collision volume to a cylinderconsole.log(entity.collision.type); // Get the collision volume type and print it`Copy

Relevant Engine API examples:

- Compound Collision

- Falling Shapes

- Offset Collision

#### Hierarchy (View Summary)
- ComponentCollisionComponent

##### Index

### Properties
entity
system

### Accessors
angularOffset
asset
axis
checkVertexDuplicates
convexHull
enabled
halfExtents
height
linearOffset
model
radius
renderAsset
type

### Methods
fire
getShapePosition
getShapeRotation
hasEvent
off
on
once

### Events
EVENT_COLLISIONEND
EVENT_COLLISIONSTART
EVENT_CONTACT
EVENT_TRIGGERENTER
EVENT_TRIGGERLEAVE

## Properties

### entity
entity: Entity
The Entity that this Component is attached to.

### system
system: ComponentSystem
The ComponentSystem used to create this Component.

## Accessors

### angularOffset
- get angularOffset(): QuatGets the rotational offset of the collision shape from the Entity rotation in local space.

#### Returns Quat
- set angularOffset(arg: Quat): voidSets the rotational offset of the collision shape from the Entity rotation in local space.
Defaults to identity.

#### Parameters
arg: Quat

#### Returns void

### asset
- get asset(): number | Asset | nullGets the asset or asset id for the model of the mesh collision volume.

#### Returns number | Asset | null
- set asset(arg: number | Asset | null): voidSets the asset or asset id for the model of the mesh collision volume. Defaults to null.

#### Parameters
arg: number | Asset | null

#### Returns void

### axis
- get axis(): numberGets the local space axis with which the capsule, cylinder or cone-shaped collision volume's
length is aligned.

#### Returns number
- set axis(arg: number): voidSets the local space axis with which the capsule, cylinder or cone-shaped collision volume's
length is aligned. 0 for X, 1 for Y and 2 for Z. Defaults to 1 (Y-axis).

#### Parameters
arg: number

#### Returns void

### checkVertexDuplicates
- get checkVertexDuplicates(): booleanGets whether checking for duplicate vertices should be enabled when creating collision meshes.

#### Returns boolean
- set checkVertexDuplicates(arg: boolean): voidSets whether checking for duplicate vertices should be enabled when creating collision meshes.

#### Parameters
arg: boolean

#### Returns void

### convexHull
- get convexHull(): booleanGets whether the collision mesh should be treated as a convex hull.

#### Returns boolean
- set convexHull(arg: boolean): voidSets whether the collision mesh should be treated as a convex hull. When false, the mesh can
only be used with a static body. When true, the mesh can be used with a static, dynamic or
kinematic body. Defaults to `false`.

#### Parameters
arg: boolean

#### Returns void

### enabled
- get enabled(): booleanGets the enabled state of the component.

#### Returns boolean
- set enabled(arg: boolean): voidSets the enabled state of the component.

#### Parameters
arg: boolean

#### Returns void

### halfExtents
- get halfExtents(): Vec3Gets the half-extents of the box-shaped collision volume in the x, y and z axes.

#### Returns Vec3
- set halfExtents(arg: Vec3): voidSets the half-extents of the box-shaped collision volume in the x, y and z axes. Defaults to
`[0.5, 0.5, 0.5]`.

#### Parameters
arg: Vec3

#### Returns void

### height
- get height(): numberGets the total height of the capsule, cylinder or cone-shaped collision volume from tip to
tip.

#### Returns number
- set height(arg: number): voidSets the total height of the capsule, cylinder or cone-shaped collision volume from tip to
tip. Defaults to 2.

#### Parameters
arg: number

#### Returns void

### linearOffset
- get linearOffset(): Vec3Gets the positional offset of the collision shape from the Entity position along the local
axes.

#### Returns Vec3
- set linearOffset(arg: Vec3): voidSets the positional offset of the collision shape from the Entity position along the local
axes. Defaults to `[0, 0, 0]`.

#### Parameters
arg: Vec3

#### Returns void

### model
- get model(): Model | nullGets the model that is added to the scene graph for the mesh collision volume.

#### Returns Model | null
- set model(arg: Model | null): voidSets the model that is added to the scene graph for the mesh collision volume.

#### Parameters
arg: Model | null

#### Returns void

### radius
- get radius(): numberGets the radius of the sphere, capsule, cylinder or cone-shaped collision volumes.

#### Returns number
- set radius(arg: number): voidSets the radius of the sphere, capsule, cylinder or cone-shaped collision volumes.
Defaults to 0.5.

#### Parameters
arg: number

#### Returns void

### renderAsset
- get renderAsset(): number | Asset | nullGets the render asset id of the mesh collision volume.

#### Returns number | Asset | null
- set renderAsset(arg: number | Asset | null): voidSets the render asset or asset id of the mesh collision volume. Defaults to null.
If not set then the asset property will be checked instead.

#### Parameters
arg: number | Asset | null

#### Returns void

### type
- get type(): stringGets the type of the collision volume.

#### Returns string
- set type(arg: string): voidSets the type of the collision volume. Can be:

"box": A box-shaped collision volume.

- "capsule": A capsule-shaped collision volume.

- "compound": A compound shape. Any descendant entities with a collision component of type
box, capsule, cone, cylinder or sphere will be combined into a single, rigid shape.

- "cone": A cone-shaped collision volume.

- "cylinder": A cylinder-shaped collision volume.

- "mesh": A collision volume that uses a model asset as its shape.

- "sphere": A sphere-shaped collision volume.

Defaults to "box".

#### Parameters
- arg: string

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

### getShapePosition
- getShapePosition(): Vec3Returns the world position for the collision shape, taking into account of any offsets.

#### Returns Vec3
The world position for the collision shape.

### getShapeRotation
- getShapeRotation(): QuatReturns the world rotation for the collision shape, taking into account of any offsets.

#### Returns Quat
The world rotation for the collision.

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

### StaticEVENT_COLLISIONEND
EVENT_COLLISIONEND: string = 'collisionend'Fired when two rigid bodies stop touching. The handler is passed an Entity that
represents the other rigid body involved in the collision.

#### Example

`entity.collision.on('collisionend', (other) => {    console.log(`${entity.name} stopped touching ${other.name}`);});`Copy

### StaticEVENT_COLLISIONSTART
EVENT_COLLISIONSTART: string = 'collisionstart'Fired when two rigid bodies start touching. The handler is passed the ContactResult
object which contains details of the contact between the two rigid bodies.

#### Example

`entity.collision.on('collisionstart', (result) => {   console.log(`${entity.name} started touching ${result.other.name}`);});`Copy

### StaticEVENT_CONTACT
EVENT_CONTACT: string = 'contact'Fired when a contact occurs between two rigid bodies. The handler is passed a
ContactResult object which contains details of the contact between the two rigid
bodies.

#### Example

`entity.collision.on('contact', (result) => {   console.log(`Contact between ${entity.name} and ${result.other.name}`);});`Copy

### StaticEVENT_TRIGGERENTER
EVENT_TRIGGERENTER: string = 'triggerenter'Fired when a rigid body enters a trigger volume. The handler is passed an Entity
representing the rigid body that entered this collision volume.

#### Example

`entity.collision.on('triggerenter', (other) => {    console.log(`${other.name} entered trigger volume ${entity.name}`);});`Copy

### StaticEVENT_TRIGGERLEAVE
EVENT_TRIGGERLEAVE: string = 'triggerleave'Fired when a rigid body exits a trigger volume. The handler is passed an Entity
representing the rigid body that exited this collision volume.

#### Example
`entity.collision.on('triggerleave', (other) => {    console.log(`${other.name} exited trigger volume ${entity.name}`);});`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
PropertiesentitysystemAccessorsangularOffsetassetaxischeckVertexDuplicatesconvexHullenabledhalfExtentsheightlinearOffsetmodelradiusrenderAssettypeMethodsfiregetShapePositiongetShapeRotationhasEventoffononceEventsEVENT_COLLISIONENDEVENT_COLLISIONSTARTEVENT_CONTACTEVENT_TRIGGERENTEREVENT_TRIGGERLEAVE