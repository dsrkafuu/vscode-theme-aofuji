import fs from 'node:fs';
import path from 'node:path';

interface ThemeSettings {
  color: string;
  italic: boolean;
}

interface ThemeContribution {
  label: string;
  path: string;
}

interface TokenColor {
  name: string;
  settings: {
    fontStyle?: string;
  };
}

interface SemanticTokenStyle {
  foreground?: string;
  fontStyle?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
}

type SemanticTokenColor = string | SemanticTokenStyle;

interface ThemeSource {
  name: string;
  colors: Record<string, string>;
  semanticTokenColors?: Record<string, SemanticTokenColor>;
  tokenColors: TokenColor[];
}

interface ExtensionManifest {
  contributes: {
    themes: ThemeContribution[];
  };
}

const THEME_SETTINGS: Record<string, ThemeSettings> = {
  Aofuji: { color: '#8aa2d3', italic: true },
  Oranji: { color: '#ff9940', italic: true },
  'Aofuji (No Italic)': { color: '#8aa2d3', italic: false },
  'Oranji (No Italic)': { color: '#ff9940', italic: false },
};

const SEMANTIC_STATUS_PREFIXES = [
  'inputValidation.',
  'activityWarningBadge.',
  'activityErrorBadge.',
];

const manifestPath = path.resolve('package.json');
const themeFolder = path.resolve('themes');
const rawFileName = 'raw-color-theme.json';
const rawPath = path.join(themeFolder, rawFileName);

function isSemanticStatusColor(key: string): boolean {
  return SEMANTIC_STATUS_PREFIXES.some((prefix) => key.startsWith(prefix));
}

function stripItalicFontStyle(fontStyle: string): string | undefined {
  const styles = fontStyle.split(/\s+/).filter((style) => style && style !== 'italic');
  return styles.length > 0 ? styles.join(' ') : undefined;
}

function removeItalic(
  tokenColors: TokenColor[],
  semanticTokenColors?: Record<string, SemanticTokenColor>,
): void {
  for (const tokenColor of tokenColors) {
    const { settings } = tokenColor;
    if (!settings.fontStyle || tokenColor.name.includes('italic')) {
      continue;
    }
    const nextFontStyle = stripItalicFontStyle(settings.fontStyle);
    if (nextFontStyle) {
      settings.fontStyle = nextFontStyle;
    } else {
      delete settings.fontStyle;
    }
  }

  if (!semanticTokenColors) {
    return;
  }

  for (const style of Object.values(semanticTokenColors)) {
    if (typeof style === 'string') {
      continue;
    }
    if (style.italic) {
      delete style.italic;
    }
    if (style.fontStyle) {
      const nextFontStyle = stripItalicFontStyle(style.fontStyle);
      if (nextFontStyle) {
        style.fontStyle = nextFontStyle;
      } else {
        delete style.fontStyle;
      }
    }
  }
}

function generateTheme(outputPath: string, name: string, settings: ThemeSettings): void {
  const rawFile = fs.readFileSync(rawPath, 'utf8');
  const license = rawFile.split('\n', 1)[0];
  const data = Bun.JSON5.parse(rawFile) as ThemeSource;

  data.name = name;

  for (const [key, colorHex] of Object.entries(data.colors)) {
    if (isSemanticStatusColor(key)) {
      continue;
    }
    if (colorHex.startsWith('#8aa2d3')) {
      data.colors[key] = colorHex.replace('#8aa2d3', settings.color);
    } else if (settings.color === '#ff9940' && colorHex.startsWith('#ff9940')) {
      data.colors[key] = colorHex.replace('#ff9940', '#8aa2d3');
    }
  }

  if (!settings.italic) {
    removeItalic(data.tokenColors, data.semanticTokenColors);
  }

  fs.writeFileSync(outputPath, `${license}\n${JSON.stringify(data)}`);
}

function buildThemes(): void {
  if (!fs.existsSync(rawPath)) {
    throw new Error(`Theme source not found: ${rawPath}`);
  }

  const manifest = Bun.JSON5.parse(fs.readFileSync(manifestPath, 'utf8')) as ExtensionManifest;

  for (const theme of manifest.contributes.themes) {
    const settings = THEME_SETTINGS[theme.label];
    if (!settings) {
      throw new Error(`Theme build settings not found for: ${theme.label}`);
    }
    generateTheme(theme.path, theme.label, settings);
  }

  console.log('[aofuji] theme built successfully');
}

function watchThemes(): void {
  let timer: ReturnType<typeof setTimeout> | undefined;

  const scheduleBuild = (): void => {
    if (timer) {
      clearTimeout(timer);
    }
    timer = setTimeout(() => {
      try {
        buildThemes();
      } catch (error) {
        console.error('[aofuji] theme build failed:', error);
      }
    }, 100);
  };

  const watchers = [
    fs.watch(themeFolder, (_event, filename) => {
      if (filename === rawFileName) {
        scheduleBuild();
      }
    }),
    fs.watch(manifestPath, scheduleBuild),
    fs.watch(path.resolve('src'), scheduleBuild),
  ];

  const closeWatchers = (): void => {
    for (const watcher of watchers) {
      watcher.close();
    }
    process.exit(0);
  };

  process.on('SIGINT', closeWatchers);
  process.on('SIGTERM', closeWatchers);
  console.log('[aofuji] watching theme sources...');
}

buildThemes();

if (Bun.argv.includes('--watch')) {
  watchThemes();
}
