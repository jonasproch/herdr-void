# Void

A black, monochrome "ground station" Herdr window. A starfield with a
wireframe planet and orbit lines fills the whole window and shows through
every terminal. The sidebar and bars are transparent, and each pane is a
thin-outlined, smoked-glass card. Its header reads like a channel readout:
`CH-01 ▸ CLAUDE CODE  ~/path ⎇ branch  [ ACTIVE ]`. A telemetry strip runs
along the bottom: `UPLINK NOMINAL`, agent counts, mission elapsed time and
a UTC clock. It has no hue at all: everything is black, white and greys.
Paired with the included Claude Code theme, Claude's own UI goes
monochrome too.

![Void](preview.png)

## What you see

Left to right, top to bottom (sizes in px at zoom 1):

- **Whole window:** `backgrounds/void-orbital3.png` (2560×1440, `cover`):
  black sky, faint `+` grid marks, scattered stars, thin grey orbit arcs,
  a wireframe globe in the lower right, and small bracketed target marks.
  The system title bar is hidden and the macOS traffic lights sit at
  `[12, 16]`. Dividers are 1px `#ffffff0d`.
- **Sidebar, 232 wide**, transparent (the art shows through):
  - **Brand bar, 46 tall**: the shipped Herdr bar (logo "Herdr", search,
    sidebar toggle). Dragging it moves the window.
  - **Spaces**, taking half of what's left (min 90): a "Spaces" header with
    `+`. Rows are 30 tall (28 for worktrees) with an 18px rounded-5 avatar
    in **grey** (`#e6e6e6`, `#bdbdbd`, `#9a9a9a`, `#d4d4d4`, `#a8a8a8`,
    `#c8c8c8`) showing the first letter or emoji in **black** bold 10.5px.
    After the name come the repo and branch when unusual, plus ↑ahead and
    ↓behind. Worktrees nest under their repo with a branch icon. There is
    one group per machine ("This computer", then remote machines).
  - **Agents**, the other half (min 90): the shipped agents list, grouped
    Working / Idle, with program icons.
  - **Footer, 69 tall**: the shipped Settings and Add machine links.
