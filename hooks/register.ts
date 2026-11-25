import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Catppuccin: Latte for light mode, Mocha / Macchiato / Frappe for dark mode.
// Pick the dark flavour and the accent colour in the mod's options.

type Flavour = {
  base: string
  mantle: string
  surface0: string
  text: string
  subtext1: string
  subtext0: string
  accents: Record<string, string>
  red: string
  green: string
  yellow: string
  peach: string
}

const LATTE: Flavour = {
  base: '#eff1f5', mantle: '#e6e9ef', surface0: '#ccd0da',
  text: '#4c4f69', subtext1: '#5c5f77', subtext0: '#6c6f85',
  red: '#d20f39', green: '#40a02b', yellow: '#df8e1d', peach: '#fe640b',
  accents: {
    rosewater: '#dc8a78', flamingo: '#dd7878', pink: '#ea76cb', mauve: '#8839ef', red: '#d20f39',
    maroon: '#e64553', peach: '#fe640b', yellow: '#df8e1d', green: '#40a02b', teal: '#179299',
    sky: '#04a5e5', sapphire: '#209fb5', blue: '#1e66f5', lavender: '#7287fd',
  },
}

const DARK: Record<string, Flavour> = {
  mocha: {
    base: '#1e1e2e', mantle: '#181825', surface0: '#313244',
    text: '#cdd6f4', subtext1: '#bac2de', subtext0: '#a6adc8',
    red: '#f38ba8', green: '#a6e3a1', yellow: '#f9e2af', peach: '#fab387',
    accents: {
      rosewater: '#f5e0dc', flamingo: '#f2cdcd', pink: '#f5c2e7', mauve: '#cba6f7', red: '#f38ba8',
      maroon: '#eba0ac', peach: '#fab387', yellow: '#f9e2af', green: '#a6e3a1', teal: '#94e2d5',
      sky: '#89dceb', sapphire: '#74c7ec', blue: '#89b4fa', lavender: '#b4befe',
    },
  },
  macchiato: {
    base: '#24273a', mantle: '#1e2030', surface0: '#363a4f',
    text: '#cad3f5', subtext1: '#b8c0e0', subtext0: '#a5adcb',
    red: '#ed8796', green: '#a6da95', yellow: '#eed49f', peach: '#f5a97f',
    accents: {
      rosewater: '#f4dbd6', flamingo: '#f0c6c6', pink: '#f5bde6', mauve: '#c6a0f6', red: '#ed8796',
      maroon: '#ee99a0', peach: '#f5a97f', yellow: '#eed49f', green: '#a6da95', teal: '#8bd5ca',
      sky: '#91d7e3', sapphire: '#7dc4e4', blue: '#8aadf4', lavender: '#b7bdf8',
    },
  },
  frappe: {
    base: '#303446', mantle: '#292c3c', surface0: '#414559',
    text: '#c6d0f5', subtext1: '#b5bfe2', subtext0: '#a5adce',
    red: '#e78284', green: '#a6d189', yellow: '#e5c890', peach: '#ef9f76',
    accents: {
      rosewater: '#f2d5cf', flamingo: '#eebebe', pink: '#f4b8e4', mauve: '#ca9ee6', red: '#e78284',
      maroon: '#ea999c', peach: '#ef9f76', yellow: '#e5c890', green: '#a6d189', teal: '#81c8be',
      sky: '#99d1db', sapphire: '#85c1dc', blue: '#8caaee', lavender: '#babbf1',
    },
  },
}

// Blend two six-digit hex colours; t = 0 gives a, t = 1 gives b.
const mix = (a: string, b: string, t: number): string => {
  const ch = (hex: string, i: number): number => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16)
  const out = [0, 1, 2].map(i => Math.round(ch(a, i) + (ch(b, i) - ch(a, i)) * t))

  return '#' + out.map(n => n.toString(16).padStart(2, '0')).join('')
}

const pick = (value: unknown, allowed: string[], fallback: string): string =>
  typeof value === 'string' && allowed.includes(value) ? value : fallback

export const register: Register = (on, options) => {
  on('session.start', async ($, e, next) => {
    const dark = DARK[pick(options?.dark, Object.keys(DARK), 'mocha')]!
    const accent = pick(options?.accent, Object.keys(LATTE.accents), 'mauve')

    const { theme, problems } = makeColors({
      label: 'Catppuccin',
      roles: { accent: dark.accents[accent]!, danger: dark.red, success: dark.green, warning: dark.yellow, pro: dark.peach },
      light: {
        roles: {
          accent: LATTE.accents[accent]!, danger: LATTE.red, success: LATTE.green, warning: LATTE.yellow, pro: LATTE.peach,
        },
        gray: {
          anchors: {
            'surface-0': LATTE.mantle,
            'surface-1': LATTE.base,
            'surface-2': mix(LATTE.base, '#ffffff', 0.5),
            'text-primary': LATTE.text,
            'text-secondary': LATTE.subtext1,
            'text-muted': LATTE.subtext0,
          },
        },
      },
      dark: {
        gray: {
          anchors: {
            'surface-0': dark.mantle,
            'surface-1': dark.base,
            'surface-2': mix(dark.base, dark.surface0, 0.5),
            'text-primary': dark.text,
            'text-secondary': dark.subtext1,
            'text-muted': dark.subtext0,
          },
        },
      },
    })

    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const look: ThemeSetArgs = { colors: theme }
    const set = await $.theme.set(look)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
