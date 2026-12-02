// Telemetry strip: link state, agent counts, mission elapsed time, UTC clock. Monochrome.
import { View, div } from "gpui-kit";
import { h_flex } from "gpui-base";
import { spaces, agents, panes, theme, run, window } from "herdr";

const pad = (n, w = 2) => String(n).padStart(w, "0");
const hms = (d) => `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())}`;

export default class Telemetry extends View {
  init(_p, cx) {
    this.start = Date.now();
    this.now = new Date();
    cx.timer.every(1000, (cx) => {
      if (window() && window().visible === false) return; // no redraws while hidden
      this.now = new Date(); cx.notify();
    });
  }

  field(t, label, value, bright) {
    return h_flex().gap(6).items_center().flex_none()
      .child(div().text_color(t.dim).child(label))
      .child(div().text_color(bright ? "#ffffff" : t.muted).child(value));
  }

  sep(t) { return div().w(1).h(10).flex_none().bg("#ffffff1f"); }

  render() {
    const t = theme();
    const space = spaces().find((s) => s.active);
    const list = agents();
    const n = (s) => list.filter((a) => a.status === s).length;
    const blocked = n("blocked");
    const met = Math.floor((this.now - this.start) / 1000);
    const metStr = `T+${pad(Math.floor(met / 3600))}:${pad(Math.floor(met / 60) % 60)}:${pad(met % 60)}`;
    const d = this.now;
    const date = `${d.getUTCFullYear()}.${pad(d.getUTCMonth() + 1)}.${pad(d.getUTCDate())}`;

    return h_flex().size_full().px(14).gap(14).items_center()
      .bg("#00000000").border_t(1).border_color("#ffffff12")
      .text_size(10.5).text_color(t.muted)
      .child(h_flex().gap(7).items_center().flex_none()
        .child(div().size(6).rounded(3).bg("#ffffff").loop("opacity", { from: 0.25, to: 1, period: 2000 }))
        .child(div().text_color("#ffffff").font_semibold().child("UPLINK NOMINAL")))
      .child(this.sep(t))
      .child(this.field(t, "STN", (space?.machine ?? "LOCAL").toUpperCase()))
      .when(Boolean(space?.branch), (el) => el.child(this.field(t, "BR", space.branch.toUpperCase())))
      .child(this.sep(t))
      .child(this.field(t, "AGT", pad(list.length)))
      .child(this.field(t, "ACT", pad(n("working"))))
      .child(this.field(t, "DONE", pad(n("done"))))
      .child(h_flex().gap(6).items_center().flex_none()
        .child(div().text_color(t.dim).child("ATTN"))
        .child(blocked > 0
          ? div().px(5).bg("#ffffff").text_color("#000000").font_semibold().child(pad(blocked))
          : div().text_color(t.muted).child("00")))
      .child(this.sep(t))
      .child(this.field(t, "CH", pad(panes().length)))
      .child(div().flex_1())
      .child(div().id("tm-palette").text_color(t.dim).hover((s) => s.text_color("#ffffff"))
        .on_click(() => run("app.palette")).child("CMD ⌁ CTRL+SHIFT+P"))
      .child(this.sep(t))
      .child(this.field(t, "MET", metStr))
      .child(this.field(t, date, `${hms(d)} UTC`, true));
  }
}
