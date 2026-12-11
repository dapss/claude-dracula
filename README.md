# Dracula for Claude

A Claude Code mod that applies the [Dracula](https://draculatheme.com) palettes to the Claude desktop and mobile apps: page and card backgrounds, text, accent colors, git badges and code highlighting. Dark mode uses Dracula and light mode uses Alucard, Dracula's light palette. The terminal CLI and editor extensions don't draw themes, and permission prompts keep the app's own look.

## Light and dark

The app picks the palette from its own appearance setting. Set it to **System** to follow your OS: light mode shows Alucard, dark mode shows Dracula. Set it to **Light** or **Dark** to keep one.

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

## Update

```
claude plugin update dracula@claude-dracula
```

Then start a new session.

## Palette

| Role | Dracula (dark) | Alucard (light) |
| --- | --- | --- |
| Background | `#282a36` (page `#21222c`) | `#fffbeb` (page `#f5f0dc`) |
| Foreground | `#f8f8f2` | `#1f1f1f` |
| Muted text | `#a3abd1` | `#6c664b` |
| Accent (purple) | `#bd93f9` | `#644ac9` |
| Danger (red) | `#ff5555` | `#cb3a2a` |
| Success (green) | `#50fa7b` | `#14710a` |
| Warning (orange) | `#ffb86c` | `#a34d14` |
| Pink | `#ff79c6` | `#a3144d` |

Code blocks use the `dracula` highlighting theme in dark mode. Alucard has no named highlighting theme, so light mode keeps the app's own, colored by the Alucard accents.

Colors are from the Dracula theme by Zeno Rocha (MIT). This mod is not affiliated with the Dracula project.

## License

MIT
