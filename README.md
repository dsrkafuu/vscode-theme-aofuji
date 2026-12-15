<h1 align="center">
  <br />
  <img src="https://raw.githubusercontent.com/dsrkafuu/vscode-theme-aofuji/main/assets/icon.png" alt="logo" width="128" />
  <br /><br />
  Aofuji Light Theme
  <br /><br />
</h1>

<h4 align="center">A minimal light theme extended from Aofuji for VS Code and Zed.</h4>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=dsrkafuu.vscode-theme-aofuji"><img alt="Version 2.0.0" src="https://img.shields.io/badge/version-2.0.0-8aa2d3"></a>&nbsp;<a href="https://github.com/dsrkafuu/vscode-theme-aofuji/blob/main/LICENSE"><img alt="GitHub License" src="https://img.shields.io/github/license/dsrkafuu/vscode-theme-aofuji"></a>
</p>

## Preview

<p align="center">
  <img alt="Preview" src="https://raw.githubusercontent.com/dsrkafuu/vscode-theme-aofuji/main/assets/preview.png">
</p>

## Usage

### VS Code

Install directly in [Aofuji Light Theme - VS Marketplace](https://marketplace.visualstudio.com/items?itemName=dsrkafuu.vscode-theme-aofuji).

Or from [Open VSX Registry](https://open-vsx.org/extension/dsrkafuu/vscode-theme-aofuji).

Or use:

```bash
ext install dsrkafuu.vscode-theme-aofuji
```

The theme is recommended to be used with icons from [Material Icon Theme](https://github.com/PKief/vscode-material-icon-theme).

### Zed

To install `aofuji-theme` from this repository, run `zed: install dev extension` in the Command Palette and select the `zed/` directory. Open the Theme Selector (`Cmd+K Cmd+T` on macOS) and choose `Aofuji` or `Oranji`.

### Recommended Font

The theme is designed to pair well with Microsoft's [Cascadia Code](https://github.com/microsoft/cascadia-code) font family. A font weight of `500` is recommended for balanced readability on the light background:

```json
{
  "editor.fontFamily": "'Cascadia Code', 'Sarasa Gothic SC', 'Sarasa Gothic JP', monospace",
  "editor.fontLigatures": true,
  "editor.fontWeight": 500
}
```

### Bracket Pair Colorization

The theme supports [bracket pair colorization](https://code.visualstudio.com/docs/editing/editingevolved#_bracket-pair-colorization) and bracket pair guides with colors aligned to its syntax palette. They can be enabled with:

```json
{
  "editor.bracketPairColorization.enabled": true,
  "editor.guides.bracketPairs": true,
  "editor.guides.highlightActiveBracketPair": true
}
```

If you prefer brackets without level-based colors, disable the feature in your VS Code or Cursor settings:

```json
{
  "editor.bracketPairColorization.enabled": false,
  "editor.guides.bracketPairs": false
}
```

### Italic Comments

Comments are non-italic by default in both VS Code and Zed. If you prefer italic comments, enable them in your editor settings:

- **VS Code** (`settings.json`):

```json
{
  "editor.tokenColorCustomizations": {
    "[Aofuji]": { "comments": { "fontStyle": "italic" } },
    "[Oranji]": { "comments": { "fontStyle": "italic" } }
  },
  "editor.semanticTokenColorCustomizations": {
    "[Aofuji]": { "rules": { "comment": { "italic": true } } },
    "[Oranji]": { "rules": { "comment": { "italic": true } } }
  }
}
```

- **Zed** (`~/.config/zed/settings.json`):

```json
{
  "theme_overrides": {
    "Aofuji": {
      "syntax": {
        "comment": { "font_style": "italic" },
        "comment.doc": { "font_style": "italic" }
      }
    },
    "Oranji": {
      "syntax": {
        "comment": { "font_style": "italic" },
        "comment.doc": { "font_style": "italic" }
      }
    }
  }
}
```

## Theme Status

Workbench colors cover both the classic layout and VS Code's Modern UI, including the redesigned Chat and Agents surfaces.

Syntax highlighting has been tested in HTML, JavaScript, CSS and Markdown files, if you encounter problems in other languages, please [raise an issue](https://github.com/dsrkafuu/vscode-theme-aofuji/issues).

If you have suggestions on how to improve the theme, please also [raise an issue](https://github.com/dsrkafuu/vscode-theme-aofuji/issues) or [add a pull request](https://github.com/dsrkafuu/vscode-theme-aofuji/pulls).

## Project Structure

- `src/palette.ts` — Core Aofuji / Oranji color palette definition (single source of truth, also generates `src/colors.css`)
- `src/vscode.ts` — VS Code theme generator (`Aofuji` and `Oranji` variants → `vscode/themes/`)
- `src/zed.ts` — Zed theme generator (`Aofuji` and `Oranji` variants → `zed/themes/aofuji.json`)
- `vscode/` — Standalone VS Code extension package
- `zed/` — Standalone Zed theme extension
- `assets/` — Shared icon and preview assets

## Development

Clone the repository, install dependencies and start the development watcher:

```bash
git clone https://github.com/dsrkafuu/vscode-theme-aofuji.git
cd vscode-theme-aofuji
bun install
bun run dev
```

Then open the folder with VSCode:

- Press `F5` to open a new window with the `vscode/` extension loaded
- Open `File > Preferences > Color Themes` and pick color themes

When opening a file that has a language associated. The languages' configured grammar will tokenize the text and assign 'scopes' to the tokens. To examine these scopes, invoke the `Inspect Editor Tokens and Scopes` command from the Command Palette.

Before submitting changes, run the lint, format, and theme build checks:

```bash
bun run check
```

## Release

Update the version in the root `package.json` and add release notes to `CHANGELOG.md`. The build syncs the version to `vscode/package.json`, `zed/extension.toml`, and the README badge before packaging the VS Code extension.

```bash
bun run build
```

Publish the generated VSIX to the VS Marketplace and Open VSX Registry:

```bash
bunx --bun vsce publish --packagePath vscode-theme-aofuji-<version>.vsix
bunx --bun ovsx publish vscode-theme-aofuji-<version>.vsix -p <token>
```

## License

The source code and both editor themes are licensed under the [MIT License](https://github.com/dsrkafuu/vscode-theme-aofuji/blob/main/LICENSE).
