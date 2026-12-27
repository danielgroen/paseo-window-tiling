# Window tiling

Moves and resizes the Paseo desktop window with keyboard shortcuts, so you can put it on one half of the screen or fill the screen without using the mouse.

## How it works

The plugin runs only in the Paseo desktop app (Electron). It reads the free area of the current screen and moves and resizes the window to fit it. In a browser or on a phone the plugin registers nothing.

## Shortcuts

| Action           | Default keys                 |
| ---------------- | ---------------------------- |
| Tile left half   | Ctrl+Alt+Left arrow          |
| Tile right half  | Ctrl+Alt+Right arrow         |
| Tile top half    | Ctrl+Alt+Up arrow            |
| Tile bottom half | Ctrl+Alt+Down arrow          |
| Fill screen      | Ctrl+Alt+Enter or Ctrl+Alt+F |

You can change every shortcut in Settings > Shortcuts, and you can run each action from the Command Center.

## Requirements and limits

- Paseo 0.22.1 or later, desktop app newer than 0.19.2.
- Works on macOS, Windows, and Linux.
- Some Linux desktops (such as GNOME) use Ctrl+Alt+arrow keys to switch workspaces. If so, change the tiling keys in Settings > Shortcuts.
- The plugin reads no data and makes no network requests.
