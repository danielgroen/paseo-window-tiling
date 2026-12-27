import type { PluginClientContext } from "@getpaseo/plugin/client";
import type { Tile } from "./client/tiling";
import { isDesktopApp, tileWindow } from "./client/web";

const TILES: { tile: Tile; title: string; combo: string }[] = [
  { tile: "left", title: "Tile left half", combo: "Ctrl+Alt+ArrowLeft" },
  { tile: "right", title: "Tile right half", combo: "Ctrl+Alt+ArrowRight" },
  { tile: "top", title: "Tile top half", combo: "Ctrl+Alt+ArrowUp" },
  { tile: "bottom", title: "Tile bottom half", combo: "Ctrl+Alt+ArrowDown" },
  { tile: "fill", title: "Fill screen", combo: "Ctrl+Alt+Enter" },
];

export default function contribute(client: PluginClientContext) {
  // Only the desktop app can move its own window; browsers and phones get nothing.
  if (isDesktopApp()) {
    for (const { tile, title, combo } of TILES) {
      client.addAction({ id: tile, title, context: "global", run: () => tileWindow(tile) });
      client.addKeybinding({ action: tile, combo });
    }
    // A second binding of the same action needs its own ID for Settings > Shortcuts.
    client.addKeybinding({ id: "fill.letter", action: "fill", combo: "Ctrl+Alt+F" });
  }
  return () => {};
}
