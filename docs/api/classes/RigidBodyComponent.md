# RigidBodyComponent

Source: https://api.playcanvas.com/engine/classes/RigidBodyComponent.html

- RigidBodyComponent

# Class RigidBodyComponent

The RigidBodyComponent, when combined with a CollisionComponent, allows your entities
to be simulated using realistic physics. A RigidBodyComponent will fall under gravity and
collide with other rigid bodies. Using scripts, you can apply forces and impulses to rigid
bodies.

You should never need to use the RigidBodyComponent constructor directly. To add an
RigidBodyComponent to an Entity, use Entity#addComponent:

`// Create a static 1x1x1 box-shaped rigid bodyconst entity = pc.Entity();entity.addComponent('collision'); // Without options, this defaults to a 1x1x1 box shapeentity.addComponent('rigidbody'); // Without options, this defaults to a 'static' body`Copy

To create a dynamic sphere with mass of 10, do:

`const entity = pc.Entity();entity.addComponent('collision', {    type: 'sphere'});entity.addComponent('rigidbody', {    type: 'dynamic',    mass: 10});`Copy

Once the RigidBodyComponent is added to the entity, you can access it via the
Entity#rigidbody property:

`entity.rigidbody.mass = 10;console.log(entity.rigidbody.mass);`Copy

Relevant Engine API examples:

- Falling shapes

- Vehicle physics

#### Hierarchy (View Summary)
- ComponentRigidBodyComponent

##### Index

### Properties
entity
system

### Accessors
angularDamping
angularFactor
angularVelocity
enabled
friction
group
linearDamping
linearFactor
linearVelocity
mask
mass
restitution
rollingFriction
type

### Methods
activate
applyForce
applyImpulse
applyTorque
applyTorqueImpulse
fire
hasEvent
isActive
isKinematic
isStatic
isStaticOrKinematic
off
on
once
teleport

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

### angularDamping
- get angularDamping(): numberGets the rate at which a body loses angular velocity over time.

#### Returns number
- set angularDamping(damping: number): voidSets the rate at which a body loses angular velocity over time.

#### Parameters
damping: number

#### Returns void

### angularFactor
- get angularFactor(): Vec3Gets the scaling factor for angular movement of the body in each axis.

#### Returns Vec3
- set angularFactor(factor: Vec3): voidSets the scaling factor for angular movement of the body in each axis. Only valid for rigid
bodies of type BODYTYPE_DYNAMIC. Defaults to 1 in all axes (body can freely rotate).

#### Parameters
factor: Vec3

#### Returns void

### angularVelocity
- get angularVelocity(): Vec3Gets the rotational speed of the body around each world axis.

#### Returns Vec3
- set angularVelocity(velocity: Vec3): voidSets the rotational speed of the body around each world axis.

#### Parameters
velocity: Vec3

#### Returns void

### enabled
- get enabled(): booleanGets the enabled state of the component.

#### Returns boolean
- set enabled(arg: boolean): voidSets the enabled state of the component.

#### Parameters
arg: boolean

#### Returns void

### friction
- get friction(): numberGets the friction value used when contacts occur between two bodies.

#### Returns number
- set friction(friction: number): voidSets the friction value used when contacts occur between two bodies. A higher value indicates
more friction. Should be set in the range 0 to 1. Defaults to 0.5.

#### Parameters
friction: number

#### Returns void

### group
- get group(): numberGets the collision group this body belongs to.

#### Returns number
- set group(group: number): voidSets the collision group this body belongs to. Combine the group and the mask to prevent bodies
colliding with each other. Defaults to 1.

#### Parameters
group: number

#### Returns void

### linearDamping
- get linearDamping(): numberGets the rate at which a body loses linear velocity over time.

#### Returns number
- set linearDamping(damping: number): voidSets the rate at which a body loses linear velocity over time. Defaults to 0.

#### Parameters
damping: number

#### Returns void

### linearFactor
- get linearFactor(): Vec3Gets the scaling factor for linear movement of the body in each axis.

#### Returns Vec3
- set linearFactor(factor: Vec3): voidSets the scaling factor for linear movement of the body in each axis. Only valid for rigid
bodies of type BODYTYPE_DYNAMIC. Defaults to 1 in all axes (body can freely move).

#### Parameters
factor: Vec3

#### Returns void

### linearVelocity
- get linearVelocity(): Vec3Gets the speed of the body in a given direction.

