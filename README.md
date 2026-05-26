# Folder As Root

**Version:** 0.0.2

Reopens a folder from the File Explorer as the new workspace root (window reloads),
and lets you walk back up the directory tree with one click — like `cd ..`.

## Features

### Open a folder as the workspace root

- Right-click a folder in the Explorer → **Open as Workspace Root**
- Focus a folder in the Explorer and press **Enter** or **Cmd/Ctrl+Shift+Enter**

> VS Code's extension API does not expose a double-click event for the built-in
> File Explorer. The closest supported gestures are the context menu and a
> keybinding on a focused folder.

### Go up one directory (`cd ..`)

- Click the **↑ (arrow-up)** button in the Explorer view's title bar
- Or press **Cmd+Shift+Up** (macOS) / **Ctrl+Shift+Up** (Windows/Linux) with the Explorer focused
- Or run **Folder As Root: Go Up One Directory** from the Command Palette

Reloads the window with the parent directory as the new workspace root.
No-ops when already at the filesystem root.

## Install the packaged VSIX

```
code --install-extension folder-as-root-0.0.2.vsix
```

Or in VS Code: Extensions view → `...` menu → **Install from VSIX...**

## Build the `.vsix` from source

### Prerequisites

- Node.js 18+ and npm
- No global install needed — `@vscode/vsce` is invoked via `npx`

### Steps

```bash
# 1. Install dev dependencies (TypeScript, @types/vscode, @types/node)
npm install

# 2. Compile TypeScript -> out/extension.js
npm run compile

# 3. Package into a .vsix
npx --yes @vscode/vsce@latest package \
  --allow-missing-repository \
  --no-dependencies \
  -o folder-as-root-0.0.1.vsix
```

The flags:

- `--allow-missing-repository` — skips the warning about no `repository` field in `package.json`.
- `--no-dependencies` — this extension has no runtime deps, so don't bundle `node_modules/`.
- `-o <name>.vsix` — sets the output filename (defaults to `<name>-<version>.vsix`).

The resulting `.vsix` lands in the project root and can be installed via the command shown above.

### Bumping the version

Update `"version"` in [package.json](package.json), then rebuild. Keep the
`-o` filename in sync (or omit it to use the auto-derived name).
