export type Tile = "left" | "right" | "top" | "bottom" | "fill";

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Computes where the window goes within the usable area of the screen. */
export function tileRect(area: Rect, tile: Tile): Rect {
  const halfWidth = Math.floor(area.width / 2);
  const halfHeight = Math.floor(area.height / 2);
  switch (tile) {
    case "left":
      return { ...area, width: halfWidth };
    case "right":
      return { ...area, x: area.x + area.width - halfWidth, width: halfWidth };
    case "top":
      return { ...area, height: halfHeight };
    case "bottom":
      return { ...area, y: area.y + area.height - halfHeight, height: halfHeight };
    case "fill":
      return area;
  }
}
