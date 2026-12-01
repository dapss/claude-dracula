# Dracula for Claude

A Claude Code mod that applies the [Dracula](https://draculatheme.com) dark color palette to the Claude desktop and mobile apps: page and card backgrounds, text, accent colors, git badges and code highlighting. It is dark-only, so it shows even while the app is set to light mode. The terminal CLI and editor extensions don't draw themes, and permission prompts keep the app's own look.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install dracula --marketplace dapss/claude-dracula
```

Answer `y` to add the marketplace, then pick a scope (user scope applies it in every session).

From a shell:

```
claude plugin install dracula --marketplace dapss/claude-dracula
```

In the desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `dapss/claude-dracula`, then **Add plugin**.

## Palette

| Role | Hex |
| --- | --- |
| Background | `#282a36` (page `#21222c`) |
| Foreground | `#f8f8f2` |
| Accent (purple) | `#bd93f9` |
| Danger (red) | `#ff5555` |
| Success (green) | `#50fa7b` |
| Warning (orange) | `#ffb86c` |
| Pink | `#ff79c6` |

Colors are from the Dracula theme by Zeno Rocha (MIT). This mod is not affiliated with the Dracula project.

## License

MIT
