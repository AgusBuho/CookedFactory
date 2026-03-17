# Entity

Source: https://api.playcanvas.com/engine/classes/Entity.html

- Entity

# Class Entity

The Entity is a core primitive of a PlayCanvas application. Generally speaking, any object in
your application will be represented by an Entity, along with a set of Components. Each
component enables a particular capability. For example, the RenderComponent enables an
entity to render a 3D model, and the ScriptComponent enables an entity to run code that
implements custom behavior.

Entity is a subclass of GraphNode which allows entities to form a tree-like hierarchy
(based on parent/child relationships). The root of the entity hierarchy can be queried with
AppBase#root. Entities inherit a 3D transform from GraphNode which allows them
to be positioned, rotated and scaled.

#### Hierarchy (View Summary)
- GraphNodeEntity

##### Index

### Constructors
constructor

### Properties
_children
anim
animation
audiolistener
button
camera
collision
element
gsplat
layoutchild
layoutgroup
light
model
name
particlesystem
render
rigidbody
screen
script
scrollbar
scrollview
sound
sprite
tags

### Accessors
children
enabled
forward
graphDepth
parent
path
right
root
up

### Methods
_notifyHierarchyStateChanged
_onHierarchyStateChanged
addChild
addComponent
clone
destroy
find
findByGuid
findByName
findByPath
findByTag
findComponent
findComponents
findOne
findScript
findScripts
fire
forEach
getEulerAngles
getLocalEulerAngles
getLocalPosition
getLocalRotation
getLocalScale
getLocalTransform
getPosition
getRotation
getWorldTransform
hasEvent
insertChild
isAncestorOf
isDescendantOf
lookAt
off
on
once
remove
removeChild
removeComponent
reparent
rotate
rotateLocal
setEulerAngles
setLocalEulerAngles
setLocalPosition
setLocalRotation
setLocalScale
setPosition
setPositionAndRotation
setRotation
translate
translateLocal

### Events
EVENT_DESTROY

## Constructors

### constructor
- new Entity(name?: string, app?: AppBase): EntityCreate a new Entity.

#### Parameters
`Optional`name: stringThe non-unique name of the entity, default is "Untitled".
- `Optional`app: AppBase = ...The application the entity belongs to, default is the current
application.

#### Returns Entity

#### Example

`const entity = new pc.Entity();// Add a Component to the Entityentity.addComponent('camera', {    fov: 45,    nearClip: 1,    farClip: 10000});// Add the Entity into the scene graphapp.root.addChild(entity);// Move the entityentity.translate(10, 0, 0);// Or translate it by setting its position directlyconst p = entity.getPosition();entity.setPosition(p.x + 10, p.y, p.z);// Change the entity's rotation in local spaceconst e = entity.getLocalEulerAngles();entity.setLocalEulerAngles(e.x, e.y + 90, e.z);// Or use rotateLocalentity.rotateLocal(0, 90, 0);`Copy

## Properties

### Protected_children
_children: GraphNode[] = []
### Readonlyanim
anim: AnimComponent | undefinedGets the AnimComponent attached to this entity.

### Readonlyanimation
animation: AnimationComponent | undefined
Gets the AnimationComponent attached to this entity.

### Readonlyaudiolistener
audiolistener: AudioListenerComponent | undefined
Gets the AudioListenerComponent attached to this entity.

### Readonlybutton
button: ButtonComponent | undefined
Gets the ButtonComponent attached to this entity.

### Readonlycamera
camera: CameraComponent | undefined
Gets the CameraComponent attached to this entity.

### Readonlycollision
collision: CollisionComponent | undefined
Gets the CollisionComponent attached to this entity.

### Readonlyelement
element: ElementComponent | undefined
Gets the ElementComponent attached to this entity.

### Readonlygsplat
gsplat: GSplatComponent | undefined
Gets the GSplatComponent attached to this entity.

### Readonlylayoutchild
layoutchild: LayoutChildComponent | undefined
Gets the LayoutChildComponent attached to this entity.

### Readonlylayoutgroup
layoutgroup: LayoutGroupComponent | undefined
Gets the LayoutGroupComponent attached to this entity.

### Readonlylight
light: LightComponent | undefined
Gets the LightComponent attached to this entity.