#### Returns Vec3
- set linearVelocity(velocity: Vec3): voidSets the speed of the body in a given direction.

#### Parameters
velocity: Vec3

#### Returns void

### mask
- get mask(): numberGets the collision mask sets which groups this body collides with.

#### Returns number
- set mask(mask: number): voidSets the collision mask sets which groups this body collides with. It is a bit field of 16
bits, the first 8 bits are reserved for engine use. Defaults to 65535.

#### Parameters
mask: number

#### Returns void

### mass
- get mass(): numberGets the mass of the body.

#### Returns number
- set mass(mass: number): voidSets the mass of the body. This is only relevant for BODYTYPE_DYNAMIC bodies, other
types have infinite mass. Defaults to 1.

#### Parameters
mass: number

#### Returns void

### restitution
- get restitution(): numberGets the value that controls the amount of energy lost when two rigid bodies collide.

#### Returns number
- set restitution(restitution: number): voidSets the value that controls the amount of energy lost when two rigid bodies collide. The
calculation multiplies the restitution values for both colliding bodies. A multiplied value
of 0 means that all energy is lost in the collision while a value of 1 means that no energy
is lost. Should be set in the range 0 to 1. Defaults to 0.

#### Parameters
restitution: number

#### Returns void

### rollingFriction
- get rollingFriction(): numberGets the torsional friction orthogonal to the contact point.

#### Returns number
- set rollingFriction(friction: number): voidSets the torsional friction orthogonal to the contact point. Defaults to 0.

#### Parameters
friction: number

#### Returns void

### type
- get type(): "static" | "dynamic" | "kinematic"Gets the rigid body type determines how the body is simulated.

#### Returns "static" | "dynamic" | "kinematic"
- set type(type: "static" | "dynamic" | "kinematic"): voidSets the rigid body type determines how the body is simulated. Can be:

BODYTYPE_STATIC: infinite mass and cannot move.

- BODYTYPE_DYNAMIC: simulated according to applied forces.

