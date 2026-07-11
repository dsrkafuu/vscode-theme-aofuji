import fs from 'node:fs';
import path from 'node:path';

import JSON5 from 'json5';

interface ThemeSettings {
  color: string;
  italic: boolean;
}

interface ThemeContribution {
  label: string;
  path: string;
  settings: ThemeSettings;
}

interface TokenColor {
  name: string;
  settings: {
    fontStyle?: string;
  };
}

interface ThemeSource {
  name: string;
  colors: Record<string, string>;
  tokenColors: TokenColor[];
}

interface ExtensionManifest {
  contributes: {
    themes: ThemeContribution[];
  };
}

const manifest = JSON5.parse(
  fs.readFileSync(path.resolve('package.json'), 'utf8'),
) as ExtensionManifest;
const themeFolder = path.resolve('themes');
const rawPath = path.join(themeFolder, 'raw-color-theme.json');

function removeItalic(tokenColors: TokenColor[]): void {
  for (const tokenColor of tokenColors) {
    const { settings } = tokenColor;
    if (settings.fontStyle && !tokenColor.name.includes('italic')) {
      delete settings.fontStyle;
    }
  }
}

function generateTheme(outputPath: string, name: string, settings: ThemeSettings): void {
  const rawFile = fs.readFileSync(rawPath, 'utf8');
  const license = rawFile.split('\n', 1)[0];
  const data = JSON5.parse(rawFile) as ThemeSource;

  data.name = name;

  for (const [key, colorHex] of Object.entries(data.colors)) {
    if (colorHex.startsWith('#8aa2d3')) {
      data.colors[key] = colorHex.replace('#8aa2d3', settings.color);
    }
    if (settings.color === '#ff9940' && colorHex.startsWith('#ff9940')) {
      data.colors[key] = colorHex.replace('#ff9940', '#8aa2d3');
    }
  }

  if (!settings.italic) {
    removeItalic(data.tokenColors);
  }

  fs.writeFileSync(outputPath, `${license}\n${JSON.stringify(data)}`);
}

if (!fs.existsSync(rawPath)) {
  throw new Error(`Theme source not found: ${rawPath}`);
}

for (const theme of manifest.contributes.themes) {
  generateTheme(theme.path, theme.label, theme.settings);
}

console.log('[aofuji] theme built successfully');
