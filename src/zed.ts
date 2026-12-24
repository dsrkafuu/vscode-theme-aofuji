import { type AccentVariant, BRACKET_COLORS, PALETTE, alpha, getVariantAccent } from './palette.ts';

export interface ZedThemeSpec {
  name: string;
  accent: AccentVariant;
}

export const ZED_THEMES: readonly ZedThemeSpec[] = [
  { name: 'Aofuji', accent: 'aofuji' },
  { name: 'Oranji', accent: 'oranji' },
];

interface ZedHighlightStyle {
  color: string | null;
  font_style: 'italic' | 'normal' | 'oblique' | null;
  font_weight: number | null;
}

interface ZedPlayerColor {
  cursor: string;
  background: string;
  selection: string;
}

export interface ZedThemeVariant {
  name: string;
  appearance: 'light';
  style: Record<string, unknown>;
}

export interface ZedThemeFamily {
  $schema: string;
  name: string;
  author: string;
  themes: ZedThemeVariant[];
}

function syntaxToken(
  color: string,
  options?: { font_style?: 'italic' | 'normal' | 'oblique' | null; font_weight?: number | null },
): ZedHighlightStyle {
  return {
    color,
    font_style: options?.font_style ?? null,
    font_weight: options?.font_weight ?? null,
  };
}

function createPlayer(color: string, cursor = color): ZedPlayerColor {
  return {
    cursor,
    background: color,
    selection: alpha(color, '33'),
  };
}

