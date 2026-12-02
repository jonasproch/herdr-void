# Void

**Tell your agent**

```
Read ~/.config/herdr-app/AGENTS.md, then add this layout: https://github.com/jonasproch/herdr-void/tree/main
Also install its Claude Code theme (claude-code/themes/void.json) and turn it on.
```

[Read the recipe](RECIPE.md)

A black, monochrome "ground station" layout for the [Herdr](https://herdr.dev) app.
A starfield with a wireframe planet shows through every terminal. Each pane
header reads like a channel readout, and a telemetry strip runs along the
bottom. The matching Claude Code theme makes Claude go monochrome too, which
is how the layout is meant to look.

![Void](preview.png)

`ctrl-shift-l` switches back to your previous layout.

## What's inside

| Path | What it is |
|---|---|
| `layouts/void.json` | the layout |
| `mods/hud-pane` | the pane header: `CH-01 ▸ CLAUDE CODE … [ ACTIVE ]` |
| `mods/telemetry` | the bottom strip: agent counts, mission time, UTC clock |
| `mods/void-spaces` | the spaces list with grey avatars |
| `themes/void.json` | the grey color theme |
| `claude-code/themes/void.json` | the matching Claude Code theme |
| `RECIPE.md` | a full brief to rebuild it from scratch |

Built for herdr-app 0.1.18 and tested on macOS only.