- BODYTYPE_KINEMATIC: infinite mass and does not respond to forces (can only be
moved by setting the position and rotation of component's Entity).

Defaults to BODYTYPE_STATIC.

#### Parameters
- type: "static" | "dynamic" | "kinematic"

#### Returns void

## Methods

### activate
- activate(): voidForcibly activate the rigid body simulation. Only affects rigid bodies of type
BODYTYPE_DYNAMIC.

#### Returns void

### applyForce
- applyForce(    x: number,    y: number,    z: number,    px?: number,    py?: number,    pz?: number,): voidApply a force to the body at a point. By default, the force is applied at the origin of the
body. However, the force can be applied at an offset this point by specifying a world space
vector from the body's origin to the point of application.

#### Parameters
x: numberX-component of the force in world space.
- y: numberY-component of the force in world space.
- z: numberZ-component of the force in world space.
- `Optional`px: numberX-component of the relative point at which to apply the force in
world space.
- `Optional`py: numberY-component of the relative point at which to apply the force in
world space.
- `Optional`pz: numberZ-component of the relative point at which to apply the force in
world space.

#### Returns void

#### Example

`// Apply an approximation of gravity at the body's centerthis.entity.rigidbody.applyForce(0, -10, 0);`Copy

#### Example
`// Apply an approximation of gravity at 1 unit down the world Z from the center of the bodythis.entity.rigidbody.applyForce(0, -10, 0, 0, 0, 1);`Copy

- applyForce(force: Vec3, relativePoint?: Vec3): voidApply a force to the body at a point. By default, the force is applied at the origin of the
body. However, the force can be applied at an offset this point by specifying a world space
vector from the body's origin to the point of application.

#### Parameters
force: Vec3Vector representing the force in world space.
- `Optional`relativePoint: Vec3Optional vector representing the relative point at which to
apply the force in world space.

#### Returns void

#### Example
`// Calculate a force vector pointing in the world space direction of the entityconst force = this.entity.forward.clone().mulScalar(100);// Apply the force at the body's centerthis.entity.rigidbody.applyForce(force);`Copy

#### Example
`// Apply a force at some relative offset from the body's center// Calculate a force vector pointing in the world space direction of the entityconst force = this.entity.forward.clone().mulScalar(100);// Calculate the world space relative offsetconst relativePoint = new pc.Vec3();const childEntity = this.entity.findByName('Engine');relativePoint.sub2(childEntity.getPosition(), this.entity.getPosition());// Apply the forcethis.entity.rigidbody.applyForce(force, relativePoint);`Copy

### applyImpulse
- applyImpulse(    x: number,    y: number,    z: number,    px?: number,    py?: number,    pz?: number,): voidApply an impulse (instantaneous change of velocity) to the body at a point.

#### Parameters
x: numberX-component of the impulse in world space.
- y: numberY-component of the impulse in world space.
- z: numberZ-component of the impulse in world space.
- `Optional`px: numberX-component of the point at which to apply the impulse in the local
space of the entity.
- `Optional`py: numberY-component of the point at which to apply the impulse in the local
space of the entity.
- `Optional`pz: numberZ-component of the point at which to apply the impulse in the local
space of the entity.

#### Returns void

#### Example
`// Apply an impulse along the world space positive y-axis at the entity's position.entity.rigidbody.applyImpulse(0, 10, 0);`Copy

#### Example
`// Apply an impulse along the world space positive y-axis at 1 unit down the positive// z-axis of the entity's local space.entity.rigidbody.applyImpulse(0, 10, 0, 0, 0, 1);`Copy

- applyImpulse(impulse: Vec3, relativePoint?: Vec3): voidApply an impulse (instantaneous change of velocity) to the body at a point.

#### Parameters
impulse: Vec3Vector representing the impulse in world space.
- `Optional`relativePoint: Vec3Optional vector representing the relative point at which to
apply the impulse in the local space of the entity.

#### Returns void

#### Example
`// Apply an impulse along the world space positive y-axis at the entity's position.const impulse = new pc.Vec3(0, 10, 0);entity.rigidbody.applyImpulse(impulse);`Copy

#### Example
`// Apply an impulse along the world space positive y-axis at 1 unit down the positive// z-axis of the entity's local space.const impulse = new pc.Vec3(0, 10, 0);const relativePoint = new pc.Vec3(0, 0, 1);entity.rigidbody.applyImpulse(impulse, relativePoint);`Copy

### applyTorque
- applyTorque(x: number, y: number, z: number): voidApply torque (rotational force) to the body.

#### Parameters
x: numberThe x-component of the torque force in world space.
- y: numberThe y-component of the torque force in world space.
- z: numberThe z-component of the torque force in world space.

#### Returns void

#### Example
`entity.rigidbody.applyTorque(0, 10, 0);`Copy

- applyTorque(torque: Vec3): voidApply torque (rotational force) to the body.

#### Parameters
torque: Vec3Vector representing the torque force in world space.

#### Returns void

#### Example
`const torque = new pc.Vec3(0, 10, 0);entity.rigidbody.applyTorque(torque);`Copy

### applyTorqueImpulse
- applyTorqueImpulse(x: number, y: number, z: number): voidApply a torque impulse (rotational force applied instantaneously) to the body.

#### Parameters
x: numberX-component of the torque impulse in world space.
- y: numberY-component of the torque impulse in world space.
- z: numberZ-component of the torque impulse in world space.

#### Returns void

#### Example
`entity.rigidbody.applyTorqueImpulse(0, 10, 0);`Copy

- applyTorqueImpulse(torque: Vec3): voidApply a torque impulse (rotational force applied instantaneously) to the body.

#### Parameters
torque: Vec3Vector representing the torque impulse in world space.

#### Returns void

#### Example
`const torque = new pc.Vec3(0, 10, 0);entity.rigidbody.applyTorqueImpulse(torque);`Copy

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

### isActive
- isActive(): booleanReturns true if the rigid body is currently actively being simulated. I.e. Not 'sleeping'.

#### Returns boolean
True if the body is active.

### isKinematic
- isKinematic(): booleanReturns true if the rigid body is of type BODYTYPE_KINEMATIC.

#### Returns boolean
True if kinematic.

### isStatic
- isStatic(): booleanReturns true if the rigid body is of type BODYTYPE_STATIC.

#### Returns boolean
True if static.

### isStaticOrKinematic
- isStaticOrKinematic(): booleanReturns true if the rigid body is of type BODYTYPE_STATIC or BODYTYPE_KINEMATIC.

#### Returns boolean
True if static or kinematic.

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

### teleport
- teleport(    x: number,    y: number,    z: number,    rx?: number,    ry?: number,    rz?: number,): voidTeleport an entity to a new world space position, optionally setting orientation. This
function should only be called for rigid bodies that are dynamic.

#### Parameters
x: numberX-coordinate of the new world space position.
- y: numberY-coordinate of the new world space position.
- z: numberZ-coordinate of the new world space position.
- `Optional`rx: numberX-rotation of the world space Euler angles in degrees.
- `Optional`ry: numberY-rotation of the world space Euler angles in degrees.
- `Optional`rz: numberZ-rotation of the world space Euler angles in degrees.

#### Returns void

#### Example
`// Teleport the entity to the originentity.rigidbody.teleport(0, 0, 0);`Copy

#### Example
`// Teleport the entity to world space coordinate [1, 2, 3] and reset orientationentity.rigidbody.teleport(1, 2, 3, 0, 0, 0);`Copy

- teleport(position: Vec3, angles?: Vec3): voidTeleport an entity to a new world space position, optionally setting orientation. This
function should only be called for rigid bodies that are dynamic.

#### Parameters
position: Vec3Vector holding the new world space position.
- `Optional`angles: Vec3Vector holding the new world space Euler angles in degrees.

#### Returns void

#### Example
`// Teleport the entity to the originentity.rigidbody.teleport(pc.Vec3.ZERO);`Copy

#### Example
`// Teleport the entity to world space coordinate [1, 2, 3] and reset orientationconst position = new pc.Vec3(1, 2, 3);entity.rigidbody.teleport(position, pc.Vec3.ZERO);`Copy

- teleport(position: Vec3, rotation?: Quat): voidTeleport an entity to a new world space position, optionally setting orientation. This
function should only be called for rigid bodies that are dynamic.

#### Parameters
position: Vec3Vector holding the new world space position.
- `Optional`rotation: QuatQuaternion holding the new world space rotation.

#### Returns void

#### Example
`// Teleport the entity to the originentity.rigidbody.teleport(pc.Vec3.ZERO);`Copy

#### Example
`// Teleport the entity to world space coordinate [1, 2, 3] and reset orientationconst position = new pc.Vec3(1, 2, 3);entity.rigidbody.teleport(position, pc.Quat.IDENTITY);`Copy

## Events

### StaticEVENT_COLLISIONEND
EVENT_COLLISIONEND: string = 'collisionend'Fired when two rigid bodies stop touching. The handler is passed an Entity that
represents the other rigid body involved in the collision.

#### Example

`entity.rigidbody.on('collisionend', (other) => {    console.log(`${entity.name} stopped touching ${other.name}`);});`Copy

### StaticEVENT_COLLISIONSTART
EVENT_COLLISIONSTART: string = 'collisionstart'Fired when two rigid bodies start touching. The handler is passed a ContactResult
object containing details of the contact between the two rigid bodies.

#### Example

`entity.rigidbody.on('collisionstart', (result) => {    console.log(`Collision started between ${entity.name} and ${result.other.name}`);});`Copy

### StaticEVENT_CONTACT
EVENT_CONTACT: string = 'contact'Fired when a contact occurs between two rigid bodies. The handler is passed a
ContactResult object containing details of the contact between the two rigid bodies.

#### Example

`entity.rigidbody.on('contact', (result) => {   console.log(`Contact between ${entity.name} and ${result.other.name}`);});`Copy

### StaticEVENT_TRIGGERENTER
EVENT_TRIGGERENTER: string = 'triggerenter'Fired when a rigid body enters a trigger volume. The handler is passed an Entity
representing the trigger volume that this rigid body entered.

#### Example

`entity.rigidbody.on('triggerenter', (trigger) => {    console.log(`Entity ${entity.name} entered trigger volume ${trigger.name}`);});`Copy

### StaticEVENT_TRIGGERLEAVE
EVENT_TRIGGERLEAVE: string = 'triggerleave'Fired when a rigid body exits a trigger volume. The handler is passed an Entity
representing the trigger volume that this rigid body exited.

#### Example
`entity.rigidbody.on('triggerleave', (trigger) => {    console.log(`Entity ${entity.name} exited trigger volume ${trigger.name}`);});`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
PropertiesentitysystemAccessorsangularDampingangularFactorangularVelocityenabledfrictiongrouplinearDampinglinearFactorlinearVelocitymaskmassrestitutionrollingFrictiontypeMethodsactivateapplyForceapplyImpulseapplyTorqueapplyTorqueImpulsefirehasEventisActiveisKinematicisStaticisStaticOrKinematicoffononceteleportEventsEVENT_COLLISIONENDEVENT_COLLISIONSTARTEVENT_CONTACTEVENT_TRIGGERENTEREVENT_TRIGGERLEAVE