### Readonlymodel
model: ModelComponent | undefined
Gets the ModelComponent attached to this entity.

### name
name: string
The non-unique name of a graph node. Defaults to 'Untitled'.

### Readonlyparticlesystem
particlesystem: ParticleSystemComponent | undefined
Gets the ParticleSystemComponent attached to this entity.

### Readonlyrender
render: RenderComponent | undefined
Gets the RenderComponent attached to this entity.

### Readonlyrigidbody
rigidbody: RigidBodyComponent | undefined
Gets the RigidBodyComponent attached to this entity.

### Readonlyscreen
screen: ScreenComponent | undefined
Gets the ScreenComponent attached to this entity.

### Readonlyscript
script: ScriptComponent | undefined
Gets the ScriptComponent attached to this entity.

### Readonlyscrollbar
scrollbar: ScrollbarComponent | undefined
Gets the ScrollbarComponent attached to this entity.

### Readonlyscrollview
scrollview: ScrollViewComponent | undefined
Gets the ScrollViewComponent attached to this entity.

### Readonlysound
sound: SoundComponent | undefined
Gets the SoundComponent attached to this entity.

### Readonlysprite
sprite: SpriteComponent | undefined
Gets the SpriteComponent attached to this entity.

### tags
tags: Tags = ...
Interface for tagging graph nodes. Tag based searches can be performed using the
findByTag function.

## Accessors

### children
- get children(): GraphNode[]Gets the children of this graph node.

#### Returns GraphNode[]

### enabled
- get enabled(): booleanGets the enabled state of the GraphNode.

#### Returns boolean
- set enabled(enabled: boolean): voidSets the enabled state of the GraphNode. If one of the GraphNode's parents is disabled there
will be no other side effects. If all the parents are enabled then the new value will
activate or deactivate all the enabled children of the GraphNode.

#### Parameters
enabled: boolean

#### Returns void

### forward
- get forward(): Vec3Gets the normalized local space negative Z-axis vector of the graph node in world space.

#### Returns Vec3

### graphDepth
- get graphDepth(): numberGets the depth of this child within the graph. Note that for performance reasons this is
only recalculated when a node is added to a new parent. In other words, it is not
recalculated when a node is simply removed from the graph.

#### Returns number

### parent
- get parent(): GraphNode | nullGets the parent of this graph node.

#### Returns GraphNode | null

### path
- get path(): stringGets the path of this graph node relative to the root of the hierarchy.

#### Returns string

### right
- get right(): Vec3Gets the normalized local space X-axis vector of the graph node in world space.

#### Returns Vec3

### root
- get root(): GraphNodeGets the oldest ancestor graph node from this graph node.

#### Returns GraphNode

### up
- get up(): Vec3Gets the normalized local space Y-axis vector of the graph node in world space.

#### Returns Vec3

## Methods

### Protected_notifyHierarchyStateChanged
- _notifyHierarchyStateChanged(node: GraphNode, enabled: boolean): void`Protected`
#### Parameters
node: GraphNodeThe node to update.
- enabled: booleanEnable or disable the node.

#### Returns void

### Protected_onHierarchyStateChanged
- _onHierarchyStateChanged(enabled: boolean): void`Protected`
#### Parameters
enabled: booleanEnable or disable the node.

#### Returns void

### addChild
- addChild(node: GraphNode): voidAdd a new child to the child list and update the parent value of the child node.
If the node already had a parent, it is removed from its child list.

#### Parameters
node: GraphNodeThe new child to add.

#### Returns void

#### Example

`const e = new pc.Entity(app);this.entity.addChild(e);`Copy

### addComponent
- addComponent(type: string, data?: any): Component | nullCreate a new component and add it to the entity. Use this to add functionality to the entity
like rendering a model, playing sounds and so on.

#### Parameters
type: stringThe name of the component to add. Valid strings are:

"anim" - see AnimComponent

- "animation" - see AnimationComponent

- "audiolistener" - see AudioListenerComponent

- "button" - see ButtonComponent

- "camera" - see CameraComponent

- "collision" - see CollisionComponent

- "element" - see ElementComponent

- "gsplat" - see GSplatComponent

- "layoutchild" - see LayoutChildComponent

- "layoutgroup" - see LayoutGroupComponent

- "light" - see LightComponent

- "model" - see ModelComponent

