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
// todo: harden by incorporating [](https://github.com/Microsoft/TypeScript/pull/12114) into [](https://github.com/YousefED/typescript-json-schema)

export namespace v2 {
  export type Author = string;

  export type DataType = 'bool' | 'number' | 'pulse' | 'string';

  export type DataValue = boolean | number | string;

  export type ProjectName = string;

  export type Description = string;

  export type Label = string;

  export type License = string;

  export type Link = {
    id: LinkId
    input: PinRef
    output: PinRef
  };

  export type LinkId = string;

  export type Name = string;

  export type Node = {
    id: NodeId
    description: Description
    label: Label
    position: NodePosition
    type: PatchPath
  };

  export type NodeId = string;

  export type NodePosition = {
    x: number
    y: number
  };

  export type PatchPath = string;

  export type Pin = {
    description: Description
    direction: PinDirection
    key: PinKey
    label: Label
    order: number
    type: DataType
    value: DataValue
  };

  export type PinDirection = 'input' | 'output';

  export type PinId = string;

  export type PinKey = PinId | Name;

  export type PinRef = {
    nodeId: NodeId
    pinKey: PinKey
  };

  export type Platform = Name;

  export type ProjectMeta = {
    authors: Author[]
    name: ProjectName
    description: Description
    license: License
  };

  export type Source = string;

  export namespace ir {
    export type Project = ProjectMeta & {
      patches: {
        [patchPath: /*PatchPath*/string]: Patch
      }
    };

    export type Patch = {
      impls: {
        [platform: /*Platform*/string]: Source
      }
      links: {
        [linkId: /*LinkId*/string]: Link
      }
      nodes: {
        [nodeId: /*NodeId*/string]: Node
      }
      path: PatchPath
      pins: {
        [pinKey: /*PinKey*/string]: Pin
      }
      longDescription: string
      description: string
    };
  }

  export namespace fs {
    export type Project = ProjectMetaFile & {
      [patchPath: /*PatchPath*/string]: Patch
    };

    export type Patch =
      TerminalPatch |
      PatchMetaFile & PatchLongDescriptionFile? & PatchDefinitionFile |
      PatchMetaFile & PatchLongDescriptionFile? & PatchImplementationFile |
      PatchMetaFile & PatchLongDescriptionFile? & PatchDefinitionFile & PatchImplementationFile;

    export type TerminalPatch = PatchMetaFile;

    export type ProjectMetaFile = {
      'project.xod': ProjectMeta
    };

    export type PatchLongDescriptionFile = {
      'README.md': string
    };

    export type PatchDefinitionFile = {
      'patch.xodp': {
        links: Link[]
        nodes: Node[]
      }
    };

    export type PatchMetaFile = {
      'patch.xodm': {
        label: Label
        pins: Pin[]
      }
    };

    export type PatchImplementationFile = {
      [platform: /*Platform*/string]: Source
    };
  }
}
```

### Intermediate representation (IR)

See `v2.ir`.

### File system representation (FS)

```
/xod-stdlib/
└── xod                     # (1) `v2.fs.Project` owner
    └── core                # (2) `v2.fs.Project` arbitrary folder structure
        ├── and             # (3) Platform-specific `v2.fs.Patch` folder
        │   ├── any.js      # (4) `v2.fs.PatchImplementationFile` file
        │   └── patch.xodm  # (5) `v2.fs.PatchMetaFile` file
        ...
        ├── button          # (3) Platform-specific `v2.fs.Patch` folder
        │   ├── espruino.js
        │   └── patch.xodm
        ...
        ├── choose_range    # (6) Platform-agnostic `v2.fs.Patch` folder
        │   ├── patch.xodm  # (5) `v2.fs.PatchMetaFile` file
        │   └── patch.xodp  # (7) `v2.fs.PatchDefinitionFile` file
        ...
        ├── file_read       # (3) Platform-specific `v2.fs.Patch` folder
        │   ├── nodejs.js
        │   └── patch.xodm
        ...
        ├── inputBool       # (8) Input `v2.fs.TerminalPatch` folder
        │   └── patch.xodm  # (7) `v2.fs.PatchMetaFile` file
        ...
        ├── outputBool      # (9) Output `v2.fs.TerminalPatch` folder
        │   └── patch.xodm  # (7) `v2.fs.PatchMetaFile` file
        ...
        ├── project.xod     # (10) `v2.fs.ProjectMetaFile` file
        ...
```

- (1) `v2.fs.Project` owner
- (2) `v2.fs.Project` arbitrary folder structure
- (3) Platform-specific `v2.fs.Patch` folder
- (4) `v2.fs.PatchImplementationFile` file
- (5) `v2.fs.PatchMetaFile` file
- (6) Platform-agnostic `v2.fs.Patch` folder
- (7) `v2.fs.PatchDefinitionFile` file
- (8) Input `v2.fs.TerminalPatch` folder
- (9) Output `v2.fs.TerminalPatch` folder
- (10) `v2.fs.ProjectMetaFile` file

### {IR → FS} transformation
see https://github.com/xodio/xod/blob/master/packages/xod-fs/src/unpack.js

### {FS → IR} transformation
see https://github.com/xodio/xod/blob/master/packages/xod-fs/src/pack.js

