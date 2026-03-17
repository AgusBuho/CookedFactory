# PlayCanvas API Docs - Local Reference

Version: 2.17.0
Source: https://api.playcanvas.com/engine/

This folder contains local copies of the PlayCanvas Engine API documentation for offline reference.

---

## How to find information

| What you need | Where to look |
|---|---|
| A specific class | `docs/api/classes/ClassName.md` |
| Browse a category | `docs/api/categories/[name].md` |
| All available classes | `docs/api/index.md` |
| Check if a class is fetched | `docs/scripts/class-list.json` (fetched: true/false) |

Classes marked **[fetched]** in `index.md` have full local documentation.
For classes not yet fetched, run:

```bash
node docs/scripts/fetch-api.js --class ClassName
```

---

## Available commands

```bash
# Build or refresh the full index (run this first, or to update)
node docs/scripts/fetch-api.js --index

# Fetch the ~40 most important core classes
node docs/scripts/fetch-api.js --tier1

# Fetch a single class on demand
node docs/scripts/fetch-api.js --class Vec3

# Fetch all classes in a category
node docs/scripts/fetch-api.js --category math
```

---

## Tier 1 classes (always available locally after running --tier1)

**Core / Application**
`Application`, `AppBase`, `Entity`, `GraphNode`, `Scene`

**Script System**
`Script`, `ScriptComponent`, `ScriptRegistry`

**Components**
`CameraComponent`, `LightComponent`, `RenderComponent`, `CollisionComponent`, `RigidBodyComponent`, `AnimComponent`, `SoundComponent`, `ElementComponent`, `ButtonComponent`

**Graphics**
`Texture`, `Material`, `StandardMaterial`, `Mesh`, `MeshInstance`, `GraphicsDevice`, `Shader`, `RenderTarget`

**Math**
`Vec2`, `Vec3`, `Vec4`, `Quat`, `Mat4`, `Color`, `BoundingBox`, `BoundingSphere`, `Ray`, `Plane`

**Assets**
`Asset`, `AssetRegistry`

**Input**
`Keyboard`, `Mouse`, `TouchDevice`, `GamePads`

**XR**
`XrManager`

**Other**
`Http`, `I18n`

---

## Key PlayCanvas concepts

- Every object in a 3D scene is an **Entity** (a node in the scene graph)
- Functionality is attached via **Components** (`entity.addComponent('camera', {...})`)
- User logic lives in **Scripts** — classes that extend `Script`, attached via `ScriptComponent`
- Assets (textures, models, sounds) are loaded and managed through **AssetRegistry**
- The main entry point is **Application** which owns the scene, renderer, and asset registry

---

## Directory structure

```
docs/api/
  README.md          ← this file
  index.md           ← all 600+ classes listed with [fetched] annotations
  classes/           ← one .md file per fetched class
  categories/        ← per-category summary lists
docs/scripts/
  fetch-api.js       ← the fetch + HTML-to-markdown script
  class-list.json    ← machine-readable registry (name, category, url, fetched)
```
