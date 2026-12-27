import { Platform } from "react-native";
import { type Tile, tileRect } from "./tiling";

// Only the browser APIs this plugin actually uses.
declare const navigator: { userAgent?: string };
declare const window: {
  screen: {
    availLeft?: number;
    availTop?: number;
    availWidth: number;
    availHeight: number;
  };
  moveTo(x: number, y: number): void;
  resizeTo(width: number, height: number): void;
};

/** True in the desktop app. In a browser or on a phone the plugin does nothing. */
export function isDesktopApp(): boolean {
  return Platform.OS === "web" && /\bElectron\//.test(navigator.userAgent ?? "");
}

export function tileWindow(tile: Tile): void {
  if (!isDesktopApp()) return;
  const { screen } = window;
  const rect = tileRect(
    {
      x: screen.availLeft ?? 0,
      y: screen.availTop ?? 0,
      width: screen.availWidth,
      height: screen.availHeight,
    },
    tile,
  );
  // Resize first, otherwise the screen edge blocks the move.
  // Resize again, because growing only works once the window is in place.
  window.resizeTo(rect.width, rect.height);
  window.moveTo(rect.x, rect.y);
  window.resizeTo(rect.width, rect.height);
}