- "particlesystem" - see ParticleSystemComponent

- "render" - see RenderComponent

- "rigidbody" - see RigidBodyComponent

- "screen" - see ScreenComponent

- "script" - see ScriptComponent

- "scrollbar" - see ScrollbarComponent

- "scrollview" - see ScrollViewComponent

- "sound" - see SoundComponent

- "sprite" - see SpriteComponent

- `Optional`data: anyThe initialization data for the specific component type. Refer to
each specific component's API reference page for details on valid values for this parameter.

#### Returns Component | null
The new Component that was attached to the entity or null if there
was an error.

#### Example

`const entity = new pc.Entity();// Add a light component with default propertiesentity.addComponent("light");// Add a camera component with some specified propertiesentity.addComponent("camera", {    fov: 45,    clearColor: new pc.Color(1, 0, 0)});`Copy

### clone
- clone(): EntityCreate a deep copy of the Entity. Duplicate the full Entity hierarchy, with all Components
and all descendants. Note, this Entity is not in the hierarchy and must be added manually.

#### Returns Entity
A new Entity which is a deep copy of the original.

#### Example
`const e = this.entity.clone();// Add clone as a sibling to the originalthis.entity.parent.addChild(e);`Copy

### destroy
- destroy(): voidDestroy the entity and all of its descendants. First, all of the entity's components are
disabled and then removed. Then, the entity is removed from the hierarchy. This is then
repeated recursively for all descendants of the entity.
The last thing the entity does is fire the `destroy` event.

#### Returns void

#### Example
`const firstChild = this.entity.children[0];firstChild.destroy(); // destroy child and all of its descendants`Copy

### find
- find(attr: string | FindNodeCallback, value?: any): GraphNode[]Search the graph node and all of its descendants for the nodes that satisfy some search
criteria.

#### Parameters
attr: string | FindNodeCallbackThis can either be a function or a string. If it's a
function, it is executed for each descendant node to test if node satisfies the search
logic. Returning true from the function will include the node into the results. If it's a
string then it represents the name of a field or a method of the node. If this is the name
of a field then the value passed as the second argument will be checked for equality. If
this is the name of a function then the return value of the function will be checked for
equality against the valued passed as the second argument to this function.
- `Optional`value: anyIf the first argument (attr) is a property name then this value
will be checked against the value of the property.

#### Returns GraphNode[]
The array of graph nodes that match the search criteria.

#### Example

`// Finds all nodes that have a model component and have 'door' in their lower-cased nameconst doors = house.find((node) => {    return node.model && node.name.toLowerCase().indexOf('door') !== -1;});`Copy

#### Example
`// Finds all nodes that have the name property set to 'Test'const entities = parent.find('name', 'Test');`Copy

### findByGuid
- findByGuid(guid: string): Entity | nullFind a descendant of this entity with the GUID.

#### Parameters
guid: stringThe GUID to search for.

#### Returns Entity | null
The entity with the matching GUID or null if no entity is found.

### findByName
- findByName(name: string): GraphNode | nullGet the first node found in the graph with the name. The search is depth first.

#### Parameters
name: stringThe name of the graph.

#### Returns GraphNode | null

The first node to be found matching the supplied name. Returns
null if no node is found.

### findByPath
- findByPath(path: string | string[]): GraphNode | nullGet the first node found in the graph by its full path in the graph. The full path has this
form 'parent/child/sub-child'. The search is depth first.

#### Parameters
path: string | string[]The full path of the GraphNode as either a string or array
of GraphNode names.

#### Returns GraphNode | null

The first node to be found matching the supplied path. Returns
null if no node is found.

#### Example

`// String formconst grandchild = this.entity.findByPath('child/grandchild');`Copy

#### Example
`// Array formconst grandchild = this.entity.findByPath(['child', 'grandchild']);`Copy

### findByTag
- findByTag(...query: any[]): GraphNode[]Return all graph nodes that satisfy the search query. Query can be simply a string, or comma
separated strings, to have inclusive results of assets that match at least one query. A
query that consists of an array of tags can be used to match graph nodes that have each tag
of array.

#### Parameters
...query: any[]Name of a tag or array of tags.

#### Returns GraphNode[]
A list of all graph nodes that match the query.

#### Example

