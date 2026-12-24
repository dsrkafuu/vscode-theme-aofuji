export type AccentVariant = 'aofuji' | 'oranji';

export const PALETTE = {
  brand: {
    aofuji: '#8aa2d3',
    fuji: '#ff9940',
  },
  ink: {
    base: '#3f4551',
    deep: '#2a2e37',
    muted: '#6c7380',
    hint: '#768399',
  },
  surface: {
    shell: '#f3f3f3',
    panel: '#fafafa',
    canvas: '#fffffd',
  },
  syntax: {
    grey: '#8d9297',
    orange: '#f97e25',
    red: '#ee6565',
    green: '#2cb300',
    blue: '#2293e3',
    ao: '#6484c5',
    tag: '#7793cc',
    purple: '#9668c5',
  },
  terminal: {
    blackBright: '#4f5765',
    red: '#ac333b',
    redBright: '#c83a40',
    redDim: '#b1656a',
    green: '#266c1d',
    greenBright: '#2a7f09',
    greenDim: '#54834d',
    yellow: '#875007',
    yellowBright: '#9d6200',
    yellowDim: '#997442',
    blue: '#185f9c',
    blueBright: '#196fb8',
    blueDim: '#577fa3',
    purple: '#79409e',
    purpleBright: '#9055b8',
    purpleDim: '#9474a8',
    cyan: '#106673',
    cyanBright: '#147884',
    cyanDim: '#52848b',
    white: '#565e6a',
    whiteBright: '#656f7f',
    whiteDim: '#737b86',
  },
  git: {
    added: '#417c36',
    modified: '#a2601e',
    deleted: '#bf4c51',
    renamed: '#446fa4',
  },
  transparent: {
    black: '#00000000',
    white: '#ffffff00',
  },
} as const;

export const BRACKET_COLORS = [
  PALETTE.syntax.ao,
  PALETTE.syntax.purple,
  PALETTE.syntax.green,
  PALETTE.syntax.orange,
  PALETTE.syntax.blue,
  PALETTE.syntax.red,
] as const;

export function alpha(hex: string, opacityHex: string): string {
  return `${hex}${opacityHex}`;
}

export interface VariantAccent {
  primary: string;
  secondary: string;
}

export function getVariantAccent(variant: AccentVariant): VariantAccent {
  return variant === 'aofuji'
    ? { primary: PALETTE.brand.aofuji, secondary: PALETTE.brand.fuji }
    : { primary: PALETTE.brand.fuji, secondary: PALETTE.brand.aofuji };
}

export function generateColorsCss(): string {
  const { brand, ink, surface, syntax } = PALETTE;

  return `/* color schemes (generated from src/palette.ts) */

:root {
  --aofuji-0: ${brand.aofuji};
  --aofuji-1: ${alpha(brand.aofuji, 'cc')};
  --aofuji-2: ${alpha(brand.aofuji, '99')};
  --aofuji-3: ${alpha(brand.aofuji, '66')};
  --aofuji-4: ${alpha(brand.aofuji, '33')};

  --fuji-0: ${brand.fuji};
  --fuji-1: ${alpha(brand.fuji, 'cc')};
  --fuji-2: ${alpha(brand.fuji, '99')};
  --fuji-3: ${alpha(brand.fuji, '66')};
  --fuji-4: ${alpha(brand.fuji, '33')};

  --black-0: ${ink.base};
  --black-1: ${alpha(ink.base, 'bf')};
  --black-2: ${alpha(ink.base, '80')};
  --black-3: ${alpha(ink.base, '66')};
  --black-4: ${alpha(ink.base, '4d')};

  --white-0: ${surface.shell};
  --white-1: ${surface.panel};
  --white-2: ${surface.canvas};

  --hl-grey: ${syntax.grey};
  --hl-orange: ${syntax.orange};
  --hl-red: ${syntax.red};
  --hl-green: ${syntax.green};
  --hl-blue: ${syntax.blue};
  --hl-ao: ${syntax.ao};
  --hl-tag: ${syntax.tag};
  --hl-purple: ${syntax.purple};
}
`;
}
