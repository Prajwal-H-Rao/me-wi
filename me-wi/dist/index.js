import { jsx as r, Fragment as b, jsxs as y } from "react/jsx-runtime";
import { useState as L, useEffect as _, useRef as K, useCallback as E } from "react";
function v(...e) {
  return e.filter(Boolean).join(" ");
}
const F = { s: "sm", m: "md", l: "lg" };
function D(e) {
  return typeof e == "number" ? `${e}px` : e;
}
function B(e, t = "m") {
  const a = e ?? t, l = F[a];
  if (l) return { suffix: l, custom: !1, style: {} };
  const n = D(a);
  return {
    suffix: "",
    custom: !0,
    style: {
      "--me-wi-size": n,
      "--size": n,
      "--badge-size": n,
      "--fontsize": `calc(${n} * 0.5)`
    }
  };
}
function V(e, t, a = "m") {
  const l = B(t, a);
  return l.suffix ? `${e}-${l.suffix}` : "";
}
const W = /* @__PURE__ */ new Set([
  "primary",
  "secondary",
  "accent",
  "neutral",
  "info",
  "success",
  "warning",
  "error",
  "base-100",
  "base-200",
  "base-300",
  "base-content"
]), q = /* @__PURE__ */ new Set(["tertiary"]);
function G(e, t, a, l) {
  if (!e) return { className: "", style: {}, custom: !1 };
  if (W.has(e)) {
    const s = `--color-${e}`, o = { [a]: `var(${s})`, "--me-wi-color": `var(${s})` };
    return l && !e.startsWith("base") && (o[l] = `var(${s}-content)`), { className: `${t}-${e}`, style: o, custom: !1 };
  }
  if (q.has(e)) {
    const s = { [a]: `var(--color-${e})` };
    return l && (s[l] = `var(--color-${e}-content)`), { className: `${t}-${e}`, style: s, custom: !1 };
  }
  const n = { [a]: e, "--me-wi-color": e };
  return l && (n[l] = "var(--me-wi-foreground, inherit)"), { className: "", style: n, custom: !0 };
}
function U(e) {
  const t = {};
  return e.color && (t["--me-wi-color"] = e.color), e.foreground && (t["--me-wi-foreground"] = e.foreground), e.background && (t["--me-wi-background"] = e.background), e.borderColor && (t["--me-wi-border-color"] = e.borderColor), t;
}
function g(e, t) {
  const { size: a, color: l, foreground: n, background: s, borderColor: o, style: u, className: c, variant: m } = e, i = t.classPrefix, h = t.sizePrefix ?? i, d = t.defaultSize ?? "m", f = B(a, d), N = V(h, a, d), p = G(l, i, t.colorVar, t.contentVar), k = H(i, m), w = {
    ...f.style,
    ...p.style,
    ...U({ foreground: n, background: s, borderColor: o }),
    ...X(i, { foreground: n, background: s, borderColor: o }),
    ...u
  };
  return {
    className: v(N, p.className, k, c),
    style: w
  };
}
function H(e, t) {
  switch (t) {
    case "outline":
      return `${e}-outline`;
    case "dash":
      return `${e}-dash`;
    case "ghost":
      return `${e}-ghost`;
    case "soft":
      return `${e}-soft`;
    case "link":
      return `${e}-link`;
    case "flat":
      return `${e}-flat`;
    default:
      return "";
  }
}
function X(e, t) {
  const a = {};
  return t.foreground && (a["--me-wi-foreground"] = t.foreground, e === "btn" && (a["--btn-fg"] = t.foreground), e === "badge" && (a["--badge-fg"] = t.foreground)), t.background && (a["--me-wi-background"] = t.background, e === "btn" && (a["--btn-bg"] = t.background), e === "badge" && (a["--badge-bg"] = t.background)), t.borderColor && (a["--me-wi-border-color"] = t.borderColor, e === "btn" && (a["--btn-border"] = t.borderColor)), a;
}
function A({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  block: i,
  square: h,
  circle: d,
  wide: f,
  children: N,
  type: p = "button",
  ...k
}) {
  const w = g(
    { size: e, color: t, foreground: a, background: l, borderColor: n, variant: o, className: u, style: c },
    { classPrefix: "btn", colorVar: "--btn-color", contentVar: "--btn-fg" }
  );
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r(
    "button",
    {
      id: m,
      type: p,
      "data-theme": s,
      className: v(
        "btn",
        w.className,
        i && "btn-block",
        h && "btn-square",
        d && "btn-circle",
        f && "btn-wide"
      ),
      style: w.style,
      ...k,
      children: N
    }
  ) });
}
function me({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  orientation: i = "horizontal",
  children: h,
  ...d
}) {
  const f = g({ size: e, color: t, foreground: a, background: l, borderColor: n, variant: o, className: u, style: c }, { classPrefix: "join", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r(
    "div",
    {
      id: m,
      role: "group",
      "data-theme": s,
      className: v("join", f.className, u, i === "vertical" && "join-vertical"),
      style: f.style,
      ...d,
      children: h
    }
  ) });
}
function he({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  orientation: i = "horizontal",
  children: h,
  ...d
}) {
  const f = g({ size: e, color: t, foreground: a, background: l, borderColor: n, variant: o, className: u, style: c }, { classPrefix: "join", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r(
    "div",
    {
      id: m,
      "data-theme": s,
      className: v("join", f.className, u, i === "vertical" && "join-vertical"),
      style: f.style,
      ...d,
      children: h
    }
  ) });
}
function fe({
  trigger: e,
  children: t,
  open: a,
  position: l = "bottom",
  align: n,
  hover: s,
  size: o,
  color: u,
  foreground: c,
  background: m,
  borderColor: i,
  theme: h,
  className: d,
  style: f,
  id: N
}) {
  const p = g({ size: o, color: u, foreground: c, background: m, borderColor: i, variant: void 0, className: void 0, style: f }, { classPrefix: "dropdown", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y(
    "details",
    {
      id: N,
      "data-theme": h,
      className: v("dropdown", p.className, d, `dropdown-${l}`, n && `dropdown-${n}`, s && "dropdown-hover", a && "dropdown-open"),
      open: a,
      style: p.style,
      children: [
        /* @__PURE__ */ r("summary", { className: "dropdown-trigger", style: { listStyle: "none" }, children: e }),
        /* @__PURE__ */ r("div", { className: "dropdown-content", style: { background: m }, children: t })
      ]
    }
  ) });
}
function ve({
  on: e,
  off: t,
  active: a = !1,
  onChange: l,
  animation: n = "none",
  size: s,
  color: o,
  foreground: u,
  background: c,
  borderColor: m,
  theme: i,
  className: h,
  style: d,
  id: f
}) {
  const N = g({ size: s, color: o, foreground: u, background: c, borderColor: m, variant: void 0, className: void 0, style: d }, { classPrefix: "swap", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y("label", { id: f, "data-theme": i, className: v("swap", N.className, h, n === "rotate" && "swap-rotate", n === "flip" && "swap-flip", a && "swap-active"), style: N.style, children: [
    /* @__PURE__ */ r("input", { type: "checkbox", checked: a, onChange: (p) => l == null ? void 0 : l(p.target.checked), "aria-hidden": "true" }),
    /* @__PURE__ */ r("span", { className: "swap-on", children: e }),
    /* @__PURE__ */ r("span", { className: "swap-off", children: t })
  ] }) });
}
function J({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  label: i,
  ...h
}) {
  const d = g(
    { size: e, color: t, foreground: a, background: l, borderColor: n, variant: o, className: u, style: c },
    { classPrefix: "toggle", colorVar: "--input-color" }
  ), f = /* @__PURE__ */ r("input", { id: m, type: "checkbox", role: "switch", "data-theme": s, className: v("toggle", d.className), style: d.style, ...h });
  return i ? /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y("label", { className: "me-wi-check-label", children: [
    f,
    i
  ] }) }) : /* @__PURE__ */ r(b, { children: f });
}
function be({
  theme: e,
  offTheme: t = "me-wi-light",
  onTheme: a = "me-wi-dark",
  onChange: l,
  label: n,
  size: s,
  color: o,
  foreground: u,
  background: c,
  borderColor: m,
  variant: i,
  className: h,
  style: d,
  id: f
}) {
  return /* @__PURE__ */ r(
    J,
    {
      id: f,
      size: s,
      color: o,
      foreground: u,
      background: c,
      borderColor: m,
      theme: e,
      variant: i,
      className: h,
      style: d,
      label: n,
      checked: e === a,
      onChange: (p) => l == null ? void 0 : l(p.target.checked ? a : t),
      "aria-label": n ?? "Toggle theme"
    }
  );
}
function Ne({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  hover: i = !0,
  children: h,
  ...d
}) {
  const f = g(
    { size: e, color: t, foreground: a, background: l, borderColor: n, variant: o, className: u, style: c },
    { classPrefix: "link", colorVar: "--me-wi-color" }
  );
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r("a", { id: m, "data-theme": s, className: v("link", i && "link-hover", f.className), style: f.style, ...d, children: h }) });
}
function pe({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  children: i,
  ...h
}) {
  const d = g(
    { size: e, color: t, foreground: a, background: l, borderColor: n, variant: o, className: u, style: c },
    { classPrefix: "badge", colorVar: "--badge-color", contentVar: "--badge-fg" }
  );
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r("span", { id: m, "data-theme": s, className: v("badge", d.className), style: d.style, ...h, children: i }) });
}
function ye({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  onRemove: i,
  children: h,
  ...d
}) {
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y(
    "span",
    {
      id: m,
      "data-theme": s,
      className: v("badge", "me-wi-tag", u, V("badge", e), o && `badge-${o}`),
      style: { color: a, background: l, borderColor: n, "--me-wi-color": t, ...c },
      ...d,
      children: [
        h,
        i ? /* @__PURE__ */ r("button", { type: "button", "aria-label": "Remove", className: "me-wi-tag-remove", onClick: i, children: "x" }) : null
      ]
    }
  ) });
}
function we({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  bordered: i,
  shadowed: h,
  title: d,
  actions: f,
  image: N,
  children: p,
  ...k
}) {
  const w = g(
    { size: e, color: t, foreground: a, background: l, borderColor: n, variant: o, className: u, style: c },
    { classPrefix: "card", colorVar: "--me-wi-color", defaultSize: "m" }
  );
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y(
    "div",
    {
      id: m,
      "data-theme": s,
      className: v(
        "card",
        "bg-base-100",
        w.className,
        i && !h && "card-border",
        h && !i && "me-wi-card-shadowed"
      ),
      style: w.style,
      ...k,
      children: [
        N,
        /* @__PURE__ */ y("div", { className: "card-body", children: [
          d ? /* @__PURE__ */ r("h2", { className: "card-title", children: d }) : null,
          p,
          f ? /* @__PURE__ */ r("div", { className: "card-actions", children: f }) : null
        ] })
      ]
    }
  ) });
}
function ge({
  src: e,
  alt: t = "",
  size: a = "m",
  color: l,
  foreground: n,
  background: s,
  borderColor: o,
  theme: u,
  variant: c,
  className: m,
  style: i,
  id: h,
  shape: d = "circle",
  status: f,
  ring: N,
  children: p,
  ...k
}) {
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r(
    "div",
    {
      id: h,
      "data-theme": u,
      className: v(
        "avatar",
        m,
        V("avatar", a),
        d === "square" && "avatar-square",
        f === "online" && "online",
        f === "offline" && "offline",
        N && "avatar-ring",
        !e && "avatar-placeholder"
      ),
      style: { color: n, "--me-wi-color": l, ...i },
      ...k,
      children: /* @__PURE__ */ r(
        "div",
        {
          className: v(d === "circle" ? "rounded-full" : "rounded", V("w", a)),
          style: { background: s, borderColor: o, "--me-wi-size": Z(a) },
          children: e ? /* @__PURE__ */ r("img", { src: e, alt: t }) : /* @__PURE__ */ r("span", { children: p })
        }
      )
    }
  ) });
}
function Z(e) {
  return typeof e == "number" ? `${e}px` : { s: "2rem", m: "3rem", l: "4rem" }[e] ?? e;
}
function ke({
  size: e,
  color: t,
  theme: a,
  className: l,
  style: n,
  id: s,
  children: o,
  ...u
}) {
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r("div", { id: s, "data-theme": a, className: v("avatar-group", l), style: n, ...u, children: o }) });
}
function xe({
  title: e,
  value: t,
  description: a,
  figure: l,
  orientation: n = "horizontal",
  size: s,
  color: o,
  foreground: u,
  background: c,
  borderColor: m,
  theme: i,
  className: h,
  style: d,
  id: f,
  children: N,
  ...p
}) {
  const k = g({ size: s, color: o, foreground: u, background: c, borderColor: m, variant: void 0, className: void 0, style: d }, { classPrefix: "stats", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r(
    "div",
    {
      id: f,
      "data-theme": i,
      className: v("stats", k.className, h, n === "vertical" && "stats-vertical"),
      style: k.style,
      ...p,
      children: /* @__PURE__ */ y("div", { className: "stat", children: [
        l ? /* @__PURE__ */ r("div", { className: "stat-figure", children: l }) : null,
        e ? /* @__PURE__ */ r("div", { className: "stat-title", children: e }) : null,
        t !== void 0 ? /* @__PURE__ */ r("div", { className: "stat-value", children: t }) : null,
        a ? /* @__PURE__ */ r("div", { className: "stat-desc", children: a }) : null,
        N
      ] })
    }
  ) });
}
function $e({
  columns: e,
  rows: t,
  zebra: a,
  pinHeader: l,
  caption: n,
  paginated: s,
  pageSize: o = 10,
  page: u,
  onPageChange: c,
  size: m,
  color: i,
  foreground: h,
  background: d,
  borderColor: f,
  theme: N,
  className: p,
  style: k,
  id: w
}) {
  const [P, M] = L(1), I = u ?? P, T = s ? Math.max(1, Math.ceil(t.length / o)) : 1, $ = Math.min(Math.max(1, I), T), x = s ? t.slice(($ - 1) * o, $ * o) : t;
  function z(S) {
    const j = Math.min(Math.max(1, S), T);
    u == null && M(j), c == null || c(j);
  }
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y("div", { "data-theme": N, className: v("overflow-x-auto", p), style: { color: h, background: d, borderColor: f, "--me-wi-color": i, ...k }, children: [
    /* @__PURE__ */ y("table", { id: w, className: v("table", V("table", m), a && "table-zebra", l && "table-pin-rows"), children: [
      n ? /* @__PURE__ */ r("caption", { children: n }) : null,
      /* @__PURE__ */ r("thead", { children: /* @__PURE__ */ r("tr", { children: e.map((S) => /* @__PURE__ */ r("th", { children: S.header }, S.key)) }) }),
      /* @__PURE__ */ r("tbody", { children: x.map((S, j) => /* @__PURE__ */ r("tr", { children: e.map((O) => /* @__PURE__ */ r("td", { children: O.render ? O.render(S, ($ - 1) * o + j) : String(S[O.key] ?? "") }, O.key)) }, ($ - 1) * o + j)) })
    ] }),
    s ? /* @__PURE__ */ y("div", { className: "me-wi-table-pagination", style: { display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 0", justifyContent: "flex-end" }, children: [
      /* @__PURE__ */ y("span", { className: "me-wi-table-page-info", children: [
        "Page ",
        $,
        " of ",
        T
      ] }),
      /* @__PURE__ */ r("button", { type: "button", className: "btn btn-sm", disabled: $ <= 1, onClick: () => z($ - 1), "aria-label": "Previous page", children: "prev" }),
      /* @__PURE__ */ r("button", { type: "button", className: "btn btn-sm", disabled: $ >= T, onClick: () => z($ + 1), "aria-label": "Next page", children: "next" })
    ] }) : null
  ] }) });
}
function Te({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  children: i,
  ...h
}) {
  const d = g({ size: e, color: t, foreground: a, background: l, borderColor: n, variant: o, className: u, style: c }, { classPrefix: "list", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r("ul", { id: m, "data-theme": s, className: v("list", d.className, u), style: d.style, ...h, children: i }) });
}
function Pe({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  children: i,
  ...h
}) {
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r("kbd", { id: m, "data-theme": s, className: v("kbd", u, V("kbd", e)), style: { color: a, background: l, borderColor: n, "--me-wi-color": t, ...c }, ...h, children: i }) });
}
function Ve({
  value: e,
  max: t = 100,
  size: a,
  color: l = "primary",
  foreground: n,
  background: s,
  borderColor: o,
  theme: u,
  variant: c,
  className: m,
  style: i,
  id: h,
  ...d
}) {
  const f = g(
    { size: a, color: l, background: s, className: m, style: i },
    { classPrefix: "progress", colorVar: "--progress-color", sizePrefix: "progress" }
  );
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r(
    "progress",
    {
      id: h,
      "data-theme": u,
      className: v("progress", f.className),
      style: { ...f.style, background: s, "--me-wi-color": l },
      value: e ?? 0,
      max: t,
      ...d
    }
  ) });
}
function Se({
  value: e,
  size: t,
  color: a = "primary",
  foreground: l,
  background: n,
  borderColor: s,
  theme: o,
  variant: u,
  className: c,
  style: m,
  id: i,
  thickness: h,
  children: d,
  ...f
}) {
  const N = Q(t), p = {
    "--value": e,
    "--size": N,
    "--thickness": h ?? `calc(${N} / 10)`,
    color: Y(a),
    background: n,
    borderColor: s,
    ...m
  };
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r("div", { id: i, "data-theme": o, className: v("radial-progress", c), style: p, role: "progressbar", "aria-valuenow": e, ...f, children: d ?? `${Math.round(e)}%` }) });
}
function Q(e) {
  return typeof e == "number" ? `${e}px` : { s: "3rem", m: "4rem", l: "5rem" }[e] ?? (e || "4rem");
}
function Y(e) {
  return ["primary", "secondary", "accent", "tertiary", "neutral", "info", "success", "warning", "error"].includes(e) ? `var(--color-${e})` : e;
}
function C({
  size: e,
  color: t,
  foreground: a,
  theme: l,
  className: n,
  style: s,
  id: o,
  kind: u = "spinner",
  ...c
}) {
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r(
    "span",
    {
      id: o,
      "data-theme": l,
      className: v("loading", `loading-${u}`, n, V("loading", e)),
      style: { color: ee(t), "--me-wi-color": t, ...s },
      role: "status",
      "aria-label": "Loading",
      ...c
    }
  ) });
}
function ee(e) {
  return e ? ["primary", "secondary", "accent", "tertiary", "neutral", "info", "success", "warning", "error"].includes(e) ? `var(--color-${e})` : e : void 0;
}
function Ie(e) {
  return /* @__PURE__ */ r(C, { kind: "spinner", ...e });
}
function ze({
  size: e,
  color: t,
  background: a,
  theme: l,
  className: n,
  style: s,
  id: o,
  width: u,
  height: c,
  circle: m,
  ...i
}) {
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r(
    "div",
    {
      id: o,
      "data-theme": l,
      className: v("skeleton", n, m && "rounded-full"),
      style: { width: u, height: c, background: a, ...s },
      "aria-hidden": "true",
      ...i
    }
  ) });
}
function Me({
  item: e,
  position: t = "top-end",
  size: a,
  color: l,
  theme: n,
  className: s,
  style: o,
  id: u,
  children: c,
  ...m
}) {
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y("div", { id: u, "data-theme": n, className: v("indicator", s), style: o, ...m, children: [
    /* @__PURE__ */ r("span", { className: v("indicator-item", `indicator-${t}`), children: e }),
    c
  ] }) });
}
function Re({
  content: e,
  position: t = "top",
  open: a,
  size: l,
  color: n = "neutral",
  theme: s,
  className: o,
  style: u,
  id: c,
  children: m,
  ...i
}) {
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y(
    "div",
    {
      id: c,
      "data-theme": s,
      className: v("tooltip", o, `tooltip-${t}`, a && "tooltip-open", `tooltip-${n}`),
      "data-tip": typeof e == "string" ? e : void 0,
      style: u,
      ...i,
      children: [
        typeof e == "string" ? null : /* @__PURE__ */ r("span", { className: "tooltip-content", children: e }),
        m
      ]
    }
  ) });
}
function je({ className: e, children: t, ...a }) {
  return /* @__PURE__ */ r("div", { className: v("carousel-item", e), ...a, children: t });
}
function Ae({
  snap: e = "start",
  vertical: t,
  size: a,
  color: l,
  foreground: n,
  background: s,
  borderColor: o,
  theme: u,
  className: c,
  style: m,
  id: i,
  children: h,
  ...d
}) {
  const f = g({ size: a, color: l, foreground: n, background: s, borderColor: o, variant: void 0, className: void 0, style: m }, { classPrefix: "carousel", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r("div", { id: i, "data-theme": u, className: v("carousel", f.className, c, `carousel-${e}`, t && "carousel-vertical"), style: f.style, ...d, children: h }) });
}
function Le({
  side: e = "start",
  author: t,
  avatar: a,
  time: l,
  size: n,
  color: s,
  theme: o,
  className: u,
  style: c,
  id: m,
  children: i,
  ...h
}) {
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y("div", { id: m, "data-theme": o, className: v("chat", `chat-${e}`, u), style: c, ...h, children: [
    a ? /* @__PURE__ */ r("div", { className: "chat-image", children: a }) : null,
    t ? /* @__PURE__ */ r("div", { className: "chat-header", children: t }) : null,
    /* @__PURE__ */ r("div", { className: v("chat-bubble", s && `chat-bubble-${s}`), children: i }),
    l ? /* @__PURE__ */ r("div", { className: "chat-footer", children: l }) : null
  ] }) });
}
function Oe({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  start: i,
  center: h,
  end: d,
  sticky: f,
  responsive: N,
  children: p,
  ...k
}) {
  const w = {
    ...e != null ? { "--me-wi-size": re(e) } : {},
    color: a,
    background: l,
    borderColor: n,
    "--me-wi-color": t,
    ...c
  };
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y(
    "nav",
    {
      id: m,
      "data-theme": s,
      className: v("navbar", "me-wi-navbar", u, f && "me-wi-navbar-sticky", N && "me-wi-navbar-responsive"),
      style: w,
      ...k,
      children: [
        /* @__PURE__ */ r("div", { className: "navbar-start", children: i }),
        h ? /* @__PURE__ */ r("div", { className: "navbar-center", children: h }) : null,
        /* @__PURE__ */ r("div", { className: "navbar-end", children: d }),
        p
      ]
    }
  ) });
}
function re(e) {
  return typeof e == "number" ? `${e}px` : { s: "0.5rem", m: "1rem", l: "1.5rem" }[e] ?? e;
}
function _e({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  orientation: i = "vertical",
  mobileOrientation: h,
  title: d,
  children: f,
  ...N
}) {
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y(
    "ul",
    {
      id: m,
      "data-theme": s,
      className: v(
        "menu",
        "me-wi-menu",
        u,
        V("menu", e),
        i === "horizontal" && "menu-horizontal",
        h && `me-wi-menu-mobile-${h}`
      ),
      style: { color: a, background: l, borderColor: n, "--me-wi-color": t, ...c },
      ...N,
      children: [
        d ? /* @__PURE__ */ r("li", { className: "menu-title", children: d }) : null,
        f
      ]
    }
  ) });
}
function Be({
  active: e,
  disabled: t,
  size: a,
  color: l,
  foreground: n,
  background: s,
  borderColor: o,
  theme: u,
  variant: c,
  className: m,
  style: i,
  id: h,
  children: d,
  ...f
}) {
  const N = g(
    { size: a, color: l, foreground: n, background: s, borderColor: o, variant: c, className: m, style: i },
    { classPrefix: "menu", colorVar: "--me-wi-color" }
  );
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r(
    "li",
    {
      id: h,
      "data-theme": u,
      className: v(m, e && "menu-active me-wi-menu-active", t && "menu-disabled me-wi-menu-disabled", N.className),
      style: N.style,
      ...f,
      children: d
    }
  ) });
}
function Ke({
  items: e,
  value: t,
  onChange: a,
  size: l,
  color: n,
  foreground: s,
  background: o,
  borderColor: u,
  theme: c,
  variant: m,
  className: i,
  style: h,
  id: d,
  tabsVariant: f = "border",
  showPanel: N = !0,
  mobile: p = "tabs",
  desktop: k = "tabs"
}) {
  var $;
  const w = t ?? (($ = e[0]) == null ? void 0 : $.value), P = e.find((x) => x.value === w), M = { color: s, background: o, borderColor: u, "--me-wi-color": n, ...h }, I = /* @__PURE__ */ r("div", { role: "tablist", className: v("tabs", V("tabs", l), `tabs-${f}`, "me-wi-tabs-bar"), children: e.map((x) => /* @__PURE__ */ r(
    "button",
    {
      role: "tab",
      type: "button",
      "aria-selected": x.value === w,
      disabled: x.disabled,
      className: v("tab", x.value === w && "tab-active"),
      onClick: () => a == null ? void 0 : a(x.value),
      children: x.label
    },
    x.value
  )) }), T = /* @__PURE__ */ r("nav", { className: v("dock", "me-wi-tabs-bottom-nav"), "aria-label": "Tabs", children: e.map((x) => /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      className: v(x.value === w && "active"),
      disabled: x.disabled,
      "aria-current": x.value === w ? "page" : void 0,
      onClick: () => a == null ? void 0 : a(x.value),
      children: x.label
    },
    x.value
  )) });
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y(
    "div",
    {
      id: d,
      "data-theme": c,
      className: v("me-wi-tabs", i, `me-wi-tabs-mobile-${p}`, `me-wi-tabs-desktop-${k}`),
      style: M,
      children: [
        I,
        p === "bottom" ? T : null,
        N && (P != null && P.content) ? /* @__PURE__ */ r("div", { role: "tabpanel", className: "me-wi-tab-panel", children: P.content }) : null
      ]
    }
  ) });
}
function Ee({
  items: e,
  value: t,
  onChange: a,
  size: l = "m",
  color: n,
  foreground: s,
  background: o,
  borderColor: u,
  theme: c,
  className: m,
  style: i,
  id: h,
  mobileOnly: d
}) {
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r(
    "nav",
    {
      id: h,
      "data-theme": c,
      className: v("dock", "me-wi-bottom-nav", m, V("dock", l), d && "me-wi-bottom-nav-mobile-only"),
      style: { color: s, background: o, borderColor: u, "--me-wi-color": n, ...i },
      children: e.map((f) => /* @__PURE__ */ y(
        "button",
        {
          type: "button",
          className: v(f.value === t && "active", f.disabled && "disabled"),
          disabled: f.disabled,
          "aria-current": f.value === t ? "page" : void 0,
          onClick: () => a == null ? void 0 : a(f.value),
          children: [
            f.icon,
            f.label ? /* @__PURE__ */ r("span", { className: "btm-nav-label", children: f.label }) : null
          ]
        },
        f.value
      ))
    }
  ) });
}
function Fe({
  items: e,
  separator: t,
  size: a,
  color: l,
  foreground: n,
  background: s,
  borderColor: o,
  theme: u,
  className: c,
  style: m,
  id: i
}) {
  const h = g({ size: a, color: l, foreground: n, background: s, borderColor: o, variant: void 0, className: void 0, style: m }, { classPrefix: "breadcrumbs", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r("nav", { id: i, "data-theme": u, "aria-label": "Breadcrumb", className: v("breadcrumbs", h.className, c), style: h.style, children: /* @__PURE__ */ r("ul", { children: e.map((d, f) => /* @__PURE__ */ y("li", { "aria-current": d.current ? "page" : void 0, children: [
    d.href && !d.current ? /* @__PURE__ */ r("a", { href: d.href, children: d.label }) : d.label,
    t ? /* @__PURE__ */ r("span", { "aria-hidden": "true", className: "me-wi-breadcrumb-sep", children: t }) : null
  ] }, f)) }) }) });
}
function De({
  page: e,
  total: t,
  onChange: a,
  siblings: l = 1,
  size: n = "s",
  color: s,
  theme: o,
  className: u,
  id: c
}) {
  const m = ae(e, t, l);
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r("nav", { id: c, "data-theme": o, "aria-label": "Pagination", className: u, children: /* @__PURE__ */ y("div", { className: "join", children: [
    /* @__PURE__ */ r(A, { size: n, color: s, variant: "outline", disabled: e <= 1, onClick: () => a == null ? void 0 : a(e - 1), "aria-label": "Previous", children: "prev" }),
    m.map(
      (i, h) => i === "..." ? /* @__PURE__ */ r(A, { size: n, variant: "ghost", disabled: !0, "aria-hidden": "true", children: "..." }, `gap-${h}`) : /* @__PURE__ */ r(
        A,
        {
          size: n,
          color: s,
          variant: i === e ? "solid" : "outline",
          "aria-current": i === e ? "page" : void 0,
          onClick: () => a == null ? void 0 : a(i),
          children: i
        },
        i
      )
    ),
    /* @__PURE__ */ r(A, { size: n, color: s, variant: "outline", disabled: e >= t, onClick: () => a == null ? void 0 : a(e + 1), "aria-label": "Next", children: "next" })
  ] }) }) });
}
function ae(e, t, a) {
  const l = [], n = Math.max(1, e - a), s = Math.min(t, e + a);
  n > 1 && l.push(1), n > 2 && l.push("...");
  for (let o = n; o <= s; o++) l.push(o);
  return s < t - 1 && l.push("..."), s < t && l.push(t), l;
}
const te = /* @__PURE__ */ new Set([
  "primary",
  "secondary",
  "accent",
  "tertiary",
  "neutral",
  "info",
  "success",
  "warning",
  "error",
  "base-100",
  "base-200",
  "base-300",
  "base-content"
]);
function R(e) {
  if (e)
    return te.has(e) ? `var(--color-${e})` : e;
}
const le = /* @__PURE__ */ new Set([
  "primary",
  "secondary",
  "accent",
  "tertiary",
  "neutral",
  "info",
  "success",
  "warning",
  "error"
]);
function We({
  items: e,
  orientation: t = "horizontal",
  color: a = "primary",
  foreground: l,
  background: n,
  borderColor: s,
  theme: o,
  className: u,
  style: c,
  id: m
}) {
  const i = le.has(a), h = i ? `step-${a}` : "";
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r(
    "ul",
    {
      id: m,
      "data-theme": o,
      className: v("steps", u, t === "vertical" && "steps-vertical"),
      style: { color: l, background: n, borderColor: s, "--me-wi-color": R(a), "--step-bg": i ? void 0 : R(a), ...c },
      children: e.map((d, f) => /* @__PURE__ */ r(
        "li",
        {
          className: v("step", (d.done || d.active) && h, d.active && "me-wi-step-active"),
          "data-content": d.active ? "●" : void 0,
          children: d.label
        },
        f
      ))
    }
  ) });
}
function qe({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  className: o,
  style: u,
  id: c,
  center: m,
  children: i,
  ...h
}) {
  const d = g({ size: e, color: t, foreground: a, background: l, borderColor: n, variant: void 0, className: void 0, style: u }, { classPrefix: "footer", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r(
    "footer",
    {
      id: c,
      "data-theme": s,
      className: v("footer", "me-wi-footer", d.className, o, m && "footer-center"),
      style: d.style,
      ...h,
      children: i
    }
  ) });
}
function Ge({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  title: i,
  subtitle: h,
  actions: d,
  align: f = "start",
  heroBackground: N,
  children: p,
  ...k
}) {
  const w = l ?? N;
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r(
    "div",
    {
      id: m,
      "data-theme": s,
      className: v("hero", u, `hero-${f}`),
      style: {
        background: w,
        color: a,
        "--me-wi-size": se(e),
        ...c
      },
      ...k,
      children: /* @__PURE__ */ r("div", { className: "hero-content", children: /* @__PURE__ */ y("div", { className: "hero-inner", children: [
        i ? /* @__PURE__ */ r("h1", { className: "hero-title", children: i }) : null,
        h ? /* @__PURE__ */ r("p", { className: "hero-subtitle", children: h }) : null,
        p,
        d ? /* @__PURE__ */ r("div", { className: "hero-actions", children: d }) : null
      ] }) })
    }
  ) });
}
function se(e) {
  return e == null ? void 0 : typeof e == "number" ? `${e}px` : { s: "0.5rem", m: "1rem", l: "1.5rem" }[e] ?? e;
}
function Ue({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  orientation: i = "horizontal",
  placement: h,
  children: d,
  ...f
}) {
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r(
    "div",
    {
      id: m,
      role: "separator",
      "data-theme": s,
      className: v(
        "divider",
        u,
        i === "vertical" && "divider-horizontal",
        h === "start" && "divider-start",
        h === "end" && "divider-end"
      ),
      style: { color: a, borderColor: n ?? R(t), ...c },
      ...f,
      children: d
    }
  ) });
}
const ne = 220;
function He({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  className: o,
  style: u,
  open: c = !1,
  onClose: m,
  side: i,
  sidePosition: h = "left",
  responsive: d,
  children: f
}) {
  const [N, p] = L(c);
  _(() => {
    if (c) {
      p(!0);
      return;
    }
    if (!N) return;
    const w = setTimeout(() => p(!1), ne);
    return () => clearTimeout(w);
  }, [c, N]);
  const k = g(
    { size: e, color: t, foreground: a, background: l, borderColor: n, variant: void 0, className: void 0, style: u },
    { classPrefix: "drawer", colorVar: "--me-wi-color" }
  );
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y(
    "div",
    {
      "data-theme": s,
      className: v(
        "drawer",
        "me-wi-drawer",
        o,
        h === "right" && "drawer-end",
        c && "drawer-open me-wi-drawer-open",
        d && "me-wi-drawer-responsive"
      ),
      style: k.style,
      "aria-hidden": !c,
      children: [
        /* @__PURE__ */ r("div", { className: "drawer-content", children: f }),
        c || N ? /* @__PURE__ */ y(
          "div",
          {
            className: v("drawer-side", "me-wi-drawer-side", !c && "me-wi-drawer-side-closing"),
            style: { background: l ?? "var(--color-base-100)", borderColor: n, zIndex: 50 },
            children: [
              /* @__PURE__ */ r("button", { type: "button", "aria-label": "Close drawer", className: "drawer-overlay", onClick: m }),
              /* @__PURE__ */ y("div", { className: "me-wi-drawer-panel", children: [
                /* @__PURE__ */ r("button", { type: "button", className: "me-wi-drawer-close btn btn-sm btn-ghost", "aria-label": "Close drawer", onClick: m, children: "x" }),
                i
              ] })
            ]
          }
        ) : null
      ]
    }
  ) });
}
function Xe({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  className: o,
  style: u,
  id: c,
  open: m = !1,
  onClose: i,
  title: h,
  actions: d,
  hideBackdrop: f,
  showClose: N = !0,
  children: p
}) {
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y(
    "div",
    {
      id: c,
      "data-theme": s,
      className: v("modal", o, m && "modal-open"),
      style: { color: a, "--me-wi-size": ie(e), ...u },
      role: "dialog",
      "aria-modal": "true",
      "aria-hidden": !m,
      children: [
        /* @__PURE__ */ y("div", { className: "modal-box", style: { background: l ?? R(t), borderColor: n }, children: [
          N ? /* @__PURE__ */ r(
            A,
            {
              size: "s",
              variant: "ghost",
              className: "modal-close",
              "aria-label": "Close",
              onClick: i,
              children: "x"
            }
          ) : null,
          h ? /* @__PURE__ */ r("h3", { className: "modal-title", children: h }) : null,
          p,
          d ? /* @__PURE__ */ r("div", { className: "modal-action", children: d }) : null
        ] }),
        f ? null : /* @__PURE__ */ r("button", { type: "button", className: "modal-backdrop", "aria-label": "Close", onClick: i, children: /* @__PURE__ */ r("span", { "aria-hidden": "true" }) })
      ]
    }
  ) });
}
function ie(e) {
  return e == null ? void 0 : typeof e == "number" ? `${e}px` : { s: "16rem", m: "24rem", l: "32rem" }[e] ?? e;
}
const ce = 220;
function Je({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  vertical: i = "bottom",
  horizontal: h = "end",
  open: d = !0,
  duration: f = 5e3,
  onClose: N,
  children: p,
  ...k
}) {
  const [w, P] = L(d), [M, I] = L(!1), [T, $] = L(!1), x = K(d);
  _(() => {
    if (d !== x.current) {
      if (x.current = d, d) {
        P(!0), I(!1), $(!1);
        return;
      }
      I(!1), w && $(!0);
    }
  }, [d, w]);
  const z = E(() => {
    !w || T || (I(!0), $(!0), N == null || N());
  }, [T, w, N]);
  return _(() => {
    if (!d || !w || M || T || f <= 0) return;
    const S = setTimeout(z, f);
    return () => clearTimeout(S);
  }, [d, w, M, T, f, z]), _(() => {
    if (!w || !T) return;
    const S = setTimeout(() => {
      P(!1), $(!1);
    }, ce);
    return () => clearTimeout(S);
  }, [w, T]), w ? /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y(
    "div",
    {
      id: m,
      "data-theme": s,
      className: v("toast", "me-wi-toast", u, `toast-${i}`, `toast-${h}`, (T || !d) && "me-wi-toast-exiting"),
      style: {
        color: a,
        background: l ?? "color-mix(in srgb, var(--color-base-100) 72%, transparent)",
        borderColor: n,
        "--me-wi-color": t,
        zIndex: 9999,
        ...c
      },
      ...k,
      children: [
        N ? /* @__PURE__ */ r("button", { type: "button", "aria-label": "Close", className: "me-wi-toast-close", onClick: z, style: { position: "absolute", top: "0.25rem", right: "0.25rem", background: "none", border: "none", cursor: "pointer", lineHeight: 1 }, children: "x" }) : null,
        p
      ]
    }
  ) }) : null;
}
function Ze({
  size: e,
  color: t = "info",
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  role: i = "alert",
  children: h,
  ...d
}) {
  const f = g(
    { size: e, color: t, foreground: a, background: l, borderColor: n, variant: o, className: u, style: c },
    { classPrefix: "alert", colorVar: "--me-wi-color" }
  );
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r("div", { id: m, role: i, "data-theme": s, className: v("alert", f.className), style: f.style, ...d, children: h }) });
}
function Qe({
  items: e,
  name: t = "me-wi-accordion",
  size: a,
  color: l,
  foreground: n,
  background: s,
  borderColor: o,
  theme: u,
  className: c,
  style: m,
  id: i
}) {
  const h = g({ size: a, color: l, foreground: n, background: s, borderColor: o, variant: void 0, className: void 0, style: m }, { classPrefix: "accordion", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r("div", { id: i, "data-theme": u, className: v("me-wi-accordion", h.className, c), style: h.style, children: e.map((d, f) => /* @__PURE__ */ y("details", { className: "collapse collapse-arrow join-item", open: d.open, name: t, children: [
    /* @__PURE__ */ r("summary", { className: "collapse-title", children: d.title }),
    /* @__PURE__ */ r("div", { className: "collapse-content", children: d.content })
  ] }, f)) }) });
}
function Ye({
  title: e,
  children: t,
  open: a,
  arrow: l,
  size: n,
  color: s,
  foreground: o,
  background: u,
  borderColor: c,
  theme: m,
  className: i,
  style: h,
  id: d
}) {
  const f = g({ size: n, color: s, foreground: o, background: u, borderColor: c, variant: void 0, className: void 0, style: h }, { classPrefix: "collapse", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y("details", { id: d, "data-theme": m, className: v("collapse", f.className, i, l && "collapse-arrow"), open: a, style: f.style, children: [
    /* @__PURE__ */ r("summary", { className: "collapse-title", children: e }),
    /* @__PURE__ */ r("div", { className: "collapse-content", children: t })
  ] }) });
}
function Ce({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  type: i = "text",
  ...h
}) {
  const d = g(
    { size: e, color: t, foreground: a, background: l, borderColor: n, variant: o, className: u, style: c },
    { classPrefix: "input", colorVar: "--input-color" }
  );
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r("input", { id: m, type: i, "data-theme": s, className: v("input", d.className), style: d.style, ...h }) });
}
function er({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  ...i
}) {
  const h = g(
    { size: e, color: t, foreground: a, background: l, borderColor: n, variant: o, className: u, style: c },
    { classPrefix: "textarea", colorVar: "--input-color" }
  );
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r("textarea", { id: m, "data-theme": s, className: v("textarea", h.className), style: h.style, ...i }) });
}
function rr({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  options: i,
  children: h,
  ...d
}) {
  const f = g(
    { size: e, color: t, foreground: a, background: l, borderColor: n, variant: o, className: u, style: c },
    { classPrefix: "select", colorVar: "--input-color" }
  );
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y("select", { id: m, "data-theme": s, className: v("select", f.className), style: f.style, ...d, children: [
    i == null ? void 0 : i.map((N) => /* @__PURE__ */ r("option", { value: N.value, disabled: N.disabled, children: N.label }, N.value)),
    h
  ] }) });
}
function ar({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  label: i,
  ...h
}) {
  const d = g(
    { size: e, color: t, foreground: a, background: l, borderColor: n, variant: o, className: u, style: c },
    { classPrefix: "checkbox", colorVar: "--input-color" }
  ), f = /* @__PURE__ */ r("input", { id: m, type: "checkbox", "data-theme": s, className: v("checkbox", d.className), style: d.style, ...h });
  return i ? /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y("label", { className: "me-wi-check-label", children: [
    f,
    i
  ] }) }) : /* @__PURE__ */ r(b, { children: f });
}
function tr({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  label: i,
  ...h
}) {
  const d = g(
    { size: e, color: t, foreground: a, background: l, borderColor: n, variant: o, className: u, style: c },
    { classPrefix: "radio", colorVar: "--input-color" }
  ), f = /* @__PURE__ */ r("input", { id: m, type: "radio", "data-theme": s, className: v("radio", d.className), style: d.style, ...h });
  return i ? /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y("label", { className: "me-wi-check-label", children: [
    f,
    i
  ] }) }) : /* @__PURE__ */ r(b, { children: f });
}
function lr({
  size: e,
  color: t = "primary",
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  ...i
}) {
  const h = g({ size: e, color: t, className: u, style: c }, { classPrefix: "range", colorVar: "--range-color" });
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r("input", { id: m, type: "range", "data-theme": s, className: v("range", h.className), style: { ...h.style, background: l }, ...i }) });
}
const oe = /* @__PURE__ */ new Set([
  "primary",
  "secondary",
  "accent",
  "tertiary",
  "neutral",
  "info",
  "success",
  "warning",
  "error",
  "base-content"
]);
function sr({
  value: e = 0,
  max: t = 5,
  onChange: a,
  half: l,
  mask: n = "star-2",
  readOnly: s,
  clearable: o,
  size: u = "m",
  color: c = "primary",
  foreground: m,
  background: i,
  borderColor: h,
  theme: d,
  className: f,
  style: N,
  id: p
}) {
  const k = p ?? "me-wi-rating", w = l ? t * 2 : t, P = oe.has(c), M = P ? `bg-${c}` : "", I = P ? void 0 : R(c);
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y(
    "div",
    {
      id: p,
      "data-theme": d,
      role: "radiogroup",
      "aria-label": "Rating",
      className: v("rating", "me-wi-rating", f, V("rating", u), l && "rating-half"),
      style: {
        "--me-wi-color": R(c),
        color: m,
        background: i,
        borderColor: h,
        ...N
      },
      children: [
        o ? /* @__PURE__ */ r(
          "input",
          {
            type: "radio",
            name: k,
            className: "rating-hidden",
            checked: e === 0,
            disabled: s,
            onChange: () => a == null ? void 0 : a(0),
            "aria-label": "No rating"
          }
        ) : null,
        Array.from({ length: w }).map((T, $) => {
          const x = l ? ($ + 1) / 2 : $ + 1, z = x === e;
          return /* @__PURE__ */ r(
            "input",
            {
              type: "radio",
              name: k,
              className: v("mask", `mask-${n}`, M, l && ($ % 2 === 0 ? "mask-half-1" : "mask-half-2")),
              style: { backgroundColor: I },
              checked: z,
              disabled: s,
              onChange: () => a == null ? void 0 : a(x),
              "aria-label": `${x}`,
              "aria-checked": z
            },
            $
          );
        })
      ]
    }
  ) });
}
function nr({
  label: e,
  helper: t,
  error: a,
  required: l,
  size: n,
  color: s,
  theme: o,
  className: u,
  style: c,
  id: m,
  children: i
}) {
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y("div", { "data-theme": o, className: v("fieldset", "me-wi-field", u), style: c, children: [
    e ? /* @__PURE__ */ y("label", { className: "fieldset-legend", htmlFor: m, children: [
      e,
      l ? /* @__PURE__ */ r("span", { "aria-hidden": "true", children: " *" }) : null
    ] }) : null,
    i,
    a ? /* @__PURE__ */ r("p", { className: "me-wi-field-error", role: "alert", children: a }) : t ? /* @__PURE__ */ r("p", { className: "me-wi-field-helper", children: t }) : null
  ] }) });
}
function ir({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  children: i,
  ...h
}) {
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r("label", { id: m, "data-theme": s, className: v("label", u), style: { color: a ?? R(t), ...c }, ...h, children: i }) });
}
function cr({
  legend: e,
  size: t,
  color: a,
  theme: l,
  className: n,
  style: s,
  id: o,
  children: u,
  ...c
}) {
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ y("fieldset", { id: o, "data-theme": l, className: v("fieldset", n), style: s, ...c, children: [
    e ? /* @__PURE__ */ r("legend", { className: "fieldset-legend", children: e }) : null,
    u
  ] }) });
}
function or({
  size: e,
  color: t,
  foreground: a,
  background: l,
  borderColor: n,
  theme: s,
  variant: o,
  className: u,
  style: c,
  id: m,
  ...i
}) {
  const h = g(
    { size: e, color: t, foreground: a, background: l, borderColor: n, variant: o, className: u, style: c },
    { classPrefix: "file-input", colorVar: "--input-color" }
  );
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r("input", { id: m, type: "file", "data-theme": s, className: v("file-input", h.className), style: h.style, ...i }) });
}
function dr({
  size: e,
  color: t,
  theme: a,
  className: l,
  style: n,
  id: s,
  ...o
}) {
  return /* @__PURE__ */ r(b, { children: /* @__PURE__ */ r("input", { id: s, type: "color", "data-theme": a, className: v("input me-wi-color-input", l, V("input", e)), style: n, ...o }) });
}
export {
  Qe as Accordion,
  Ze as Alert,
  ge as Avatar,
  ke as AvatarGroup,
  pe as Badge,
  Ee as BottomNav,
  Fe as Breadcrumbs,
  A as Button,
  me as ButtonGroup,
  we as Card,
  Ae as Carousel,
  je as CarouselItem,
  Le as ChatBubble,
  ar as Checkbox,
  Ye as Collapse,
  dr as ColorInput,
  Ue as Divider,
  He as Drawer,
  fe as Dropdown,
  nr as Field,
  cr as Fieldset,
  or as FileInput,
  qe as Footer,
  Ge as Hero,
  Me as Indicator,
  Ce as Input,
  he as Join,
  Pe as Kbd,
  ir as Label,
  Ne as Link,
  Te as List,
  C as Loading,
  _e as Menu,
  Be as MenuItem,
  Xe as Modal,
  Oe as Navbar,
  De as Pagination,
  Ve as Progress,
  Se as RadialProgress,
  tr as Radio,
  lr as Range,
  sr as Rating,
  rr as Select,
  ze as Skeleton,
  Ie as Spinner,
  xe as Stat,
  We as Steps,
  ve as Swap,
  $e as Table,
  Ke as Tabs,
  ye as Tag,
  er as Textarea,
  be as ThemeController,
  Je as Toast,
  J as Toggle,
  Re as Tooltip,
  v as cn,
  G as resolveColor,
  B as resolveSize,
  g as resolveStyles,
  V as sizeClass
};