`// Return all graph nodes that tagged by `animal`const animals = node.findByTag("animal");`Copy

#### Example
`// Return all graph nodes that tagged by `bird` OR `mammal`const birdsAndMammals = node.findByTag("bird", "mammal");`Copy

#### Example
`// Return all assets that tagged by `carnivore` AND `mammal`const meatEatingMammals = node.findByTag(["carnivore", "mammal"]);`Copy

#### Example
`// Return all assets that tagged by (`carnivore` AND `mammal`) OR (`carnivore` AND `reptile`)const meatEatingMammalsAndReptiles = node.findByTag(["carnivore", "mammal"], ["carnivore", "reptile"]);`Copy

### findComponent
- findComponent(type: string): ComponentSearch the entity and all of its descendants for the first component of specified type.

#### Parameters
type: stringThe name of the component type to retrieve.

#### Returns Component
A component of specified type, if the entity or any of its descendants
has one. Returns undefined otherwise.

#### Example

`// Get the first found light component in the hierarchy tree that starts with this entityconst light = entity.findComponent("light");`Copy

### findComponents
- findComponents(type: string): Component[]Search the entity and all of its descendants for all components of specified type.

#### Parameters
type: stringThe name of the component type to retrieve.

#### Returns Component[]
All components of specified type in the entity or any of its
descendants. Returns empty array if none found.

#### Example

`// Get all light components in the hierarchy tree that starts with this entityconst lights = entity.findComponents("light");`Copy

### findOne
- findOne(attr: string | FindNodeCallback, value?: any): GraphNode | nullSearch the graph node and all of its descendants for the first node that satisfies some
search criteria.

#### Parameters
attr: string | FindNodeCallbackThis can either be a function or a string. If it's a
function, it is executed for each descendant node to test if node satisfies the search
logic. Returning true from the function will result in that node being returned from
findOne. If it's a string then it represents the name of a field or a method of the node. If
this is the name of a field then the value passed as the second argument will be checked for
equality. If this is the name of a function then the return value of the function will be
checked for equality against the valued passed as the second argument to this function.
- `Optional`value: anyIf the first argument (attr) is a property name then this value
will be checked against the value of the property.

#### Returns GraphNode | null
A graph node that match the search criteria. Returns null if no
node is found.

#### Example

`// Find the first node that is called 'head' and has a model componentconst head = player.findOne((node) => {    return node.model && node.name === 'head';});`Copy

#### Example
`// Finds the first node that has the name property set to 'Test'const node = parent.findOne('name', 'Test');`Copy

### findScript
- findScript(nameOrType: string | typeof ScriptType): ScriptType | undefinedSearch the entity and all of its descendants for the first script instance of specified type.

#### Parameters
nameOrType: string | typeof ScriptTypeThe name or type of ScriptType.

#### Returns ScriptType | undefined
A script instance of specified type, if the entity or any of
its descendants has one. Returns undefined otherwise.

#### Example

`// Get the first found "playerController" instance in the hierarchy tree that starts with this entityconst controller = entity.findScript("playerController");`Copy

### findScripts
- findScripts(nameOrType: string | typeof ScriptType): ScriptType[]Search the entity and all of its descendants for all script instances of specified type.

#### Parameters
nameOrType: string | typeof ScriptTypeThe name or type of ScriptType.

#### Returns ScriptType[]
All script instances of specified type in the entity or any of its
descendants. Returns empty array if none found.

#### Example

`// Get all "playerController" instances in the hierarchy tree that starts with this entityconst controllers = entity.findScripts("playerController");`Copy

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

### forEach
- forEach(callback: ForEachNodeCallback, thisArg?: any): voidExecutes a provided function once on this graph node and all of its descendants.

#### Parameters
callback: ForEachNodeCallbackThe function to execute on the graph node and each
descendant.
- `Optional`thisArg: anyOptional value to use as this when executing callback function.

#### Returns void

#### Example
`// Log the path and name of each node in descendant tree starting with "parent"parent.forEach((node) => {    console.log(node.path + "/" + node.name);});`Copy

### getEulerAngles
- getEulerAngles(): Vec3Get the world space rotation for the specified GraphNode in Euler angles. The angles are in
degrees and in XYZ order.
Important: The value returned by this function should be considered read-only. In order to
set the world space rotation of the graph node, use setEulerAngles.

