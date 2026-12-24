import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import project from '../package.json' with { type: 'json' };
import { generateColorsCss } from '../src/palette.ts';
import { VSCODE_LICENSE_HEADER, VSCODE_THEMES, createVsCodeTheme } from '../src/vscode.ts';
import { createZedThemeFamily } from '../src/zed.ts';

const rootDir = path.resolve(import.meta.dirname, '..');
const readmePath = path.join(rootDir, 'README.md');
const colorsCssPath = path.join(rootDir, 'src', 'colors.css');
const licensePath = path.join(rootDir, 'LICENSE');
const vscodeDir = path.join(rootDir, 'vscode');
const vscodeThemesDir = path.join(vscodeDir, 'themes');
const zedDir = path.join(rootDir, 'zed');
const zedOutputPath = path.join(zedDir, 'themes', 'aofuji.json');

const VSCODE_STATIC_FILES: ReadonlyArray<readonly [string, string]> = [
  [readmePath, path.join(vscodeDir, 'README.md')],
  [path.join(rootDir, 'CHANGELOG.md'), path.join(vscodeDir, 'CHANGELOG.md')],
  [licensePath, path.join(vscodeDir, 'LICENSE')],
  [path.join(rootDir, 'assets', 'icon.png'), path.join(vscodeDir, 'icon.png')],
];

function syncVersion(filePath: string, pattern: RegExp, replacement: string): void {
  const content = fs.readFileSync(filePath, 'utf8');
  if (!pattern.test(content)) {
    throw new Error(`Version field not found in ${filePath}`);
  }
  const updated = content.replace(pattern, replacement);
  if (updated !== content) {
    fs.writeFileSync(filePath, updated);
  }
}

function syncVersions(): void {
  const { version } = project;
  syncVersion(
    path.join(vscodeDir, 'package.json'),
    /"version":\s*"[^"]*"/,
    `"version": "${version}"`,
  );
  syncVersion(
    path.join(zedDir, 'extension.toml'),
    /^version\s*=\s*"[^"]*"/m,
    `version = "${version}"`,
  );
  syncVersion(
    readmePath,
    /alt="Version [^"]*" src="https:\/\/img\.shields\.io\/badge\/version-[^"]*"/,
    `alt="Version ${version}" src="https://img.shields.io/badge/version-${version}-8aa2d3"`,
  );
}

function buildPaletteCss(): void {
  fs.writeFileSync(colorsCssPath, generateColorsCss());
}

function buildVsCodeThemes(): void {
  const manifest = JSON.parse(fs.readFileSync(path.join(vscodeDir, 'package.json'), 'utf8'));
  assert.deepEqual(
    manifest.contributes.themes,
    VSCODE_THEMES.map(({ name, fileName }) => ({
      label: name,
      uiTheme: 'vs',
      path: `./themes/${fileName}`,
    })),
    'Theme entries in vscode/package.json must match VSCODE_THEMES in src/vscode.ts',
  );
  fs.mkdirSync(vscodeThemesDir, { recursive: true });

  for (const spec of VSCODE_THEMES) {
    const theme = createVsCodeTheme(spec);
    const outputPath = path.join(vscodeThemesDir, spec.fileName);
    fs.writeFileSync(outputPath, `${VSCODE_LICENSE_HEADER}\n${JSON.stringify(theme)}`);
  }

  for (const [src, dest] of VSCODE_STATIC_FILES) {
    fs.copyFileSync(src, dest);
  }
}

function buildZedThemes(): void {
  const family = createZedThemeFamily();
  fs.mkdirSync(path.dirname(zedOutputPath), { recursive: true });
  fs.writeFileSync(zedOutputPath, `${JSON.stringify(family, null, 2)}\n`);
  fs.copyFileSync(licensePath, path.join(zedDir, 'LICENSE'));
}

function buildAll(): void {
  syncVersions();
  buildPaletteCss();
  buildVsCodeThemes();
  buildZedThemes();
  console.log('[aofuji] palette, VS Code, and Zed themes built successfully');
}

buildAll();
