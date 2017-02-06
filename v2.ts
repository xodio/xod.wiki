// todo: harden by incorporating [](https://github.com/Microsoft/TypeScript/pull/12114) into [](https://github.com/YousefED/typescript-json-schema)

export namespace v2 {
  export type Author = string;

  export type DataType = 'bool' | 'number' | 'pulse' | 'string';

  export type DataValue = boolean | number | string;

  export type Description = string;

  export type Label = string;

  export type License = 'Apache-2.0' | 'GPL-3.0' | 'GPL-3.0+' | 'MIT';

  export type Link = {
    id: LinkId
    input: PinRef
    output: PinRef
  };

  export type LinkId = string;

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

  export type PinKey = PinId | Label;

  export type PinRef = {
    nodeId: NodeId
    pinKey: PinKey
  };

  export type Platform = 'any' | 'espruino' | 'nodejs';

  export type ProjectMeta = {
    authors: Author[]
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
      label: Label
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
    };
  }

  export namespace fs {
    export type Project = ProjectMetaFile & {
      [patchPath: /*PatchPath*/string]: Patch
    };

    export type Patch =
      TerminalPatch |
      PatchMetaFile & PatchDefinitionFile |
      PatchMetaFile & PatchImplementationFile |
      PatchMetaFile & PatchDefinitionFile & PatchImplementationFile;

    export type TerminalPatch = PatchMetaFile;

    export type ProjectMetaFile = {
      'project.xod': ProjectMeta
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
