export type VideoCaptionAudioSource = 'tab' | 'system'

export type BrowserCaptionStyleSettings = {
  showSource: boolean
  showTranslation: boolean
  colorScheme: 'dark' | 'light'
  fontFamily: string
  sourceFontSize: number
  translationFontSize: number
  lineHeight: number
  sourceColor: string
  translationColor: string
  backgroundColor: string
  backgroundOpacity: number
  /** Percent of video height between its bottom edge and the caption block, 0..30. */
  bottomOffset: number
}

export const REALTIME_S2S_MODELS = ['qwen3.8-livetranslate-flash-realtime', 'qwen3.5-livetranslate-flash-realtime'] as const

export type UiFont = string

export const TYPOGRAPHY_STYLES = ['h1', 'h2', 'h3', 'h4', 'body', 'small', 'muted', 'code'] as const
export type TypographyStyle = typeof TYPOGRAPHY_STYLES[number]
export type TypographyPreferences = Partial<Record<TypographyStyle, { font?: UiFont; size?: number | null }>>
export const TYPOGRAPHY_SIZE = { min: 10, max: 72 } as const

export const PALETTE_COLORS = ['white', 'blue', 'gray', 'red', 'chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5'] as const
export type PaletteColor = typeof PALETTE_COLORS[number]
export const THEME_SURFACE_COLORS = ['surface', 'ink', 'card'] as const
const DESKTOP_PALETTE_KEYS = [...PALETTE_COLORS, ...THEME_SURFACE_COLORS]
export type PalettePreferences = Partial<Record<typeof DESKTOP_PALETTE_KEYS[number], string | null>>
