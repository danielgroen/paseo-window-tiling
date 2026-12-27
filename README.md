# Window tiling for Paseo

A Paseo plugin that tiles the desktop window (left, right, top, or bottom half, or fill) with keyboard shortcuts. See [OVERVIEW.md](OVERVIEW.md) for the shortcuts and limits.

## Development

```bash
paseo plugin install "$(pwd)"
paseo plugin reload window-tiling   # after each change
paseo plugin logs window-tiling
```

- `client/tiling.ts`: pure layout math.
- `client/web.ts`: the only file that touches browser/Electron APIs.
- `assets/icon.svg`: icon source; `assets/icon.png` (512×512) is what the manifest uses.
