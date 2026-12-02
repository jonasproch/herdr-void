// Ground-station pane header: "CH-01 ▸ CLAUDE CODE   ~/path ........ [ ACTIVE ]".
// Monochrome; status as a bracketed tag. Props from the app: { pane, terminal }.
import { View, div, svg } from "gpui-kit";
import { h_flex } from "gpui-base";
import { panes, props, run, theme, home } from "herdr";

const TAGS = { working: "ACTIVE", blocked: "ATTN", done: "DONE", idle: "STBY" };

function folder(cwd) {
  if (!cwd) return "";
  const h = home();
  const norm = (s) => s.split(String.fromCharCode(92)).join("/");
  const c = norm(cwd), hh = norm(h);
  return c === hh ? "~" : c.startsWith(hh + "/") ? "~" + c.slice(hh.length) : c;
}

export default class HudPane extends View {
  init() { this.hovered = false; }

  button(t, id, icon, command, args) {
    return div().id(id).p(3).text_color(t.dim)
      .hover((s) => s.text_color(t.foreground))
      .on_click((_e, cx) => { cx.stop_propagation(); run(command, args); })
      .child(svg(`mods/pane/${icon}.svg`).size(12));
  }

  render() {
    const t = theme();
    const all = panes();
    const p = all.find((x) => x.pane === props()?.pane);
    if (!p) return div();
    const inTab = all.filter((x) => x.tab === p.tab);
    const ch = String(inTab.indexOf(p) + 1).padStart(2, "0");
    const name = (p.name || ((p.program?.agent || p.program?.shell) && p.program.name) || p.title || p.program?.name || "shell").toUpperCase();
    const st = p.status;
    const pane = p.pane;
    const lit = p.focused ? t.foreground : t.muted;

    const tag = st && TAGS[st] ? div().flex_none().px(6).h(16).flex().items_center()
      .text_size(10).font_semibold()
      .when(st === "blocked", (el) => el.bg("#ffffff").text_color("#000000"))
      .when(st !== "blocked", (el) => el.border(1).border_color(st === "idle" ? t.border : "#ffffff40")
        .text_color(st === "idle" ? t.dim : t.foreground))
      .child(`[ ${TAGS[st]} ]`) : null;

    return h_flex().id(`hud-${pane}`).size_full().px(10).gap(10).items_center()
      .bg("#00000000").border_b(1).border_color("#ffffff12")
      .text_size(10.5).text_color(t.dim)
      .on_hover((h, cx) => { this.hovered = h; cx.notify(); })
      .on_click(() => run("pane.focus", { pane }))
      // focus marker: solid square when this channel has the keyboard
      .child(div().size(5).flex_none().bg(p.focused ? "#ffffff" : "#ffffff30"))
      .child(div().flex_none().text_color(t.dim).child(`CH-${ch}`))
      .child(div().flex_none().text_color(t.dim).child("▸"))
      .child(div().flex_none().truncate().max_w(260).font_semibold().text_color(lit).child(name))
      .child(div().flex_1().truncate().text_color(t.dim).child(folder(p.cwd) + (p.branch ? `  ⎇ ${p.branch}` : "")))
      .when(st === "working", (el) => el.child(div().size(5).flex_none().rounded(3).bg("#ffffff").loop("opacity", { from: 0.15, to: 1, period: 1400 })))
      .when(Boolean(tag), (el) => el.child(tag))
      .when(this.hovered, (el) => el
        .child(this.button(t, `hr-${pane}`, "split-right", "pane.split", { direction: "right", pane }))
        .child(this.button(t, `hd-${pane}`, "split-down", "pane.split", { direction: "down", pane }))
        .child(this.button(t, `hz-${pane}`, p.zoomed ? "unzoom" : "zoom", "pane.zoom", { pane }))
        .child(this.button(t, `hx-${pane}`, "close", "pane.close", { pane })));
  }
}
