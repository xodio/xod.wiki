This page is for ideas that are still too vague to be filed as issues.
***

1. All transpilers copies `xod/core/constant-*` into the flattened project. Maybe this should be moved to the flattening function and transpilers should just transform the project into needed format and render native code.
2. `normalizePinLabels` from `xod-project` is used in both transpilers and in the client (Inspector). So maybe we should make `normalizedLabel` property in the `Pin` inside `xod-project` and just use this property when we need it.
3. Widgets in the Inspector are messy, to add/remove some property it will affect a lot of files, also there is a function `getPinWidgetProps` in the `NodeInspector` that transforms RenderablePin (using a mix of `xod-project` functions for Pin and Ramda functions) into something that will be passed into PinWidgets... That's all should be refactored to keep the code simpler and clearer.
4. In many places in the project, we can meet code, where we create Node/Link and then associate id using Ramda (not reliable way). So we should either use something like `setNodeId` or make `createNode` and `createLink` functions pure, that accepts `id` as the first argument.