function createZedVariant(spec: ZedThemeSpec): ZedThemeVariant {
  const { brand, git, ink, surface, syntax, terminal, transparent } = PALETTE;
  const accent = getVariantAccent(spec.accent);

  const primary = accent.primary;
  const secondary = accent.secondary;
  const fg = ink.base;
  const fg85 = alpha(fg, 'd8');
  const fg75 = alpha(fg, 'bf');
  const fg50 = alpha(fg, '80');
  const fg40 = alpha(fg, '66');
  const fg30 = alpha(fg, '4d');
  const fg20 = alpha(fg, '33');
  const fg14 = alpha(fg, '24');
  const fg12 = alpha(fg, '1f');
  const fg08 = alpha(fg, '14');

  const shell = surface.shell;
  const panel = surface.panel;
  const canvas = surface.canvas;
  const clear = transparent.black;

  return {
    name: spec.name,
    appearance: 'light',
    style: {
      /* surfaces */
      background: shell,
      'surface.background': panel,
      'elevated_surface.background': panel,

      /* borders */
      border: fg14,
      'border.variant': fg14,
      'border.focused': alpha(primary, 'cc'),
      'border.selected': primary,
      'border.transparent': clear,
      'border.disabled': fg12,

      /* interactive elements */
      'element.background': shell,
      'element.hover': alpha(primary, '33'),
      'element.active': alpha(primary, '4d'),
      'element.selected': alpha(primary, '33'),
      'element.disabled': alpha(shell, '80'),
      'drop_target.background': alpha(primary, '66'),

      'ghost_element.background': clear,
      'ghost_element.hover': alpha(primary, '33'),
      'ghost_element.active': alpha(primary, '4d'),
      'ghost_element.selected': alpha(primary, '33'),
      'ghost_element.disabled': alpha(shell, '80'),

      /* text & icons */
      text: fg,
      'text.muted': fg75,
      'text.placeholder': fg50,
      'text.disabled': fg50,
      'text.accent': primary,

      icon: fg75,
      'icon.muted': fg50,
      'icon.disabled': fg40,
      'icon.placeholder': fg50,
      'icon.accent': primary,

      /* chrome, tabs & panels */
      'status_bar.background': shell,
      'title_bar.background': shell,
      'title_bar.inactive_background': shell,
      'toolbar.background': canvas,
      'tab_bar.background': shell,
      'tab.inactive_background': shell,
      'tab.active_background': canvas,
      'search.match_background': alpha(secondary, '66'),

      'panel.background': panel,
      'panel.focused_border': alpha(primary, 'cc'),
      'panel.indent_guide': fg14,
      'panel.indent_guide_hover': fg30,
      'panel.indent_guide_active': fg40,
      'pane.focused_border': alpha(primary, 'cc'),
      'pane_group.border': fg30,

      /* scrollbars */
      'scrollbar.thumb.background': fg30,
      'scrollbar.thumb.hover_background': fg40,
      'scrollbar.thumb.border': clear,
      'scrollbar.track.background': clear,
      'scrollbar.track.border': fg08,

      /* editor */
      'editor.foreground': fg85,
      'editor.background': canvas,
      'editor.gutter.background': canvas,
      'editor.subheader.background': shell,
      'editor.active_line.background': shell,
      'editor.highlighted_line.background': shell,
      'editor.line_number': fg40,
      'editor.active_line_number': primary,
      'editor.hover_line_number': fg75,
      'editor.invisible': fg20,
      'editor.wrap_guide': fg14,
      'editor.active_wrap_guide': fg30,
      'editor.indent_guide': fg14,
      'editor.indent_guide_active': fg30,
      'editor.document_highlight.read_background': alpha(primary, '2b'),
      'editor.document_highlight.write_background': alpha(primary, '3d'),
      'editor.document_highlight.bracket_background': alpha(secondary, '66'),

      /* diff hunks */
      'editor.diff_hunk.added.background': alpha(syntax.green, '24'),
      'editor.diff_hunk.added.hollow_background': alpha(syntax.green, '14'),
      'editor.diff_hunk.added.hollow_border': alpha(syntax.green, '66'),
      'editor.diff_hunk.deleted.background': alpha(syntax.red, '24'),
      'editor.diff_hunk.deleted.hollow_background': alpha(syntax.red, '14'),
      'editor.diff_hunk.deleted.hollow_border': alpha(syntax.red, '66'),

      'link_text.hover': primary,

      /* terminal */
      'terminal.background': shell,
      'terminal.foreground': fg,
      'terminal.bright_foreground': ink.deep,
      'terminal.dim_foreground': ink.muted,
      'terminal.ansi.background': shell,
      'terminal.ansi.black': fg,
      'terminal.ansi.bright_black': terminal.blackBright,
      'terminal.ansi.dim_black': ink.muted,
      'terminal.ansi.red': terminal.red,
      'terminal.ansi.bright_red': terminal.redBright,
      'terminal.ansi.dim_red': terminal.redDim,
      'terminal.ansi.green': terminal.green,
      'terminal.ansi.bright_green': terminal.greenBright,
      'terminal.ansi.dim_green': terminal.greenDim,
      'terminal.ansi.yellow': terminal.yellow,
      'terminal.ansi.bright_yellow': terminal.yellowBright,
      'terminal.ansi.dim_yellow': terminal.yellowDim,
      'terminal.ansi.blue': terminal.blue,
      'terminal.ansi.bright_blue': terminal.blueBright,
      'terminal.ansi.dim_blue': terminal.blueDim,
      'terminal.ansi.magenta': terminal.purple,
      'terminal.ansi.bright_magenta': terminal.purpleBright,
      'terminal.ansi.dim_magenta': terminal.purpleDim,
      'terminal.ansi.cyan': terminal.cyan,
      'terminal.ansi.bright_cyan': terminal.cyanBright,
      'terminal.ansi.dim_cyan': terminal.cyanDim,
      'terminal.ansi.white': terminal.white,
      'terminal.ansi.bright_white': terminal.whiteBright,
      'terminal.ansi.dim_white': terminal.whiteDim,

      /* semantic statuses & version control */
      conflict: git.deleted,
      'conflict.background': alpha(syntax.red, '24'),
      'conflict.border': alpha(syntax.red, '80'),
      created: git.added,
      'created.background': alpha(syntax.green, '24'),
      'created.border': alpha(syntax.green, '66'),
      deleted: git.deleted,
      'deleted.background': alpha(syntax.red, '24'),
      'deleted.border': alpha(syntax.red, '66'),
      error: syntax.red,
      'error.background': alpha(syntax.red, '1f'),
      'error.border': alpha(syntax.red, '66'),
      hidden: fg50,
      'hidden.background': shell,
      'hidden.border': fg14,
      // Zed also uses the hint foreground for inline Git blame.
      hint: ink.hint,
      'hint.background': alpha(syntax.ao, '1f'),
      'hint.border': alpha(syntax.ao, '66'),
      ignored: fg50,
      'ignored.background': shell,
      'ignored.border': fg14,
      info: syntax.blue,
      'info.background': alpha(syntax.blue, '1f'),
      'info.border': alpha(syntax.blue, '66'),
      modified: git.modified,
      'modified.background': alpha(brand.fuji, '24'),
      'modified.border': alpha(brand.fuji, '66'),
      predictive: fg40,
      'predictive.background': shell,
      'predictive.border': fg14,
      renamed: git.renamed,
      'renamed.background': alpha(syntax.blue, '24'),
      'renamed.border': alpha(syntax.blue, '66'),
      success: syntax.green,
      'success.background': alpha(syntax.green, '1f'),
      'success.border': alpha(syntax.green, '66'),
      unreachable: fg50,
      'unreachable.background': shell,
      'unreachable.border': fg14,
      warning: syntax.orange,
      'warning.background': alpha(brand.fuji, '24'),
      'warning.border': alpha(brand.fuji, '80'),

      'version_control.added': git.added,
      'version_control.modified': git.modified,
      'version_control.deleted': git.deleted,
      'version_control.renamed': git.renamed,
      'version_control.conflict': git.deleted,
      'version_control.ignored': fg50,
      'version_control.word_added': alpha(syntax.green, '24'),
      'version_control.word_deleted': alpha(syntax.red, '24'),
      'version_control.conflict_marker.ours': alpha(syntax.green, '24'),
      'version_control.conflict_marker.theirs': alpha(syntax.blue, '24'),

      /* rainbow brackets & collaborator cursors */
      accents: [...BRACKET_COLORS],

      players: [
        createPlayer(primary, fg),
        createPlayer(secondary),
        createPlayer(syntax.green),
        createPlayer(syntax.blue),
        createPlayer(syntax.purple),
        createPlayer(syntax.red),
        createPlayer(syntax.ao),
      ],

      /* tree-sitter syntax highlighting */
      syntax: {
        attribute: syntaxToken(syntax.green),
        boolean: syntaxToken(syntax.purple),
        comment: syntaxToken(syntax.grey),
        'comment.doc': syntaxToken(syntax.grey),
        constant: syntaxToken(syntax.purple),
        constructor: syntaxToken(syntax.blue),
        'diff.minus': syntaxToken(syntax.red),
        'diff.plus': syntaxToken(syntax.green),
        embedded: syntaxToken(fg85),
        emphasis: syntaxToken(syntax.ao, { font_style: 'italic' }),
        'emphasis.strong': syntaxToken(syntax.ao, { font_weight: 700 }),
        enum: syntaxToken(syntax.blue),
        function: syntaxToken(syntax.green),
        hint: syntaxToken(fg75),
        keyword: syntaxToken(syntax.red),
        'keyword.declaration': syntaxToken(syntax.ao),
        label: syntaxToken(syntax.red),
        link_text: syntaxToken(syntax.blue),
        link_uri: syntaxToken(syntax.blue),
        namespace: syntaxToken(syntax.ao),
        number: syntaxToken(syntax.purple),
        operator: syntaxToken(syntax.red),
        predictive: syntaxToken(fg40),
        preproc: syntaxToken(syntax.red),
        primary: syntaxToken(fg85),
        property: syntaxToken(fg85),
        'property.json_key': syntaxToken(syntax.ao),
        punctuation: syntaxToken(fg85),
        'punctuation.bracket': syntaxToken(fg75),
        'punctuation.delimiter': syntaxToken(fg75),
        'punctuation.list_marker': syntaxToken(fg75),
        'punctuation.markup': syntaxToken(syntax.tag),
        'punctuation.special': syntaxToken(syntax.purple),
        selector: syntaxToken(syntax.tag),
        'selector.class': syntaxToken(syntax.ao),
        'selector.id': syntaxToken(syntax.ao),
        'selector.pseudo': syntaxToken(syntax.ao),
        string: syntaxToken(syntax.orange),
        'string.escape': syntaxToken(syntax.purple),
        'string.regex': syntaxToken(syntax.ao),
        'string.special': syntaxToken(syntax.orange),
        'string.special.symbol': syntaxToken(syntax.purple),
        tag: syntaxToken(syntax.tag),
        'tag.component.jsx': syntaxToken(syntax.blue),
        'text.literal': syntaxToken(syntax.purple),
        title: syntaxToken(syntax.tag, { font_weight: 700 }),
        type: syntaxToken(syntax.blue),
        variable: syntaxToken(fg85),
        'variable.parameter': syntaxToken(syntax.purple),
        'variable.special': syntaxToken(syntax.red),
        variant: syntaxToken(syntax.blue),
      },
    },
  };
}

export function createZedThemeFamily(): ZedThemeFamily {
  return {
    $schema: 'https://zed.dev/schema/themes/v0.2.0.json',
    name: 'Aofuji',
    author: 'DSRKafuU',
    themes: ZED_THEMES.map(createZedVariant),
  };
}