#### Returns Vec3
The world space rotation of the graph node in Euler angle form.

#### Example
`const angles = this.entity.getEulerAngles();angles.y = 180; // rotate the entity around Y by 180 degreesthis.entity.setEulerAngles(angles);`Copy

### getLocalEulerAngles
- getLocalEulerAngles(): Vec3Get the local space rotation for the specified GraphNode in Euler angles. The angles are in
degrees and in XYZ order.
Important: The value returned by this function should be considered read-only. In order to
set the local space rotation of the graph node, use setLocalEulerAngles.

#### Returns Vec3
The local space rotation of the graph node as Euler angles in XYZ order.

#### Example
`const angles = this.entity.getLocalEulerAngles();angles.y = 180;this.entity.setLocalEulerAngles(angles);`Copy

### getLocalPosition
- getLocalPosition(): Vec3Get the position in local space for the specified GraphNode. The position is returned as a
Vec3. The returned vector should be considered read-only. To update the local
position, use setLocalPosition.

#### Returns Vec3
The local space position of the graph node.

#### Example
`const position = this.entity.getLocalPosition();position.x += 1; // move the entity 1 unit along x.this.entity.setLocalPosition(position);`Copy

### getLocalRotation
- getLocalRotation(): QuatGet the rotation in local space for the specified GraphNode. The rotation is returned as a
Quat. The returned quaternion should be considered read-only. To update the local
rotation, use setLocalRotation.

#### Returns Quat
The local space rotation of the graph node as a quaternion.

#### Example
`const rotation = this.entity.getLocalRotation();`Copy

### getLocalScale
- getLocalScale(): Vec3Get the scale in local space for the specified GraphNode. The scale is returned as a
Vec3. The returned vector should be considered read-only. To update the local scale,
use setLocalScale.

#### Returns Vec3
The local space scale of the graph node.

#### Example
`const scale = this.entity.getLocalScale();scale.x = 100;this.entity.setLocalScale(scale);`Copy

### getLocalTransform
- getLocalTransform(): Mat4Get the local transform matrix for this graph node. This matrix is the transform relative to
the node's parent's world transformation matrix.

#### Returns Mat4
The node's local transformation matrix.

#### Example
`const transform = this.entity.getLocalTransform();`Copy

### getPosition
- getPosition(): Vec3Get the world space position for the specified GraphNode. The position is returned as a
Vec3. The value returned by this function should be considered read-only. In order
to set the world space position of the graph node, use setPosition.

#### Returns Vec3
The world space position of the graph node.

#### Example
`const position = this.entity.getPosition();position.x = 10;this.entity.setPosition(position);`Copy

### getRotation
- getRotation(): QuatGet the world space rotation for the specified GraphNode. The rotation is returned as a
Quat. The value returned by this function should be considered read-only. In order
to set the world space rotation of the graph node, use setRotation.

#### Returns Quat
The world space rotation of the graph node as a quaternion.

#### Example
`const rotation = this.entity.getRotation();`Copy

### getWorldTransform
- getWorldTransform(): Mat4Get the world transformation matrix for this graph node.

#### Returns Mat4
The node's world transformation matrix.

#### Example
`const transform = this.entity.getWorldTransform();`Copy

### hasEvent
- hasEvent(name: string): booleanTest if there are any handlers bound to an event name.

#### Parameters
name: stringThe name of the event to test.

#### Returns boolean
True if the object has handlers bound to the specified event name.

#### Example

`obj.on('test', () => {}); // bind an event to 'test'obj.hasEvent('test'); // returns trueobj.hasEvent('hello'); // returns false`Copy

### insertChild
- insertChild(node: GraphNode, index: number): voidInsert a new child to the child list at the specified index and update the parent value of
the child node. If the node already had a parent, it is removed from its child list.

#### Parameters
node: GraphNodeThe new child to insert.
- index: numberThe index in the child list of the parent where the new node will be
inserted.

#### Returns void

#### Example
`const e = new pc.Entity(app);this.entity.insertChild(e, 1);`Copy

### isAncestorOf
- isAncestorOf(node: GraphNode): booleanCheck if node is ancestor for another node.

#### Parameters
node: GraphNodePotential descendant of node.

#### Returns boolean
If node is ancestor for another node.

