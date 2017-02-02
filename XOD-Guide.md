## Mental model

## Conceptual model

### Project

### Meta

### Patch

### Node

### Link

### Pin

### Implementation


## Implementation

### v2

#### Intermediate representation (IR)

```typescript
type License = 'Apache-2.0' | 'GPL-3.0' | 'GPL-3.0+' | 'MIT';
type UUID = string;
type ShortId = string;
type Path = string;
type Label = string;
type Source = string;
type Platform = 'any' | 'espruino' | 'nodejs';

namespace v2 {
    type Project = Meta & {
        patches: {[key in ShortId | Path | Label]: Patch}
    };

    type Meta = {
        authors: string[]
        description: string
        license: License
    };

    type Patch = {
        label?: Label
        nodes: {[key in ShortId]: Node}
        links: {[key in ShortId]: Link}
        pins: {[key in ShortId]: Pin}
        impls?: {[key in Platform]: Implementation}
    };

    type Node = {};

    type Link = {};

    type Pin = {};

    type Implementation = Source;
}
```

#### File system (FS)

##### Structure

```
/xod-stdlib/
└── xod                     # (1) `Project` username
    └── core                # (2) `Project` namespacing (arbitrary folder levels)
        ├── and             # (3) `Patch` folder
        │   ├── any.js      # (4) `Platform`-specific `Implementation` file
        │   └── patch.xodm  # (5) `Patch`'s `Meta` file
        ...
        ├── button
        │   ├── espruino.js # (4) `Platform`-specific `Implementation` file
        │   └── patch.xodm
        ...
        ├── choose_range
        │   ├── patch.xodm
        │   └── patch.xodp  # (6) `Patch` file
        ...
        ├── file_read
        │   ├── nodejs.js   # (4) `Platform`-specific `Implementation` file
        │   └── patch.xodm
        ...
        ├── inputBool       # (7) `InputTerminalPatch` file
        │   └── patch.xodm
        ...
        ├── outputBool      # (8) `OutputTerminalPatch` file
        │   └── patch.xodm
        ...
        ├── project.xod     # (9) `ProjectMeta` file
        ...
```

##### Features

**(1) `Project` username**

**(2) `Project` namespacing (arbitrary folder levels)**

**(3) `Patch` folder**

**(4) `Platform`-specific `Implementation` file**

**(5) `Patch`'s `Meta` file**

**(6) `Patch` file**

**(7) `InputTerminalPatch` file**

**(8) `OutputTerminalPatch` file**

**(9) `ProjectMeta` file**

#### {IR → FS} transformation

#### {FS → IR} transformation