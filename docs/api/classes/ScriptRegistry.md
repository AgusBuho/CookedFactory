# ScriptRegistry

Source: https://api.playcanvas.com/engine/classes/ScriptRegistry.html

- ScriptRegistry

# Class ScriptRegistry

Container for all ScriptTypes that are available to this application. Note that
PlayCanvas scripts can access the Script Registry from inside the application with
AppBase#scripts.

#### Hierarchy (View Summary)
- EventHandlerScriptRegistry

##### Index

### Constructors
constructor

### Methods
add
addSchema
fire
get
getSchema
has
hasEvent
list
off
on
once
remove

## Constructors

### constructor
- new ScriptRegistry(app: AppBase): ScriptRegistryCreate a new ScriptRegistry instance.

#### Parameters
app: AppBaseApplication to attach registry to.

#### Returns ScriptRegistry

## Methods

### add
- add(script: typeof ScriptType): booleanAdd ScriptType to registry. Note: when createScript is called, it will add
the ScriptType to the registry automatically. If a script already exists in
registry, and the new script has a `swap` method defined, it will perform code hot swapping
automatically in async manner.

#### Parameters
script: typeof ScriptTypeScript Type that is created
using createScript.

#### Returns boolean

True if added for the first time or false if script already exists.

#### Example

`var PlayerController = pc.createScript('playerController');// playerController Script Type will be added to pc.ScriptRegistry automaticallyconsole.log(app.scripts.has('playerController')); // outputs true`Copy

### addSchema
- addSchema(id: string, schema: AttributeSchema): voidRegisters a schema against a script instance.

#### Parameters
id: stringThe key to use to store the schema
- schema: AttributeSchemaAn schema definition for the script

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

### get
- get(name: string): typeof ScriptTypeGet ScriptType by name.

#### Parameters
name: stringName of a ScriptType.

#### Returns typeof ScriptType
The Script Type if it exists in the
registry or null otherwise.

#### Example

`var PlayerController = app.scripts.get('playerController');`Copy

### getSchema
- getSchema(id: string): AttributeSchema | undefinedReturns a schema for a given script name.

#### Parameters
id: stringThe key to store the schema under

#### Returns AttributeSchema | undefined

- The schema stored under the key

### has
- has(nameOrType: string | typeof ScriptType): booleanCheck if a ScriptType with the specified name is in the registry.

#### Parameters
nameOrType: string | typeof ScriptTypeThe name or type
of ScriptType.

#### Returns boolean
True if ScriptType is in registry.

#### Example

`if (app.scripts.has('playerController')) {    // playerController is in pc.ScriptRegistry}`Copy

### hasEvent
- hasEvent(name: string): booleanTest if there are any handlers bound to an event name.

#### Parameters
name: stringThe name of the event to test.

#### Returns boolean
True if the object has handlers bound to the specified event name.

#### Example

`obj.on('test', () => {}); // bind an event to 'test'obj.hasEvent('test'); // returns trueobj.hasEvent('hello'); // returns false`Copy

### list
- list(): typeof ScriptType[]Get list of all ScriptTypes from registry.

#### Returns typeof ScriptType[]
list of all ScriptTypes
in registry.

#### Example
`// logs array of all Script Type names available in registryconsole.log(app.scripts.list().map(function (o) {    return o.name;}));`Copy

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
- remove(nameOrType: string | typeof ScriptType): booleanRemove ScriptType.

#### Parameters
nameOrType: string | typeof ScriptTypeThe name or type
of ScriptType.

#### Returns boolean
True if removed or False if already not in registry.

#### Example
`app.scripts.remove('playerController');`Copy

### Settings
Member Visibility- Protected
- Inherited
- External

ThemeOSLightDark
### On This Page
ConstructorsconstructorMethodsaddaddSchemafiregetgetSchemahashasEventlistoffononceremove