#### Example

`if (body.isAncestorOf(foot)) {    // foot is within body's hierarchy}`Copy

### isDescendantOf
- isDescendantOf(node: GraphNode): booleanCheck if node is descendant of another node.

#### Parameters
node: GraphNodePotential ancestor of node.

#### Returns boolean
If node is descendant of another node.

#### Example

`if (roof.isDescendantOf(house)) {    // roof is descendant of house entity}`Copy

### lookAt
- lookAt(    x: number,    y: number,    z: number,    ux?: number,    uy?: number,    uz?: number,): voidReorients the graph node so that the negative z-axis points towards the target.

#### Parameters
x: numberX-component of the world space coordinate to look at.
- y: numberY-component of the world space coordinate to look at.
- z: numberZ-component of the world space coordinate to look at.
- `Optional`ux: numberX-component of the up vector for the look at transform. Defaults to 0.
- `Optional`uy: numberY-component of the up vector for the look at transform. Defaults to 1.
- `Optional`uz: numberZ-component of the up vector for the look at transform. Defaults to 0.

#### Returns void

#### Example
`// Look at the world space origin, using the (default) positive y-axis for upthis.entity.lookAt(0, 0, 0);`Copy

#### Example
`// Look at world space coordinate [10, 10, 10], using the negative world y-axis for upthis.entity.lookAt(10, 10, 10, 0, -1, 0);`Copy

- lookAt(target: Vec3, up?: Vec3): voidReorients the graph node so that the negative z-axis points towards the target.

#### Parameters
target: Vec3The world space coordinate to look at.
- `Optional`up: Vec3The world space up vector for look at transform. Defaults to Vec3.UP.

#### Returns void

#### Example
`// Look at another entity, using the (default) positive y-axis for upconst target = otherEntity.getPosition();this.entity.lookAt(target);`Copy

#### Example
`// Look at another entity, using the negative world y-axis for upconst target = otherEntity.getPosition();this.entity.lookAt(target, pc.Vec3.DOWN);`Copy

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

### remove
- remove(): voidRemove graph node from current parent.

#### Returns void

### removeChild
- removeChild(child: GraphNode): voidRemove the node from the child list and update the parent value of the child.

#### Parameters
child: GraphNodeThe node to remove.

#### Returns void

#### Example
`const child = this.entity.children[0];this.entity.removeChild(child);`Copy

### removeComponent
- removeComponent(type: string): voidRemove a component from the Entity.

#### Parameters
type: stringThe name of the Component type.

#### Returns void

#### Example
`const entity = new pc.Entity();entity.addComponent("light"); // add new light componententity.removeComponent("light"); // remove light component`Copy

### reparent
- reparent(parent: GraphNode, index?: number): voidRemove graph node from current parent and add as child to new parent.

#### Parameters
parent: GraphNodeNew parent to attach graph node to.
- `Optional`index: numberThe child index where the child node should be placed.

#### Returns void

### rotate
- rotate(x: number, y: number, z: number): voidRotates the graph node in world space by the specified Euler angles. Eulers are specified in
degrees in XYZ order.

#### Parameters
x: numberRotation around world space x-axis in degrees.
- y: numberRotation around world space y-axis in degrees.
- z: numberRotation around world space z-axis in degrees.

#### Returns void

#### Example
`this.entity.rotate(0, 90, 0);`Copy

- rotate(rotation: Vec3): voidRotates the graph node in world space by the specified Euler angles. Eulers are specified in
degrees in XYZ order.

#### Parameters
rotation: Vec3Vector holding world space rotation.

#### Returns void

#### Example
`const rotation = new pc.Vec3(0, 90, 0);this.entity.rotate(rotation);`Copy

### rotateLocal
- rotateLocal(x: number, y: number, z: number): voidRotates the graph node in local space by the specified Euler angles. Eulers are specified in
degrees in XYZ order.

#### Parameters
x: numberRotation around local space x-axis in degrees.
- y: numberRotation around local space y-axis in degrees.
- z: numberRotation around local space z-axis in degrees.

#### Returns void

#### Example
`this.entity.rotateLocal(0, 90, 0);`Copy

- rotateLocal(rotation: Vec3): voidRotates the graph node in local space by the specified Euler angles. Eulers are specified in
degrees in XYZ order.

