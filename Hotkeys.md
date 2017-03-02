The table below summarizes all hotkeys the IDE have or should have. This is a single source of truth that aims to avoid UX conflicts when the same shortcut handling is scattered across the code.

The table is sorted lexicographically by action keys.

## Legend

- :desktop_computer: desktop IDE only
- :ghost: developer’s version only
- :+1: works correctly 
- :bug: not works or works incorrectly
- :pushpin: native browser keystroke that should be preserved
- :smiling_imp: native browser keystroke that’s overriden

## Hotkeys

| Shortcut      | Mode    | Action  |  Done?  |
| ------------- | ------- | ------- | ------- |
| BKSPACE       | Normal  | Delete selected items | :bug: |  
| BKSPACE       | Linking | Cancel linking | :bug:  |  
| DEL           | Normal  | Delete selected items | :bug: |  
| DEL           | Linking | Cancel linking | :bug:  |  
| ESC           | Normal  | Select none | |  
| ESC           | Linking | Cancel linking | :+1: |  
| F1            | Normal  | :smiling_imp: Open selected node’s help  | |
| F2            | Normal  | Focus & select all text of selected node’s label field  | |
| F11           | Normal  | :pushpin: Toggle fullscreen | :+1: |
| SPACE         | Normal  | :smiling_imp: Open node search dialog | | 
| Ctrl+PgDn     | Normal  | :desktop_computer: Swith to next tab | |
| Ctrl+PgUp     | Normal  | :desktop_computer: Swith to previous tab | |
| Ctrl+Shift+=  |         | :pushpin: Zoom in | :+1: |
| Ctrl+-        |         | :pushpin: Zoom out | :+1: |
| Ctrl+0        |         | :pushpin: Zoom to actual size | :+1: |
| Ctrl+[        |         | :pushpin: Navigate back through tabs | |
| Ctrl+]        |         | :pushpin: Navigate forward through tabs | |
| Ctrl+1,2,…,8  | Normal  | :desktop_computer: Open n-th tab | |
| Alt+1,2,…,8   | Normal  | :desktop_computer: Open n-th tab | |
| Ctrl+A        | Normal  | :smiling_imp: Select all ||  
| Ctrl+C        | Normal  | :smiling_imp: Copy a selection to the clipboard | |  
| Ctrl+E        |         | :pushpin: Search in URL bar  | :+1: |
| H             | Normal  | Open selected node’s help  | |
| Ctrl+H        | Normal  | Toggle react dev tools **(hide deeper?)**  | :+1: |
| I             | Normal  | Insert input terminal node | |
| O             | Normal  | Insert output terminal node | |
| Ctrl+Shift+I  | Normal  | Toggle developer tools | :+1: |  
| Ctrl+L        |         | :pushpin: Focus URL bar | :+1: |  
| N             | Normal  | Repeat node insertion  | |
| Ctrl+N        | Normal  | :desktop_computer: New patch | :+1: |  
| Ctrl+P        | Normal  | :smiling_imp: Open current patch in a print-friendly representation | |  
| Ctrl+R        | Normal  | :ghost: Reload app contents | :+1: |  
| Ctrl+S        | Normal  | :smiling_imp: Save current patch ||  
| Ctrl+Shift+S  | Normal  | Save all (aka Save project) ||  
| Ctrl+Shift+T  | Normal  | :desktop_computer: Unclose tab ||
| Ctrl+U        |         | :pushpin: View page source | :+1: |
| Ctrl+V        | Normal  | Paste | |  
| Ctrl+W        | Normal  | :desktop_computer: Close current tab | |  
| Ctrl+X        | Normal  | Cut a selection to the clipboard | |  
| Ctrl+Y        | Normal  | Redo    | :+1: |  
| Ctrl+Z        | Normal  | Undo    | :+1: |  
| Ctrl+Shift+Z  | Normal  | Redo    | :+1: |  