- **Work column:**
  - **Tab bar, 42 tall**: the shipped tab pills, a `+` menu and Files /
    Changes toggles on the right. Dragging it moves the window.
  - **Body**: padding 10, gap 10. The active tab's panes are cards: radius
    2, background `#0000007a` (the art shows through, dimmed), 1px border
    `#ffffff1a`, 1px `#ffffff59` on the focused pane, 10 between panes.
    A lone pane is framed too. Unfocused panes in a split are veiled at
    0.45. Terminals use JetBrains Mono 14 at weight 400 with 14px padding
    and `terminal_opacity: 0`, so the stars sit behind the text.
  - **Pane header, 28 tall, always shown** (`hud-pane`): transparent with a
    1px `#ffffff12` bottom rule, 10.5px Geist Mono. From left: a 5px square
    (white when focused, `#ffffff30` otherwise), `CH-NN` (the pane's place
    in its tab, two digits), `▸`, then the program or pane name in UPPERCASE
    semibold (foreground when focused, muted otherwise, max 260 wide). Then,
    dim, the folder with `~` for home and `  ⎇ branch` when in git. At the
    far right are the status dot and tag (see below).
  - **Right panel, 368 wide (280–900), hidden at first**: the shipped Files
    and Changes panels in a stack, opened from the tab bar.
  - **Telemetry strip, 28 tall** (`telemetry`): transparent, 1px
    `#ffffff12` top rule, 10.5px, padding 14, gap 14. From left: a pulsing
    6px white dot and **`UPLINK NOMINAL`** in white semibold, `|`,
    `STN LOCAL` (the active space's machine, uppercased), `BR <BRANCH>` when
    the space has one, `|`, `AGT 03 ACT 01 DONE 00 ATTN 00` (all agents,
    working, done, blocked), `|`, `CH 05` (all panes). Then a spacer,
    `CMD ⌁ CTRL+SHIFT+P`, `|`, `MET T+hh:mm:ss` and `yyyy.mm.dd
    hh:mm:ss UTC` with the time in white. Labels are `dim`, values `muted`,
    and separators are 1×10 `#ffffff1f` bars.
- **Look:** theme `themes/void.json` (terminal background `#0a0a0a`,
  foreground `#d4d4d4`, all 16 ANSI colors greys from `#1c1c1c` to
  `#ffffff`, accent `#ffffff`). The layout overrides `canvas` and `chrome`
  to `#00000000`, `background` and `surface` to `#000000`, and `border` to
  `#1a1a1a`. The UI font is Geist Mono.

## How it behaves

- **Agent status in the pane header:**
  - working: a 5px round white dot pulsing (opacity 0.15→1, 1400 ms) and
    `[ ACTIVE ]` in a 16-tall tag with a 1px `#ffffff40` border and
    foreground text.
  - blocked: `[ ATTN ]` inverted, a solid white tag with black text, the
    loudest thing on screen.
  - done: `[ DONE ]`, outlined like ACTIVE.
  - idle: `[ STBY ]`, with a `border`-colored outline and dim text.
  - A plain shell has no tag.
- **Agent status in the telemetry strip:** `ATTN` turns into a white block
  with a black two-digit count when any agent is blocked; otherwise it reads
  `00` muted. The `UPLINK` dot always pulses (0.25→1, 2000 ms). The clock
  and MET tick every second and stop redrawing while the window is hidden.
  MET counts from when the strip was created, which is when the layout was
  shown.
- **Pane header:** a click focuses that pane. While hovered it shows four
  12px buttons: split right, split down, zoom/unzoom and close (dim, bright
  on hover). They run `pane.split`, `pane.zoom` and `pane.close` for that
  pane.
- **Spaces:** a click selects the space, a right-click opens the space menu,
  and dragging reorders within a machine with a 2px accent line showing
  where it lands. `+` makes a space. Narrower than 160 it becomes a
  numbered rail. Each space keeps the grey it was given
  (`shared("space.colors")`).
- **Telemetry:** clicking `CMD ⌁ CTRL+SHIFT+P` opens the command palette.
- Everything else (tabs, agents list, Files/Changes, keys) is Herdr's own.

## Built from

- **Layout `layouts/void.json`**, cloned from the shipped `main` (0.1.18):
  ```
  root row  [bg image, titlebar none, theme void]
  ├─ sidebar column 232px (min 44, max 480, resizable false, bg chrome)
  │  ├─ brand   block 46px   mod workspace-chrome           window_drag
  │  ├─ sidebar-lists column
  │  │  ├─ spaces block weight 1 min 90  mod void-spaces
  │  │  └─ agents block weight 1 min 90  mod agents
  │  └─ sidebar-footer block 69px  mod workspace-chrome {footer: true}
  └─ work column (resizable false)
     ├─ tabs   block 42px  mod tabs   window_drag
     ├─ work-body row  padding 10, gap 10
     │  ├─ main  block {tab: "active", pane: {...frame above, header: hud-pane 28 top always}}
     │  └─ panel column 368px (280–900) hidden
     │     └─ panel-body stack active files: files | changes
     └─ status block 28px  mod telemetry
  ```
  Root look: `theme: "void"`, the `colors` overrides above,
  `ui_font: "Geist Mono"`, `font: "JetBrains Mono"`, `font_size: 14`,
  `font_weight: 400`, `terminal_padding: [14, 14]`,
  `terminal_opacity: 0`, `divider {1, #ffffff0d}`, `titlebar: "none"`,
  `traffic_lights: [12, 16]`, `preview: "layouts/void.svg"`.
- **`themes/void.json`**: the grey palette. It shares the layout's name, so
  Settings offers it only on this layout. It sets `working #bdbdbd`,
  `blocked #ffffff`, `done #e6e6e6`, `idle #555555` and
  `selected #222222`.
- **`mods/void-spaces`**: a `mod.clone` of the shipped `spaces` with
  exactly two changes. The `MARK` avatar palette maps `ansi6/3/4/5/2/1` to
  `#e6e6e6 #bdbdbd #9a9a9a #d4d4d4 #a8a8a8 #c8c8c8`, and avatar letters are
  `#000000` instead of white. It runs `git rev-parse` / `symbolic-ref` /
  `rev-list` through `exec` (on remote machines too), runs
  `hc machine ls/rm/add`, watches repo folders with `watchFolder`, and uses
  `run("space.select" | "space.move" | "space.new")` and
  `openOverlay({mod: "menu"})`.
- **`mods/hud-pane`** (pane header, `place: none`): gets
  `props() = {pane, terminal}` and reads `panes()` for name, program,
  title, cwd, branch, status, focused and zoomed. It uses `home()` to
  shorten paths, `theme()`, and `run("pane.focus" | "pane.split" |
  "pane.zoom" | "pane.close")`. Its icons are the shipped
  `mods/pane/{split-right,split-down,zoom,unzoom,close}.svg`. Native
  `.loop("opacity")` animates the working dot.
- **`mods/telemetry`** (status strip, `place: none`): reads `spaces()`,
  `agents()`, `panes()`, `theme()` and `window()`. It runs a 1000 ms
  `cx.timer.every` for the clock, `.loop("opacity")` for the uplink dot,
  and `run("app.palette")`.
- **Shipped mods used as-is:** `workspace-chrome` (brand and footer),
  `agents`, `tabs`, `files`, `changes`, plus `menu` and `pane` icons.
- **Art:** `backgrounds/void-orbital3.png` (the backdrop) and
  `layouts/void.svg` (the settings thumbnail, a 320×200 sketch of the
  window).
- **Optional extras (recommended):**
  - `programs.json` + `my-icons/claude-mono.svg`: Claude shows as a
    one-color tinted glyph (`tint: true`) on a `#1c1c1c` tile in `#e6e6e6`
    rather than its orange logo, so the agents list stays grey. Merge the
    `claude` entry into your own `programs.json`.
  - **Claude Code theme `claude-code/themes/void.json`**: copy it to
    `~/.claude/themes/void.json` and set `"theme": "custom:void"` in
    `~/.claude/settings.json` (or pick it with `/theme`). It is based on
    `dark` and turns Claude Code monochrome to match: Claude's color
    `#ffffff`, text `#e6e6e6`, inactive `#6b6b6b`, prompt and bash borders
    `#000000`, diffs in greys (`#262626` added, `#121212` removed), user
    messages on `#111111`, and every subagent color a grey. Without it,
    Claude Code's orange and colored diffs are the only color in the
    window, and the effect is lost. The theme leaves the mascot in Claude
    Code's startup banner orange.

## Watch out

- **The terminals are fully transparent** (`terminal_opacity: 0`), and the
  pane card's `#0000007a` is what keeps text readable over the art. A
  brighter background image needs a darker card or a higher opacity.
- Program colors still come through. Anything that prints its own truecolor
  (Claude Code's default theme, `ls --color` with 24-bit palettes) breaks
  the monochrome look. Hence the Claude Code theme above. The 16 ANSI
  slots are already grey.
- `canvas` and `chrome` must be the transparent `#00000000` or the sidebar
  and bars cover the art. `background: #000000` matters for the veil:
  the veil paints the theme's `background` over unfocused panes.
- `void-spaces` must stay a *clone*: editing the shipped `spaces` gets it
  moved aside on the next start. Its `mods/workspace-chrome/*.svg` icon
  paths point at the shipped mod, which is fine.
- `void-spaces` and the shipped mods run `git` and `hc` (local and on
  remote machines). None of the three custom mods fetch from the network.
- The telemetry labels are decoration: `UPLINK NOMINAL` never changes, and
  `STN` shows `LOCAL` for this computer. `MET` resets whenever the layout
  is switched to or the app restarts.
- `CH-NN` numbers come from `panes()` order within the tab, not screen
  position.
- Long names truncate: the header name at 260px and the folder fills what's
  left. In the strip, nothing wraps; at narrow widths the right side clips.
- Fonts assumed: Geist Mono and JetBrains Mono, both shipped with Herdr.
- Built and tested on herdr-app 0.1.18, macOS only.

## Done when

- `herdr-app check` passes for `mods/void-spaces`, `mods/hud-pane` and
  `mods/telemetry`, and `herdr-app status` shows no `errors` after
  `layout.switch {"name":"void"}`.
- The starfield and globe are visible behind the sidebar, the tab bar, the
  strip *and* the terminal text.
- Space avatars are grey with black letters, not colored.
- A pane running an agent shows `CH-01 ▸ <AGENT NAME>` and, while it
  works, a pulsing dot and `[ ACTIVE ]`. When it needs input, a solid white
  `[ ATTN ]` appears and the strip's `ATTN` becomes a white block with
  `01`.
- Splitting a pane gives two cards 10px apart. The unfocused one is
  dimmed, and its header reads `CH-02`.
- Hovering a pane header shows split/zoom/close, and they work on that
  pane.
- The strip's UTC clock and `MET` tick each second. Clicking
  `CMD ⌁ CTRL+SHIFT+P` opens the palette.
- With the Claude Code theme on, a Claude Code session's text, spinner,
  borders and diffs are greys. The orange mascot in its startup banner
  stays, because the theme doesn't cover it.