#### Parameters
rotation: Vec3Vector holding local space rotation.

#### Returns void

#### Example
`const rotation = new pc.Vec3(0, 90, 0);this.entity.rotateLocal(rotation);`Copy

### setEulerAngles
- setEulerAngles(x: number, y: number, z: number): voidSets the world space rotation of the specified graph node using Euler angles. Eulers are
interpreted in XYZ order.

#### Parameters
x: numberRotation around world space x-axis in degrees.
- y: numberRotation around world space y-axis in degrees.
- z: numberRotation around world space z-axis in degrees.

#### Returns void

#### Example
`this.entity.setEulerAngles(0, 90, 0);`Copy

- setEulerAngles(angles: Vec3): voidSets the world space rotation of the specified graph node using Euler angles. Eulers are
interpreted in XYZ order.

#### Parameters
angles: Vec3Vector holding rotations around world space axes in degrees.

#### Returns void

#### Example
`const angles = new pc.Vec3(0, 90, 0);this.entity.setEulerAngles(angles);`Copy

### setLocalEulerAngles
- setLocalEulerAngles(x: number, y: number, z: number): voidSets the local space rotation of the specified graph node using Euler angles. Eulers are
interpreted in XYZ order.

#### Parameters
x: numberRotation around local space x-axis in degrees.
- y: numberRotation around local space y-axis in degrees.
- z: numberRotation around local space z-axis in degrees.

#### Returns void

#### Example
`// Set rotation of 90 degrees around y-axis via 3 numbersthis.entity.setLocalEulerAngles(0, 90, 0);`Copy

- setLocalEulerAngles(angles: Vec3): voidSets the local space rotation of the specified graph node using Euler angles. Eulers are
interpreted in XYZ order.

#### Parameters
angles: Vec3Vector holding rotations around local space axes in degrees.

#### Returns void

#### Example
`// Set rotation of 90 degrees around y-axis via a vectorconst angles = new pc.Vec3(0, 90, 0);this.entity.setLocalEulerAngles(angles);`Copy

### setLocalPosition
- setLocalPosition(x: number, y: number, z: number): voidSets the local space position of the specified graph node.

#### Parameters
x: numberX-coordinate of local space position.
- y: numberY-coordinate of local space position.
- z: numberZ-coordinate of local space position.

#### Returns void

#### Example
`this.entity.setLocalPosition(0, 10, 0);`Copy

- setLocalPosition(position: Vec3): voidSets the local space position of the specified graph node.

#### Parameters
position: Vec3Vector holding local space position.

#### Returns void

#### Example
`const pos = new pc.Vec3(0, 10, 0);this.entity.setLocalPosition(pos);`Copy

### setLocalRotation
- setLocalRotation(x: number, y: number, z: number, w: number): voidSets the local space rotation of the specified graph node.

#### Parameters
x: numberX-component of local space quaternion rotation.
- y: numberY-component of local space quaternion rotation.
- z: numberZ-component of local space quaternion rotation.
- w: numberW-component of local space quaternion rotation.

#### Returns void

#### Example
`this.entity.setLocalRotation(0, 0, 0, 1);`Copy

- setLocalRotation(rotation: Quat): voidSets the local space rotation of the specified graph node.

#### Parameters
rotation: QuatQuaternion holding local space rotation.

#### Returns void

#### Example
`const q = new pc.Quat();this.entity.setLocalRotation(q);`Copy

### setLocalScale
- setLocalScale(x: number, y: number, z: number): voidSets the local space scale factor of the specified graph node.

#### Parameters
x: numberX-coordinate of local space scale.
- y: numberY-coordinate of local space scale.
- z: numberZ-coordinate of local space scale.

#### Returns void

#### Example
`this.entity.setLocalScale(10, 10, 10);`Copy

- setLocalScale(scale: Vec3): voidSets the local space scale factor of the specified graph node.

#### Parameters
scale: Vec3Vector holding local space scale.

#### Returns void

#### Example
`const scale = new pc.Vec3(10, 10, 10);this.entity.setLocalScale(scale);`Copy

### setPosition
- setPosition(x: number, y: number, z: number): voidSets the world space position of the specified graph node.

#### Parameters
x: numberX-coordinate of world space position.
- y: numberY-coordinate of world space position.
- z: numberZ-coordinate of world space position.

