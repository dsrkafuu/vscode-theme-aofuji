# Changelog

All notable changes to this project will be documented in this file. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [2.0.0] - 2026-12-15

### Added

- Add Zed theme extension (`zed/`) with `Aofuji` and `Oranji` variants
- Introduce strongly typed shared palette (`src/palette.ts`) and platform theme generators (`src/vscode.ts`, `src/zed.ts`)

### Changed

- Reorganize repository into a unified multi-editor structure (`src/`, `vscode/`, `zed/`, `assets/`) with synced `2.0.0` versioning
- Default comments to non-italic across both VS Code and Zed themes
- Switch the project and both editor themes to the MIT License
- Upgrade development dependencies to latest versions and switch the build, lint, format, watch, and packaging toolchain to Bun

### Removed

- Remove separate `Aofuji (No Italic)` and `Oranji (No Italic)` VS Code theme variants in favor of unified `Aofuji` and `Oranji` variants

### Fixed

- Remove deprecated/unsupported Chat color keys and add alpha transparency to `chat.linesAddedForeground` and `chat.linesRemovedForeground` for schema compliance

## [1.2.0] - 2026-12-11

### Added

- Add Modern UI shell, card border, sash grip, and Modern Tabs theme color coverage
- Expand Chat, Inline Chat, Agents window, sticky scroll, inlay hint, ghost text, and diff editor theme colors
- Add `$schema` to the color theme source and generated theme files

### Changed

- Move theme build variant settings from `package.json` into `scripts/build.ts` to keep the extension manifest schema-clean

### Fixed

- Remove italic styling from semantic comment tokens in No Italic variants while preserving bold Markdown styles
- Fix button hover background and preserve semantic validation/badge colors in Oranji theme variants

## [1.1.0] - 2026-08-04

### Added

- Add theme coverage for the redesigned Chat and Agents surfaces

### Changed

- Align layered workbench surfaces, borders, and focus states with the VS Code Modern UI

### Fixed

- Keep overlay and Quick Input colors compatible with the public color theme schema

## [1.0.1] - 2026-07-11

### Fixed

- Exclude local environment files from the extension package
- Include the complete 1.0.0 release notes in the packaged changelog

## [1.0.0] - 2026-07-11

### Added

- Add theme-aligned bracket pair colorization and bracket pair guide colors
- Add semantic highlighting for types, callable symbols, and other language-aware tokens

### Changed

- Slightly increase the contrast of the editor foreground text
- Expand foreground color coverage across modern workbench UI surfaces
- Refine TextMate scopes to preserve neutral variables, parameters, properties, and CSS property names
- Replace ESLint and Prettier with Oxlint and Oxfmt
- Modernize the development scripts and theme build error handling
- Run the TypeScript theme build script directly with Bun

## [0.5.0] - 2025-02-27

### Changed

- Clean up the repo & README

## [0.3.5] - 2022-05-06

### Changed

- Temporary fix notice for bracket pair colorization [#148859](https://github.com/microsoft/vscode/issues/148859)

## [0.3.4] - 2022-04-09

### Changed

- Remove redudant files in package

## [0.3.3] - 2021-06-24

### Changed

- Fix editor suggest foreground and highlight color

## [0.3.2] - 2021-04-12

### Changed

- Fix css property highlight

## [0.3.1] - 2021-04-12

### Changed

- Fix types and builtin constants highlight

## [0.3.0] - 2021-04-12

### Added

- Initial release of scope `dsrkafuu`

## [0.2.5] - 2021-04-12

### Removed

- Deprecate this package and migrating to `dsrkafuu.vscode-theme-aofuji`

## [0.2.4] - 2021-02-06

### Changed

- Fix function syntax highlighting

## [0.2.3] - 2021-02-06

### Changed

- Fix new express class

## [0.2.2] - 2020-12-25

### Changed

- Fix language constant syntax

## [0.2.1] - 2020-12-22

### Changed

- Fix JavaScript template string syntax
- Fix html component (vue, jsx, etc.) syntax

## [0.2.0] - 2020-12-18

### Added

- New no italic version
- Bracket match colors remap
- Editor widget colors remap

### Changed

- Optimize syntax highlighting contrast ratio
- Adjust unused code opacity

## [0.1.1] - 2020-12-17

### Changed

- Fix theme metadata

## [0.1.0] - 2020-12-17

### Added

- Initial release
