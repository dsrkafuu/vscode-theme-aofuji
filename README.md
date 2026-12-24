<h1 align="center">
  <img src="https://raw.githubusercontent.com/dsrkafuu/vscode-theme-aofuji/main/assets/icon.png" alt="" width="96" />
  <br />
  Aofuji Light Theme
</h1>

<p align="center">
  Two light themes for VS Code and Zed. Choose <strong>Aofuji</strong> for blue accents or <strong>Oranji</strong> for orange.
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=dsrkafuu.vscode-theme-aofuji"><img alt="Version 2.0.0" src="https://img.shields.io/badge/version-2.0.0-8aa2d3" /></a>
  <a href="https://github.com/dsrkafuu/vscode-theme-aofuji/blob/main/LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-ff9940" /></a>
</p>

## Preview

Both variants share a warm white background and the same syntax colors. The accent changes the active line number, selections, and other interface highlights.

**VS Code · Oranji** &nbsp; [View Aofuji](https://raw.githubusercontent.com/dsrkafuu/vscode-theme-aofuji/main/assets/vscode-aofuji.png)

![Oranji in VS Code with the Explorer, TypeScript editor, and integrated terminal](https://raw.githubusercontent.com/dsrkafuu/vscode-theme-aofuji/main/assets/vscode-oranji.png)

**Zed · Aofuji** &nbsp; [View Oranji](https://raw.githubusercontent.com/dsrkafuu/vscode-theme-aofuji/main/assets/zed-oranji.png)

![Aofuji in Zed with the project panel, TypeScript editor, and terminal](https://raw.githubusercontent.com/dsrkafuu/vscode-theme-aofuji/main/assets/zed-aofuji.png)

## Installation

### VS Code

Install from the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=dsrkafuu.vscode-theme-aofuji) or [Open VSX](https://open-vsx.org/extension/dsrkafuu/vscode-theme-aofuji), or run this command in a terminal with the VS Code CLI installed.

```sh
code --install-extension dsrkafuu.vscode-theme-aofuji
```

Run **Preferences: Color Theme** in the Command Palette and select **Aofuji** or **Oranji**.

### Zed

1. [Download the repository](https://github.com/dsrkafuu/vscode-theme-aofuji/archive/refs/heads/main.zip) and extract it, or clone it locally.
2. Run `zed: install dev extension` in the Command Palette and select the `zed/` folder containing `extension.toml`. Keep the folder in place. The theme files are ready to use without a build.
3. Run `theme selector: toggle` and choose **Aofuji** or **Oranji**.

## Upgrading from 1.x

Version 2 uses upright comments by default. If you selected a **No Italic** theme in VS Code, choose its new name in the theme picker or update `workbench.colorTheme` in your settings.

| Previous theme                   | Version 2 |
| -------------------------------- | --------- |
| `Aofuji` or `Aofuji (No Italic)` | `Aofuji`  |
| `Oranji` or `Oranji (No Italic)` | `Oranji`  |

Update any theme-specific settings that use the old names, such as `[Aofuji (No Italic)]`. To keep the original italic comments, use the [italic comment settings](#italic-comments) below.

## Recommended settings

The previews use [Cascadia Code](https://github.com/microsoft/cascadia-code) at weight 500 and size 13. For matching file icons, install [Material Icon Theme](https://marketplace.visualstudio.com/items?itemName=PKief.material-icon-theme) in VS Code. In Zed, install [Colored Zed Icons Theme](https://zed.dev/extensions/colored-zed-icons-theme) and select `Colored Zed Icons Theme Light`.

Merge the settings you want into your editor's JSON settings. Set the bracket options to `false` to keep brackets the same color at every nesting level.

### VS Code settings

```json
{
  "editor.fontFamily": "'Cascadia Code', 'Sarasa Gothic SC', 'Sarasa Gothic JP', monospace",
  "editor.fontLigatures": true,
  "editor.fontWeight": "500",
  "editor.bracketPairColorization.enabled": true,
  "editor.guides.bracketPairs": true,
  "editor.guides.highlightActiveBracketPair": true
}
```

### Zed settings

```json
{
  "buffer_font_family": "Cascadia Code",
  "buffer_font_weight": 500,
  "colorize_brackets": true
}
```

### Italic comments

**VS Code** supports separate rules for TextMate scopes and semantic tokens. Set both so comments stay italic when a language server starts.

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

**Zed** supports [per-theme overrides](https://zed.dev/docs/themes) for both regular and documentation comments.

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

## Development

See the [contributing guide](https://github.com/dsrkafuu/vscode-theme-aofuji/blob/main/CONTRIBUTING.md) for local builds, testing, and releases. To [report a highlighting issue](https://github.com/dsrkafuu/vscode-theme-aofuji/issues), include your editor version, theme, language, and a short example.

## License

The source code and both editor extensions are available under the [MIT License](https://github.com/dsrkafuu/vscode-theme-aofuji/blob/main/LICENSE).
