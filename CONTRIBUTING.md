# Contributing to Aofuji

## Local setup

Use [Bun](https://bun.sh/) at the version listed in `packageManager` in the root `package.json`. Run all project commands from the repository root.

```sh
git clone https://github.com/dsrkafuu/vscode-theme-aofuji.git
cd vscode-theme-aofuji
bun install --frozen-lockfile
bun run dev
```

The watcher builds both themes on startup and when their TypeScript sources change. Run `bun run compile` for a one-time build or to refresh copied documentation and assets.

## Project structure

| Path               | Purpose                                                           |
| ------------------ | ----------------------------------------------------------------- |
| `src/palette.ts`   | Shared colors and the accent pair for each variant                |
| `src/vscode.ts`    | VS Code workbench, TextMate, and semantic token rules             |
| `src/zed.ts`       | Zed interface, terminal, and Tree-sitter rules                    |
| `scripts/build.ts` | Version sync, manifest checks, theme generation, and file copying |
| `vscode/`          | VS Code manifest and packaging rules                              |
| `zed/`             | Zed extension manifest, generated themes, and license             |
| `assets/`          | Extension icon and README screenshots                             |

Edit the TypeScript sources for color changes. Commit the generated `src/colors.css`, `zed/themes/aofuji.json`, and `zed/LICENSE` when they change. Zed loads the extension directly from this directory. Git ignores the generated VS Code files and VSIX packages.

## Testing

- **VS Code** — Open the repository root, build the themes, and press F5 to launch the **Aofuji Dev** extension host. Select each variant with **Preferences: Color Theme**. Run **Developer: Inspect Editor Tokens and Scopes** to check the rule behind a color.
- **Zed** — Run `zed: install dev extension` and select `zed/`. Use `theme selector: toggle` to switch variants. After rebuilding, use **Rebuild** on the dev extension in the Extensions view. A dev extension overrides a published copy with the same ID.

Compare both variants on the same files. Check TSX components and native tags, CSS selectors, JSON keys, Markdown source and preview, and added and removed lines in a Git diff. For terminal changes, check normal, bright, and dim text on the light background. Language extensions and semantic tokens can affect the result.

```sh
bun run check
bun run build
```

The first command checks types, lint, and formatting, then regenerates both themes. The second creates a VSIX in the repository root. Both `bun run build` and `bun run package` compile before packaging. CI checks the generated files against the commit with `git diff --exit-code`.

## Release

1. Set the version in the root `package.json` and update `CHANGELOG.md` with the release date and migration notes.
2. Run the checks and build above. Review the generated files, the README badge, `vscode/package.json`, and `zed/extension.toml`. Confirm the version and extension IDs before committing.
3. Test the VSIX and the Zed extension from the release commit. Push the reviewed commit to `main` and confirm CI passes. Check that the README images load from GitHub before publishing.

### Visual Studio Marketplace and Open VSX

Use the same VSIX for both registries. Set `VSCE_PAT` and `OVSX_PAT` in your publishing environment. Keep tokens out of the repository and shell history.

```sh
version=$(bun -p 'require("./package.json").version')
vsix="vscode-theme-aofuji-${version}.vsix"
bunx --no-install --bun vsce publish --packagePath "$vsix"
bunx --no-install --bun ovsx publish "$vsix"
```

Verify the version on the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=dsrkafuu.vscode-theme-aofuji) and [Open VSX](https://open-vsx.org/extension/dsrkafuu/vscode-theme-aofuji).

### Zed extension registry

Zed publishes extensions through pull requests to [zed-industries/extensions](https://github.com/zed-industries/extensions). Check the [prerequisites](https://zed.dev/docs/extensions/publishing/prerequisites) and [publishing guide](https://zed.dev/docs/extensions/publishing/publishing-guide) before submitting.

For the first release, add this public repository as an HTTPS submodule in your fork of the registry. Set `RELEASE_COMMIT` to the tested commit SHA on the public branch, then run these commands in the registry checkout.

```sh
git submodule add https://github.com/dsrkafuu/vscode-theme-aofuji.git extensions/aofuji-theme
git -C extensions/aofuji-theme checkout "${RELEASE_COMMIT:?Set RELEASE_COMMIT to the tested commit SHA}"
```

Add this entry to the registry's `extensions.toml`, using the version from `zed/extension.toml`.

```toml
[aofuji-theme]
submodule = "extensions/aofuji-theme"
path = "zed"
version = "2.0.0"
```

For updates, fetch and check out the new release commit in the existing submodule and update the registry version. Keep `path = "zed"` so the registry finds the extension manifest, themes, and MIT license. Install the registry dependencies with `pnpm install --frozen-lockfile`, run `bun run sort-extensions`, commit the submodule pointer and registry changes, and submit a PR for this extension alone.
