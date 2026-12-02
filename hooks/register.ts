import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Dracula palette: bg #282a36, current line #44475a, fg #f8f8f2, comment #6272a4,
// purple #bd93f9, pink #ff79c6, green #50fa7b, orange #ffb86c, red #ff5555.
// Panels and menus use the spec's Background Light / floating-element color #343746.
const { theme, problems } = makeColors({
  label: 'Dracula',
  only: 'dark',
  roles: { accent: '#bd93f9', danger: '#ff5555', success: '#50fa7b', warning: '#ffb86c', pro: '#ff79c6' },
  codeTheme: { dark: 'dracula' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#21222c',
        'surface-1': '#282a36',
        'surface-2': '#343746',
        'surface-3': '#343746',
        'text-primary': '#f8f8f2',
        'text-secondary': '#d6d8e8',
        'text-muted': '#a3abd1',
      },
    },
    git: { added: '#50fa7b', removed: '#ff5555', modified: '#ffb86c', merged: '#bd93f9', closed: '#ff79c6', conflicting: '#ff5555', draft: '#6272a4' },
  },
})

export const PROBLEMS = problems

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    // The theme stands even when no window draws it yet; it shows once one attaches.
    await $.theme.set(LOOK)

    return next(e)
  })
}
