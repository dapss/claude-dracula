import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Both halves are given, so the app picks one from its own appearance setting,
// which follows the OS light/dark mode when set to System.
//
// Dracula (dark): bg #282a36, current line #44475a, fg #f8f8f2, comment #6272a4,
// purple #bd93f9, pink #ff79c6, green #50fa7b, orange #ffb86c, red #ff5555.
// Panels and menus use the spec's Background Light / floating-element color #343746.
//
// Alucard (light): bg #fffbeb, fg #1f1f1f, comment #6c664b, selection #cfcfde,
// purple #644ac9, pink #a3144d, green #14710a, orange #a34d14, red #cb3a2a, cyan #036a96.
const { theme, problems } = makeColors({
  label: 'Dracula',
  roles: { accent: '#bd93f9', danger: '#ff5555', success: '#50fa7b', warning: '#ffb86c', pro: '#ff79c6' },
  codeTheme: { dark: 'dracula' },
  light: {
    roles: { accent: '#644ac9', danger: '#cb3a2a', success: '#14710a', warning: '#a34d14', pro: '#a3144d' },
    gray: {
      anchors: {
        'surface-0': '#f5f0dc',
        'surface-1': '#fffbeb',
        'surface-2': '#fffdf5',
        'surface-3': '#fffdf5',
        'text-primary': '#1f1f1f',
        'text-secondary': '#3b3829',
        'text-muted': '#6c664b',
      },
    },
    git: { added: '#14710a', removed: '#cb3a2a', modified: '#a34d14', merged: '#644ac9', closed: '#a3144d', conflicting: '#cb3a2a', draft: '#6c664b' },
  },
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