#### Returns void

#### Example
`this.entity.setPosition(0, 10, 0);`Copy

- setPosition(position: Vec3): voidSets the world space position of the specified graph node.

#### Parameters
position: Vec3Vector holding world space position.

#### Returns void

#### Example
`const position = new pc.Vec3(0, 10, 0);this.entity.setPosition(position);`Copy

### setPositionAndRotation
- setPositionAndRotation(position: Vec3, rotation: Quat): voidSets the world space position and rotation of the specified graph node. This is faster than
setting the position and rotation independently.

#### Parameters
position: Vec3The world space position to set.
- rotation: QuatThe world space rotation to set.

#### Returns void

#### Example
`const position = new pc.Vec3(0, 10, 0);const rotation = new pc.Quat().setFromEulerAngles(0, 90, 0);this.entity.setPositionAndRotation(position, rotation);`Copy

### setRotation
- setRotation(x: number, y: number, z: number, w: number): voidSets the world space rotation of the specified graph node.

#### Parameters
x: numberX-component of world space quaternion rotation.
- y: numberY-component of world space quaternion rotation.
- z: numberZ-component of world space quaternion rotation.
- w: numberW-component of world space quaternion rotation.

#### Returns void

#### Example
`this.entity.setRotation(0, 0, 0, 1);`Copy

- setRotation(rotation: Quat): voidSets the world space rotation of the specified graph node.

#### Parameters
rotation: QuatQuaternion holding world space rotation.

#### Returns void

#### Example
`const rotation = new pc.Quat();this.entity.setRotation(rotation);`Copy

### translate
- translate(x: number, y: number, z: number): voidTranslates the graph node in world space by the specified translation vector.

#### Parameters
x: numberX-coordinate of world space translation.
- y: numberY-coordinate of world space translation.
- z: numberZ-coordinate of world space translation.

#### Returns void

#### Example
`this.entity.translate(10, 0, 0);`Copy

- translate(translation: Vec3): voidTranslates the graph node in world space by the specified translation vector.

#### Parameters
translation: Vec3Vector holding world space translation.

#### Returns void

#### Example
`const translation = new pc.Vec3(10, 0, 0);this.entity.translate(translation);`Copy

### translateLocal
- translateLocal(x: number, y: number, z: number): voidTranslates the graph node in local space by the specified translation vector.

#### Parameters
x: numberX-coordinate of local space translation.
- y: numberY-coordinate of local space translation.
- z: numberZ-coordinate of local space translation.

#### Returns void

#### Example
`this.entity.translateLocal(10, 0, 0);`Copy

- translateLocal(translation: Vec3): voidTranslates the graph node in local space by the specified translation vector.

#### Parameters
translation: Vec3Vector holding local space translation.

#### Returns void

#### Example
`const t = new pc.Vec3(10, 0, 0);this.entity.translateLocal(t);`Copy

## Events

### StaticEVENT_DESTROY
EVENT_DESTROY: string = 'destroy'Fired after the entity is destroyed.

#### Example
`entity.on('destroy', (e) => {    console.log(`Entity ${e.name} has been destroyed`);});`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorProperties_childrenanimanimationaudiolistenerbuttoncameracollisionelementgsplatlayoutchildlayoutgrouplightmodelnameparticlesystemrenderrigidbodyscreenscriptscrollbarscrollviewsoundspritetagsAccessorschildrenenabledforwardgraphDepthparentpathrightrootupMethods_notifyHierarchyStateChanged_onHierarchyStateChangedaddChildaddComponentclonedestroyfindfindByGuidfindByNamefindByPathfindByTagfindComponentfindComponentsfindOnefindScriptfindScriptsfireforEachgetEulerAnglesgetLocalEulerAnglesgetLocalPositiongetLocalRotationgetLocalScalegetLocalTransformgetPositiongetRotationgetWorldTransformhasEventinsertChildisAncestorOfisDescendantOflookAtoffononceremoveremoveChildremoveComponentreparentrotaterotateLocalsetEulerAnglessetLocalEulerAnglessetLocalPositionsetLocalRotationsetLocalScalesetPositionsetPositionAndRotationsetRotationtranslatetranslateLocalEventsEVENT_DESTROY