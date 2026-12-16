import { type AccentVariant, BRACKET_COLORS, PALETTE, alpha, getVariantAccent } from './palette.ts';

export const VSCODE_LICENSE_HEADER =
  '/*! vscode-theme-aofuji | Copyright (c) DSRKafuU (https://dsrkafuu.net) | MIT License */';

export interface VsCodeThemeSpec {
  name: string;
  fileName: string;
  accent: AccentVariant;
}

export const VSCODE_THEMES: readonly VsCodeThemeSpec[] = [
  { name: 'Aofuji', fileName: 'aofuji-color-theme.json', accent: 'aofuji' },
  { name: 'Oranji', fileName: 'oranji-color-theme.json', accent: 'oranji' },
];

interface SemanticTokenStyle {
  foreground?: string;
  fontStyle?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
}

type SemanticTokenColor = string | SemanticTokenStyle;

interface TokenColor {
  name: string;
  scope: string[];
  settings: {
    foreground?: string;
    fontStyle?: string;
  };
}

export interface VsCodeThemeDocument {
  $schema: string;
  name: string;
  type: 'light';
  semanticHighlighting: true;
  semanticTokenColors: Record<string, SemanticTokenColor>;
  colors: Record<string, string>;
  tokenColors: TokenColor[];
}

export function createVsCodeTheme(spec: VsCodeThemeSpec): VsCodeThemeDocument {
  const { brand, ink, surface, syntax, transparent } = PALETTE;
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

  const shell = surface.shell;
  const panel = surface.panel;
  const canvas = surface.canvas;
  const clear = transparent.white;

  return {
    $schema: 'vscode://schemas/color-theme',
    name: spec.name,
    type: 'light',
    semanticHighlighting: true,
    semanticTokenColors: {
      /* symbol types */
      namespace: syntax.ao,
      type: syntax.blue,
      class: syntax.blue,
      enum: syntax.blue,
      interface: syntax.blue,
      struct: syntax.blue,
      typeParameter: syntax.purple,

      /* callable symbols */
      function: syntax.green,
      method: syntax.green,
      macro: syntax.green,

      /* values and members */
      'parameter.declaration': syntax.purple,
      enumMember: syntax.purple,
      event: syntax.purple,
      decorator: syntax.ao,
      label: syntax.red,

      /* lexical tokens supplied by language services */
      comment: syntax.grey,
      string: syntax.orange,
      keyword: syntax.red,
      number: syntax.purple,
      regexp: syntax.ao,

      /* standard library symbols */
      'type.defaultLibrary': syntax.blue,
      'class.defaultLibrary': syntax.blue,
      'function.defaultLibrary': syntax.green,
      'variable.readonly.defaultLibrary': syntax.purple,
    },

    colors: {
      /* base */
      focusBorder: alpha(primary, 'cc'),
      foreground: fg,
      disabledForeground: fg50,
      descriptionForeground: fg75,
      errorForeground: syntax.red,
      'icon.foreground': fg75,
      'selection.background': alpha(primary, '33'),

      /* layered surfaces */
      'widget.border': fg14,
      'widget.shadow': clear,
      'surface.background': canvas,
      'surface.border': fg14,
      'surface.foreground': fg,
      'modernUI.shellBackground': shell,
      'modernUI.inactiveShellBackground': shell,
      'modernPanel.border': fg14,
      'modernSash.gripForeground': fg30,

      /* text */
      'textBlockQuote.background': panel,
      'textBlockQuote.border': fg14,
      'textCodeBlock.background': shell,
      'textLink.activeForeground': primary,
      'textLink.foreground': primary,
      'textPreformat.background': shell,
      'textPreformat.foreground': fg75,
      'textSeparator.foreground': fg14,

      /* button */
      'button.background': alpha(primary, 'cc'),
      'button.border': primary,
      'button.foreground': canvas,
      'button.hoverBackground': primary,
      'button.secondaryBackground': shell,
      'button.secondaryBorder': fg14,
      'button.secondaryForeground': fg,
      'button.secondaryHoverBackground': alpha(primary, '33'),

      /* checkbox */
      'checkbox.background': canvas,
      'checkbox.border': fg20,
      'checkbox.foreground': fg75,

      /* dropdown */
      'dropdown.background': canvas,
      'dropdown.border': fg20,
      'dropdown.listBackground': canvas,
      'dropdown.foreground': fg75,

      /* input */
      'input.background': canvas,
      'input.border': fg14,
      'input.foreground': fg75,
      'input.placeholderForeground': fg50,
      'inputOption.activeBackground': alpha(primary, '33'),
      'inputOption.activeBorder': primary,
      'inputOption.activeForeground': fg,
      'inputValidation.infoBackground': alpha(brand.aofuji, '33'),
      'inputValidation.infoBorder': brand.aofuji,
      'inputValidation.infoForeground': fg,
      'inputValidation.warningBackground': alpha(brand.fuji, '33'),
      'inputValidation.warningBorder': brand.fuji,
      'inputValidation.warningForeground': fg,
      'inputValidation.errorBackground': alpha(syntax.red, '33'),
      'inputValidation.errorBorder': syntax.red,
      'inputValidation.errorForeground': fg,

      /* scrollbar */
      'scrollbar.shadow': clear,
      'scrollbarSlider.activeBackground': fg50,
      'scrollbarSlider.hoverBackground': fg40,
      'scrollbarSlider.background': fg30,

      /* badge */
      'badge.background': alpha(primary, 'cc'),
      'badge.foreground': canvas,

      /* progress bar */
      'progressBar.background': alpha(primary, 'cc'),

      /* lists and trees */
      'list.activeSelectionBackground': alpha(primary, '99'),
      'list.activeSelectionForeground': canvas,
      'list.dropBackground': alpha(primary, '99'),
      'list.focusBackground': alpha(primary, '99'),
      'list.focusForeground': fg,
      'list.focusOutline': primary,
      'list.highlightForeground': primary,
      'list.hoverBackground': alpha(primary, '33'),
      'list.hoverForeground': fg,
      'list.inactiveSelectionBackground': alpha(primary, '33'),
      'list.inactiveSelectionForeground': fg,
      'list.deemphasizedForeground': fg75,
      'list.errorForeground': syntax.red,
      'list.warningForeground': syntax.orange,
      'listFilterWidget.outline': alpha(primary, 'cc'),
      'listFilterWidget.noMatchesOutline': alpha(secondary, 'cc'),
      'listFilterWidget.background': canvas,
      'list.filterMatchBackground': alpha(secondary, '66'),

      /* activity bar */
      'activityBar.background': shell,
      'activityBar.foreground': primary,
      'activityBar.inactiveForeground': fg75,
      'activityBar.activeBackground': alpha(primary, '1f'),
      'activityBar.activeBorder': primary,
      'activityBar.activeFocusBorder': primary,
      'activityBar.border': fg14,
      'activityBarBadge.background': primary,
      'activityBarBadge.foreground': canvas,
      'activityWarningBadge.background': brand.fuji,
      'activityWarningBadge.foreground': canvas,
      'activityErrorBadge.background': syntax.red,
      'activityErrorBadge.foreground': canvas,
      'activityBarTop.background': shell,
      'activityBarTop.foreground': primary,
      'activityBarTop.inactiveForeground': fg75,
      'activityBarTop.activeBorder': primary,

      /* side bar */
      'sideBar.background': panel,
      'sideBar.border': fg14,
      'sideBar.foreground': fg,
      'sideBarTitle.foreground': fg,
      'sideBarSectionHeader.foreground': fg75,
      'sideBarSectionHeader.background': shell,
      'sideBarSectionHeader.border': fg14,
      'sideBarStickyScroll.shadow': clear,

      /* editor groups & tabs */
      'editorGroup.border': fg30,
      'editorGroupHeader.noTabsBackground': shell,
      'editorGroupHeader.tabsBackground': shell,
      'editorGroupHeader.connectedTabsBackground': shell,
      'editorGroupHeader.tabsBorder': fg14,
      'tab.border': shell,
      'tab.divider': fg14,
      'tab.activeBackground': canvas,
      'tab.activeBorder': canvas,
      'tab.activeBorderTop': primary,
      'tab.activeForeground': fg,
      'tab.inactiveBackground': shell,
      'tab.inactiveForeground': fg75,
      'tab.unfocusedActiveForeground': fg75,
      'tab.unfocusedInactiveForeground': fg50,
      'tab.unfocusedActiveBackground': panel,
      'tab.unfocusedInactiveBackground': shell,
      'tab.hoverBackground': canvas,
      'tab.hoverForeground': fg,
      'tab.hoverBorder': primary,
      'tab.lastPinnedBorder': fg20,
      'modernTab.activeBackground': canvas,
      'modernTab.activeForeground': fg,
      'modernTab.hoverBackground': alpha(primary, '1f'),
      'modernTab.hoverForeground': fg,
      'modernEditorTab.activeBackground': canvas,
      'modernEditorTab.activeForeground': fg,
      'modernEditorTab.activeActionBackground': canvas,
      'modernEditorTab.activeHoverBackground': canvas,
      'modernEditorTab.activeHoverActionBackground': canvas,
      'modernEditorTab.inactiveBackground': shell,
      'modernEditorTab.hoverBackground': panel,
      'modernEditorTab.hoverForeground': fg,
      'modernEditorTab.hoverActionBackground': panel,
      'modernEditorTab.selectedActionBackground': canvas,

      /* editor */
      'editor.background': canvas,
      'editor.border': fg14,
      'editor.foreground': fg85,
      'editor.placeholder.foreground': fg50,
      'editorGhostText.foreground': fg40,
      'editorInlayHint.background': shell,
      'editorInlayHint.foreground': fg75,
      'editorStickyScroll.background': canvas,
      'editorStickyScroll.border': fg14,
      'editorStickyScroll.shadow': clear,
      'editorStickyScrollHover.background': shell,
      'editorLineNumber.foreground': fg40,
      'editorLineNumber.activeForeground': primary,
      'editorCursor.foreground': fg,
      'editor.selectionBackground': alpha(primary, '33'),
      'editor.inactiveSelectionBackground': alpha(shell, 'aa'),
      'editor.selectionHighlightBackground': alpha(primary, '1f'),
      'editor.wordHighlightBackground': alpha(primary, '2b'),
      'editor.wordHighlightStrongBackground': alpha(primary, '3d'),
      'editor.findMatchBackground': alpha(secondary, '99'),
      'editor.findMatchHighlightBackground': alpha(secondary, '66'),
      'editor.findRangeHighlightBackground': alpha(shell, 'aa'),
      'editor.hoverHighlightBackground': alpha(primary, '66'),
      'editor.lineHighlightBackground': shell,
      'editor.rangeHighlightBackground': alpha(primary, '1f'),
      'editorLink.activeForeground': primary,
      'editorWhitespace.foreground': fg20,
      'editorCodeLens.foreground': fg75,
      'editorRuler.foreground': fg14,
      'editorBracketMatch.background': alpha(secondary, '66'),
      'editorBracketMatch.border': clear,
      'editorBracketMatch.foreground': fg,
      'editorBracketHighlight.foreground1': alpha(BRACKET_COLORS[0], 'e6'),
      'editorBracketHighlight.foreground2': alpha(BRACKET_COLORS[1], 'e6'),
      'editorBracketHighlight.foreground3': alpha(BRACKET_COLORS[2], 'd9'),
      'editorBracketHighlight.foreground4': alpha(BRACKET_COLORS[3], 'd9'),
      'editorBracketHighlight.foreground5': alpha(BRACKET_COLORS[4], 'd9'),
      'editorBracketHighlight.foreground6': alpha(BRACKET_COLORS[5], 'd9'),
      'editorBracketHighlight.unexpectedBracket.foreground': syntax.red,
      'editorBracketPairGuide.background1': alpha(BRACKET_COLORS[0], '40'),
      'editorBracketPairGuide.background2': alpha(BRACKET_COLORS[1], '40'),
      'editorBracketPairGuide.background3': alpha(BRACKET_COLORS[2], '40'),
      'editorBracketPairGuide.background4': alpha(BRACKET_COLORS[3], '40'),
      'editorBracketPairGuide.background5': alpha(BRACKET_COLORS[4], '40'),
      'editorBracketPairGuide.background6': alpha(BRACKET_COLORS[5], '40'),
      'editorBracketPairGuide.activeBackground1': alpha(BRACKET_COLORS[0], '99'),
      'editorBracketPairGuide.activeBackground2': alpha(BRACKET_COLORS[1], '99'),
      'editorBracketPairGuide.activeBackground3': alpha(BRACKET_COLORS[2], '99'),
      'editorBracketPairGuide.activeBackground4': alpha(BRACKET_COLORS[3], '99'),
      'editorBracketPairGuide.activeBackground5': alpha(BRACKET_COLORS[4], '99'),
      'editorBracketPairGuide.activeBackground6': alpha(BRACKET_COLORS[5], '99'),
      'editorUnnecessaryCode.opacity': '#ffffff99',
      'diffEditor.insertedLineBackground': alpha(syntax.green, '24'),
      'diffEditor.removedLineBackground': alpha(syntax.red, '24'),
      'diffEditor.insertedTextBackground': alpha(syntax.green, '24'),
      'diffEditor.removedTextBackground': alpha(syntax.red, '24'),
      'multiDiffEditor.headerBackground': shell,

      /* editor widget */
      'editorWidget.background': panel,
      'editorWidget.border': fg14,
      'editorWidget.foreground': fg,
      'editorHoverWidget.background': panel,
      'editorHoverWidget.border': fg14,
      'editorHoverWidget.foreground': fg,
      'editorSuggestWidget.background': panel,
      'editorSuggestWidget.border': fg14,
      'editorSuggestWidget.foreground': fg85,
      'editorSuggestWidget.selectedBackground': alpha(primary, '66'),
      'editorSuggestWidget.selectedForeground': fg85,
      'editorSuggestWidget.selectedIconForeground': fg85,
      'editorSuggestWidget.highlightForeground': fg85,
      'editorSuggestWidget.focusHighlightForeground': fg85,
      'editorSuggestWidget.focusOutline': primary,

      /* title bar */
      'titleBar.activeBackground': shell,
      'titleBar.activeForeground': fg,
      'titleBar.inactiveBackground': shell,
      'titleBar.inactiveForeground': fg75,
      'titleBar.border': fg14,

      /* menus and command center */
      'menubar.selectionForeground': fg,
      'menubar.selectionBackground': alpha(primary, '33'),
      'menu.background': canvas,
      'menu.border': fg14,
      'menu.foreground': fg,
      'menu.selectionBackground': alpha(primary, '33'),
      'menu.selectionBorder': primary,
      'menu.selectionForeground': fg,
      'menu.separatorBackground': fg14,
      'commandCenter.background': canvas,
      'commandCenter.border': fg20,
      'commandCenter.foreground': fg,
      'commandCenter.activeBackground': alpha(primary, '33'),
      'commandCenter.activeBorder': primary,
      'commandCenter.activeForeground': fg,
      'commandCenter.inactiveForeground': fg75,

      /* status bar */
      'statusBar.background': shell,
      'statusBar.border': fg14,
      'statusBar.foreground': fg,
      'statusBar.focusBorder': primary,
      'statusBar.debuggingBackground': primary,
      'statusBar.debuggingForeground': canvas,
      'statusBar.noFolderBackground': shell,
      'statusBar.noFolderForeground': fg,
      'statusBarItem.activeBackground': alpha(primary, '33'),
      'statusBarItem.focusBorder': primary,
      'statusBarItem.hoverBackground': alpha(primary, '33'),
      'statusBarItem.prominentBackground': alpha(primary, 'cc'),
      'statusBarItem.prominentForeground': canvas,
      'statusBarItem.prominentHoverBackground': primary,
      'statusBarItem.prominentHoverForeground': canvas,
      'toolbar.activeBackground': alpha(primary, '4d'),
      'toolbar.hoverBackground': alpha(primary, '33'),

      /* terminal */
      'panel.background': shell,
      'panel.border': clear,
      'panelTitle.activeForeground': fg,
      'panelTitle.inactiveForeground': fg75,
      'panelTitle.activeBorder': primary,
      'panelSection.border': fg14,
      'panelSectionHeader.border': fg14,
      'panelSectionHeader.foreground': fg,
      'panelStickyScroll.shadow': clear,
      'terminal.background': shell,
      'terminal.selectionBackground': alpha(primary, '33'),
      'terminalStickyScroll.background': shell,
      'terminalCursor.background': canvas,
      'terminalCursor.foreground': fg,

      /* notifications and quick input */
      'notificationCenterHeader.background': shell,
      'notificationCenter.border': fg14,
      'notificationCenterHeader.foreground': fg,
      'notifications.background': panel,
      'notifications.border': fg14,
      'notifications.foreground': fg,
      'notificationLink.foreground': primary,
      'notificationToast.border': fg14,
      'quickInput.background': panel,
      'quickInput.foreground': fg,
      'quickInputTitle.background': shell,
      'quickInputList.focusBackground': alpha(primary, '33'),
      'quickInputList.focusForeground': fg,
      'quickInputList.focusIconForeground': fg,
      'quickInputList.focusHighlightForeground': primary,

      /* chat and agents */
      'chat.requestBackground': panel,
      'chat.requestBorder': fg14,
      'chat.requestBubbleBackground': alpha(primary, '1f'),
      'chat.requestBubbleHoverBackground': alpha(primary, '33'),
      'chat.requestCodeBorder': fg14,
      'chat.slashCommandBackground': alpha(primary, '1f'),
      'chat.slashCommandForeground': primary,
      'chat.avatarBackground': alpha(primary, '1f'),
      'chat.avatarForeground': primary,
      'chat.checkpointSeparator': fg14,
      'chat.editedFileForeground': primary,
      'chat.linesAddedForeground': alpha(syntax.green, 'd9'),
      'chat.linesRemovedForeground': alpha(syntax.red, 'd9'),
      'chat.thinkingShimmer': fg50,
      'chat.inputWorkingBorderColor1': alpha(primary, 'cc'),
      'inlineChat.background': panel,
      'inlineChat.foreground': fg,
      'inlineChat.border': fg14,
      'agents.background': shell,
      'agentsPanel.background': canvas,
      'agentsPanel.border': fg14,
      'agentsPanel.foreground': fg,
      'agentsCard.border': fg14,
      'agentsBottomPanel.border': fg14,
      'agentsGradient.tintColor': primary,
      'agentsChatInput.background': panel,
      'agentsChatInput.border': fg20,
      'agentsChatInput.focusBorder': primary,
      'agentsChatInput.foreground': fg,
      'agentsChatInput.placeholderForeground': fg50,
      'agentsNewSessionButton.background': clear,
      'agentsNewSessionButton.border': fg20,
      'agentsNewSessionButton.foreground': fg,
      'agentsNewSessionButton.hoverBackground': alpha(primary, '33'),
      'agentsUpdateButton.downloadingBackground': alpha(primary, '33'),
      'agentsUpdateButton.downloadedBackground': alpha(syntax.green, '33'),
      'agentsBadge.background': primary,
      'agentsBadge.foreground': canvas,
      'agentsUnreadBadge.background': primary,
      'agentsUnreadBadge.foreground': canvas,
      'agentStatusIndicator.background': canvas,
      'agentFeedbackEditorWidget.background': panel,
      'agentFeedbackEditorWidget.border': fg14,
      'agentFeedbackInputWidget.border': fg20,

      /* breadcrumbs */
      'breadcrumb.background': canvas,
      'breadcrumb.foreground': fg75,
      'breadcrumb.focusForeground': fg,
      'breadcrumb.activeSelectionForeground': fg,
      'breadcrumbPicker.background': panel,
    },

    tokenColors: [
      /* common syntax */
      {
        name: 'comment',
        scope: ['comment'],
        settings: { foreground: syntax.grey },
      },
      {
        name: 'string',
        scope: ['string'],
        settings: { foreground: syntax.orange },
      },
      {
        name: 'template string reset',
        scope: ['meta.template.expression'],
        settings: { foreground: fg85 },
      },
      {
        name: 'keyword',
        scope: ['keyword'],
        settings: { foreground: syntax.red },
      },
      {
        name: 'variable language',
        scope: ['variable.language'],
        settings: { foreground: syntax.red },
      },
      {
        name: 'storage type',
        scope: ['storage.type'],
        settings: { foreground: syntax.ao },
      },
      {
        name: 'storage modifier',
        scope: ['storage.modifier'],
        settings: { foreground: syntax.red },
      },
      {
        name: 'regexp',
        scope: ['string.regexp'],
        settings: { foreground: syntax.ao },
      },
      {
        name: 'numbers and escape characters',
        scope: ['constant.numeric', 'constant.character', 'constant.other'],
        settings: { foreground: syntax.purple },
      },
      {
        name: 'functions',
        scope: ['entity.name.function', 'support.function'],
        settings: { foreground: syntax.green },
      },
      {
        name: 'types',
        scope: ['entity.name.type', 'support.type.primitive', 'support.class'],
        settings: { foreground: syntax.blue },
      },
      {
        name: 'template string',
        scope: ['punctuation.definition.template-expression'],
        settings: { foreground: syntax.purple },
      },
      {
        name: 'language constant',
        scope: ['constant.language'],
        settings: { foreground: syntax.purple },
      },

      /* s?(c|a)ss less stylus */
      {
        name: 'css tag name',
        scope: [
          'source.css entity.name.tag',
          'source.sass entity.name.tag',
          'source.scss entity.name.tag',
          'source.less entity.name.tag',
          'source.stylus entity.name.tag',
        ],
        settings: { foreground: syntax.red },
      },
      {
        name: 'css constant',
        scope: [
          'source.css support.constant',
          'source.sass support.constant',
          'source.scss support.constant',
          'source.less support.constant',
          'source.stylus support.constant',
        ],
        settings: { foreground: syntax.blue },
      },
      {
        name: 'css function',
        scope: [
          'source.css support.function',
          'source.sass support.function',
          'source.scss support.function',
          'source.less support.function',
          'source.stylus support.function',
        ],
        settings: { foreground: syntax.green },
      },
      {
        name: 'css variable',
        scope: [
          'source.css variable',
          'source.sass variable',
          'source.scss variable',
          'source.less variable',
          'source.stylus variable',
        ],
        settings: { foreground: syntax.tag },
      },
      {
        name: 'css property',
        scope: [
          'source.css entity.other.attribute-name',
          'source.sass entity.other.attribute-name',
          'source.scss entity.other.attribute-name',
          'source.less entity.other.attribute-name',
          'source.stylus entity.other.attribute-name',
        ],
        settings: { foreground: syntax.ao },
      },

      /* x?(ht|x)ml */
      {
        name: 'tag',
        scope: ['entity.name.tag'],
        settings: { foreground: syntax.tag },
      },
      {
        name: 'attr',
        scope: ['entity.other.attribute-name'],
        settings: { foreground: syntax.green },
      },
      {
        name: 'component',
        scope: ['support.class.component'],
        settings: { foreground: syntax.blue },
      },

      /* (json|yaml|toml) */
      {
        name: 'json propname',
        scope: ['source.json support.type.property-name'],
        settings: { foreground: syntax.ao },
      },
      {
        name: 'yaml propname',
        scope: ['source.yaml entity.name.tag'],
        settings: { foreground: syntax.ao },
      },

      /* markdown */
      {
        name: 'markup heading',
        scope: ['markup.heading', 'markup.heading entity.name'],
        settings: { fontStyle: 'bold', foreground: syntax.tag },
      },
      {
        name: 'markup links',
        scope: ['markup.underline.link', 'string.other.link'],
        settings: { foreground: syntax.blue },
      },
      {
        name: 'markup italic',
        scope: ['markup.italic'],
        settings: { fontStyle: 'italic', foreground: syntax.ao },
      },
      {
        name: 'markup bold',
        scope: ['markup.bold'],
        settings: { fontStyle: 'bold', foreground: syntax.ao },
      },
      {
        name: 'markup bold and italic',
        scope: ['markup.italic markup.bold', 'markup.bold markup.italic'],
        settings: { fontStyle: 'bold italic' },
      },
      {
        name: 'markup code',
        scope: ['markup.raw', 'markup.inline.raw'],
        settings: { foreground: syntax.purple },
      },
    ],
  };
}
