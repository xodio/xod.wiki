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
