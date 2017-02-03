# Conceptual model

- Project
- Meta
- Patch
- Node
- Link
- Pin
- Implementation

# Physical model

## v2

```typescript
namespace v2 {
  type Author = string;
  type Category = 'configuration' | 'hardware' | 'io' | 'patch';
  type Description = string;
  type Label = string;
  type License = 'Apache-2.0' | 'GPL-3.0' | 'GPL-3.0+' | 'MIT';
  type NodePosition = {
    x: number
    y: number
  };
  type PatchPointer = string;
  type Path = string;
  type PinDirection = 'input' | 'output';
  type PinMode = 'pin';
  type PinRef = {
    nodeId: UUID
    pinKey: Label | UUID
  };
  type PinType = 'bool' | 'number' | 'pulse' | 'string';
  type Platform = 'any' | 'espruino' | 'nodejs';
  type ShortId = string;
  type Source = string;
  type UUID = string;

  namespace ir {
    type Project = Meta & {
      patches: {[key in PatchPointer]: Patch}
    };

    type Meta = {
      authors: Author[]
      description: Description
      license: License
    };

    type Patch = {
      impls: {[key in Platform]: Implementation}
      label: Label
      links: {[key in ShortId]: Link}
      nodes: {[key in ShortId]: Node}
      pins: {[key in Label | ShortId]: Pin}
    };

    type Node = {
      id: ShortId
      pins: {[key in Label]: { // TODO: what's that?
        curried: boolean
        value: 'once'
      }}
      position: NodePosition
      type: PatchPointer
    };

    type Link = {
      id: ShortId
      input: PinRef
      output: PinRef
    };

    type Pin = {
      direction: PinDirection
      key: Label | ShortId
      type: PinType
    };

    type Implementation = Source;
  }

  namespace fs {
    type Project = ProjectMetaFile & {[key in Label]: Patch};

    type Patch = PlatformAgnosticPatch | PlatformSpecificPatch | InputTerminalPatch | OutputTerminalPatch;

    type PlatformAgnosticPatch = PatchMetaFile & PatchDefinitionFile;

    type PlatformSpecificPatch = PatchMetaFile & PatchImplementationFile;

    type InputTerminalPatch = PatchMetaFile;

    type OutputTerminalPatch = PatchMetaFile;

    type ProjectMetaFile = {
      'project.xod': {
        libs: Path[]
        meta: {
          author: Author
          name: string
        }
      }
    };

    type PatchDefinitionFile = {
      'patch.xodp': {
        links: {[id in typeof Link.id]: Link}
        nodes: {[id in typeof Node.id]: Node}
      }
    };

    type PatchMetaFile = {
      'patch.xodm': {
        category: Category
        label: Label
        patchNode: boolean
        pins: {[id in typeof Pin.nodeId]: Pin}
        properties: { // TODO: what's that?
          key: Label
          label: Label
          type: 'string'
          value: Label
          widget: 'IOLabel'
        }[]
        pure: boolean
      }
    };

    type Node = {
      id: UUID
      position: NodePosition
      properties: {
        label: Label
        pinLabel: Label
      }
      typeId: PatchPointer
    };

    type Link = {
      id: UUID
      pins: PinRef
    };

    type Pin = {
      description: Description
      direction: PinDirection
      index: number
      injected: boolean
      key: Label | UUID // TODO: what's that?
      label: Label
      modes: PinMode
      nodeId: UUID
      pinLabel: Label
      type: PinType
      value: PinType
    };

    type PatchImplementationFile = {[key in Platform]: Source};
  }
}
```

### Intermediate representation (IR)

See `v2.ir`.

### File system representation (FS)

```
/xod-stdlib/
└── xod                     # (1) `v2.fs.Project` username
    └── core                # (2) `v2.fs.Project` namespacing (arbitrary folder levels)
        ├── and             # (3) `v2.fs.PlatformSpecificPatch` folder
        │   ├── any.js      # (4) `v2.fs.PatchImplementationFile` file
        │   └── patch.xodm  # (5) `v2.fs.PatchMetaFile` file
        ...
        ├── button          # (3) `v2.fs.PlatformSpecificPatch` folder
        │   ├── espruino.js
        │   └── patch.xodm
        ...
        ├── choose_range    # (6) `v2.fs.PlatformAgnosticPatch` folder
        │   ├── patch.xodm  # (5) `v2.fs.PatchMetaFile` file
        │   └── patch.xodp  # (7) `v2.fs.PatchDefinitionFile` file
        ...
        ├── file_read       # (3) `v2.fs.PlatformSpecificPatch` folder
        │   ├── nodejs.js
        │   └── patch.xodm
        ...
        ├── inputBool       # (8) `v2.fs.InputTerminalPatch` folder
        │   └── patch.xodm  # (7) `v2.fs.PatchDefinitionFile` file
        ...
        ├── outputBool      # (9) `v2.fs.OutputTerminalPatch` folder
        │   └── patch.xodm  # (7) `v2.fs.PatchDefinitionFile` file
        ...
        ├── project.xod     # (10) `v2.fs.ProjectMetaFile` file
        ...
```

- (1) `v2.fs.Project` username
- (2) `v2.fs.Project` namespacing (arbitrary folder levels)
- (3) `v2.fs.PlatformSpecificPatch` folder
- (4) `v2.fs.PatchImplementationFile` file
- (5) `v2.fs.PatchMetaFile` file
- (6) `v2.fs.PlatformAgnosticPatch` folder
- (7) `v2.fs.PatchDefinitionFile` file
- (8) `v2.fs.InputTerminalPatch` folder
- (9) `v2.fs.OutputTerminalPatch` folder
- (10) `v2.fs.ProjectMetaFile` file

### {IR → FS} transformation

### {FS → IR} transformation
