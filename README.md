# Void

A black, monochrome "ground station" layout for the [Herdr](https://herdr.dev) app.
A starfield with a wireframe planet shows through every terminal. Each pane
header reads like a channel readout, and a telemetry strip runs along the
bottom.

![Void](preview.png)

## Install

The easiest way is to ask your coding agent, inside Herdr:

> Add the Herdr layout from github.com/jonasproch/herdr-void

To install it by hand:

```sh
git clone https://github.com/jonasproch/herdr-void
cd herdr-void
H=~/.config/herdr-app
cp layouts/void.json layouts/void.svg $H/layouts/
cp themes/void.json $H/themes/
mkdir -p $H/backgrounds && cp backgrounds/void-orbital3.png $H/backgrounds/
cp -R mods/void-spaces mods/hud-pane mods/telemetry $H/mods/
herdr-app do layout.switch --name void
```

`ctrl-shift-l` switches back to your previous layout.

## Recommended: the matching Claude Code theme

Void looks best when Claude Code goes monochrome too:

```sh
mkdir -p ~/.claude/themes && cp claude-code/themes/void.json ~/.claude/themes/
```

Then set `"theme": "custom:void"` in `~/.claude/settings.json`, or pick it
with `/theme`.

Optional: for a grey Claude icon in the agents list, merge the `claude`
entry from `programs.json` into `~/.config/herdr-app/programs.json` and copy
`my-icons/claude-mono.svg` to `~/.config/herdr-app/my-icons/`.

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
