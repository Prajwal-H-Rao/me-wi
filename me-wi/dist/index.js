import { jsx as a, Fragment as f, jsxs as N } from "react/jsx-runtime";
import { useState as E, useEffect as R } from "react";
function b(...e) {
  return e.filter(Boolean).join(" ");
}
const _ = { s: "sm", m: "md", l: "lg" };
function A(e) {
  return typeof e == "number" ? `${e}px` : e;
}
function F(e, t = "m") {
  const r = e ?? t, l = _[r];
  if (l) return { suffix: l, custom: !1, style: {} };
  const n = A(r);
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
function V(e, t, r = "m") {
  const l = F(t, r);
  return l.suffix ? `${e}-${l.suffix}` : "";
}
const O = /* @__PURE__ */ new Set([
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
]), W = /* @__PURE__ */ new Set(["tertiary"]);
function D(e, t, r, l) {
  if (!e) return { className: "", style: {}, custom: !1 };
  if (O.has(e)) {
    const s = `--color-${e}`, i = { [r]: `var(${s})`, "--me-wi-color": `var(${s})` };
    return l && !e.startsWith("base") && (i[l] = `var(${s}-content)`), { className: `${t}-${e}`, style: i, custom: !1 };
  }
  if (W.has(e)) {
    const s = { [r]: `var(--color-${e})` };
    return l && (s[l] = `var(--color-${e}-content)`), { className: `${t}-${e}`, style: s, custom: !1 };
  }
  const n = { [r]: e, "--me-wi-color": e };
  return l && (n[l] = "var(--me-wi-foreground, inherit)"), { className: "", style: n, custom: !0 };
}
function q(e) {
  const t = {};
  return e.color && (t["--me-wi-color"] = e.color), e.foreground && (t["--me-wi-foreground"] = e.foreground), e.background && (t["--me-wi-background"] = e.background), e.borderColor && (t["--me-wi-border-color"] = e.borderColor), t;
}
function w(e, t) {
  const { size: r, color: l, foreground: n, background: s, borderColor: i, style: o, className: d, variant: m } = e, c = t.classPrefix, h = t.sizePrefix ?? c, u = t.defaultSize ?? "m", v = F(r, u), p = V(h, r, u), y = D(l, c, t.colorVar, t.contentVar), g = G(c, m), k = {
    ...v.style,
    ...y.style,
    ...q({ foreground: n, background: s, borderColor: i }),
    ...H(c, { foreground: n, background: s, borderColor: i }),
    ...o
  };
  return {
    className: b(p, y.className, g, d),
    style: k
  };
}
function G(e, t) {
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
function H(e, t) {
  const r = {};
  return t.foreground && (r["--me-wi-foreground"] = t.foreground, e === "btn" && (r["--btn-fg"] = t.foreground), e === "badge" && (r["--badge-fg"] = t.foreground)), t.background && (r["--me-wi-background"] = t.background, e === "btn" && (r["--btn-bg"] = t.background), e === "badge" && (r["--badge-bg"] = t.background)), t.borderColor && (r["--me-wi-border-color"] = t.borderColor, e === "btn" && (r["--btn-border"] = t.borderColor)), r;
}
function B({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  block: c,
  square: h,
  circle: u,
  wide: v,
  children: p,
  type: y = "button",
  ...g
}) {
  const k = w(
    { size: e, color: t, foreground: r, background: l, borderColor: n, variant: i, className: o, style: d },
    { classPrefix: "btn", colorVar: "--btn-color", contentVar: "--btn-fg" }
  );
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a(
    "button",
    {
      id: m,
      type: y,
      "data-theme": s,
      className: b(
        "btn",
        k.className,
        c && "btn-block",
        h && "btn-square",
        u && "btn-circle",
        v && "btn-wide"
      ),
      style: k.style,
      ...g,
      children: p
    }
  ) });
}
function ie({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  orientation: c = "horizontal",
  children: h,
  ...u
}) {
  const v = w({ size: e, color: t, foreground: r, background: l, borderColor: n, variant: i, className: o, style: d }, { classPrefix: "join", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a(
    "div",
    {
      id: m,
      role: "group",
      "data-theme": s,
      className: b("join", v.className, o, c === "vertical" && "join-vertical"),
      style: v.style,
      ...u,
      children: h
    }
  ) });
}
function oe({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  orientation: c = "horizontal",
  children: h,
  ...u
}) {
  const v = w({ size: e, color: t, foreground: r, background: l, borderColor: n, variant: i, className: o, style: d }, { classPrefix: "join", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a(
    "div",
    {
      id: m,
      "data-theme": s,
      className: b("join", v.className, o, c === "vertical" && "join-vertical"),
      style: v.style,
      ...u,
      children: h
    }
  ) });
}
function de({
  trigger: e,
  children: t,
  open: r,
  position: l = "bottom",
  align: n,
  hover: s,
  size: i,
  color: o,
  foreground: d,
  background: m,
  borderColor: c,
  theme: h,
  className: u,
  style: v,
  id: p
}) {
  const y = w({ size: i, color: o, foreground: d, background: m, borderColor: c, variant: void 0, className: void 0, style: v }, { classPrefix: "dropdown", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N(
    "details",
    {
      id: p,
      "data-theme": h,
      className: b("dropdown", y.className, u, `dropdown-${l}`, n && `dropdown-${n}`, s && "dropdown-hover", r && "dropdown-open"),
      open: r,
      style: y.style,
      children: [
        /* @__PURE__ */ a("summary", { className: "dropdown-trigger", style: { listStyle: "none" }, children: e }),
        /* @__PURE__ */ a("div", { className: "dropdown-content", style: { background: m }, children: t })
      ]
    }
  ) });
}
function ue({
  on: e,
  off: t,
  active: r = !1,
  onChange: l,
  animation: n = "none",
  size: s,
  color: i,
  foreground: o,
  background: d,
  borderColor: m,
  theme: c,
  className: h,
  style: u,
  id: v
}) {
  const p = w({ size: s, color: i, foreground: o, background: d, borderColor: m, variant: void 0, className: void 0, style: u }, { classPrefix: "swap", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N("label", { id: v, "data-theme": c, className: b("swap", p.className, h, n === "rotate" && "swap-rotate", n === "flip" && "swap-flip", r && "swap-active"), style: p.style, children: [
    /* @__PURE__ */ a("input", { type: "checkbox", checked: r, onChange: (y) => l == null ? void 0 : l(y.target.checked), "aria-hidden": "true" }),
    /* @__PURE__ */ a("span", { className: "swap-on", children: e }),
    /* @__PURE__ */ a("span", { className: "swap-off", children: t })
  ] }) });
}
function X({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  label: c,
  ...h
}) {
  const u = w(
    { size: e, color: t, foreground: r, background: l, borderColor: n, variant: i, className: o, style: d },
    { classPrefix: "toggle", colorVar: "--input-color" }
  ), v = /* @__PURE__ */ a("input", { id: m, type: "checkbox", role: "switch", "data-theme": s, className: b("toggle", u.className), style: u.style, ...h });
  return c ? /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N("label", { className: "me-wi-check-label", children: [
    v,
    c
  ] }) }) : /* @__PURE__ */ a(f, { children: v });
}
function me({
  theme: e,
  offTheme: t = "me-wi-light",
  onTheme: r = "me-wi-dark",
  onChange: l,
  label: n,
  size: s,
  color: i,
  foreground: o,
  background: d,
  borderColor: m,
  variant: c,
  className: h,
  style: u,
  id: v
}) {
  return /* @__PURE__ */ a(
    X,
    {
      id: v,
      size: s,
      color: i,
      foreground: o,
      background: d,
      borderColor: m,
      theme: e,
      variant: c,
      className: h,
      style: u,
      label: n,
      checked: e === r,
      onChange: (y) => l == null ? void 0 : l(y.target.checked ? r : t),
      "aria-label": n ?? "Toggle theme"
    }
  );
}
function he({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  hover: c = !0,
  children: h,
  ...u
}) {
  const v = w(
    { size: e, color: t, foreground: r, background: l, borderColor: n, variant: i, className: o, style: d },
    { classPrefix: "link", colorVar: "--me-wi-color" }
  );
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a("a", { id: m, "data-theme": s, className: b("link", c && "link-hover", v.className), style: v.style, ...u, children: h }) });
}
function ve({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  children: c,
  ...h
}) {
  const u = w(
    { size: e, color: t, foreground: r, background: l, borderColor: n, variant: i, className: o, style: d },
    { classPrefix: "badge", colorVar: "--badge-color", contentVar: "--badge-fg" }
  );
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a("span", { id: m, "data-theme": s, className: b("badge", u.className), style: u.style, ...h, children: c }) });
}
function be({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  onRemove: c,
  children: h,
  ...u
}) {
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N(
    "span",
    {
      id: m,
      "data-theme": s,
      className: b("badge", "me-wi-tag", o, V("badge", e), i && `badge-${i}`),
      style: { color: r, background: l, borderColor: n, "--me-wi-color": t, ...d },
      ...u,
      children: [
        h,
        c ? /* @__PURE__ */ a("button", { type: "button", "aria-label": "Remove", className: "me-wi-tag-remove", onClick: c, children: "x" }) : null
      ]
    }
  ) });
}
function fe({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  bordered: c,
  shadowed: h,
  title: u,
  actions: v,
  image: p,
  children: y,
  ...g
}) {
  const k = w(
    { size: e, color: t, foreground: r, background: l, borderColor: n, variant: i, className: o, style: d },
    { classPrefix: "card", colorVar: "--me-wi-color", defaultSize: "m" }
  );
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N(
    "div",
    {
      id: m,
      "data-theme": s,
      className: b(
        "card",
        "bg-base-100",
        k.className,
        c && !h && "card-border",
        h && !c && "me-wi-card-shadowed"
      ),
      style: k.style,
      ...g,
      children: [
        p,
        /* @__PURE__ */ N("div", { className: "card-body", children: [
          u ? /* @__PURE__ */ a("h2", { className: "card-title", children: u }) : null,
          y,
          v ? /* @__PURE__ */ a("div", { className: "card-actions", children: v }) : null
        ] })
      ]
    }
  ) });
}
function pe({
  src: e,
  alt: t = "",
  size: r = "m",
  color: l,
  foreground: n,
  background: s,
  borderColor: i,
  theme: o,
  variant: d,
  className: m,
  style: c,
  id: h,
  shape: u = "circle",
  status: v,
  ring: p,
  children: y,
  ...g
}) {
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a(
    "div",
    {
      id: h,
      "data-theme": o,
      className: b(
        "avatar",
        m,
        V("avatar", r),
        u === "square" && "avatar-square",
        v === "online" && "online",
        v === "offline" && "offline",
        p && "avatar-ring",
        !e && "avatar-placeholder"
      ),
      style: { color: n, "--me-wi-color": l, ...c },
      ...g,
      children: /* @__PURE__ */ a(
        "div",
        {
          className: b(u === "circle" ? "rounded-full" : "rounded", V("w", r)),
          style: { background: s, borderColor: i, "--me-wi-size": J(r) },
          children: e ? /* @__PURE__ */ a("img", { src: e, alt: t }) : /* @__PURE__ */ a("span", { children: y })
        }
      )
    }
  ) });
}
function J(e) {
  return typeof e == "number" ? `${e}px` : { s: "2rem", m: "3rem", l: "4rem" }[e] ?? e;
}
function Ne({
  size: e,
  color: t,
  theme: r,
  className: l,
  style: n,
  id: s,
  children: i,
  ...o
}) {
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a("div", { id: s, "data-theme": r, className: b("avatar-group", l), style: n, ...o, children: i }) });
}
function ye({
  title: e,
  value: t,
  description: r,
  figure: l,
  orientation: n = "horizontal",
  size: s,
  color: i,
  foreground: o,
  background: d,
  borderColor: m,
  theme: c,
  className: h,
  style: u,
  id: v,
  children: p,
  ...y
}) {
  const g = w({ size: s, color: i, foreground: o, background: d, borderColor: m, variant: void 0, className: void 0, style: u }, { classPrefix: "stats", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a(
    "div",
    {
      id: v,
      "data-theme": c,
      className: b("stats", g.className, h, n === "vertical" && "stats-vertical"),
      style: g.style,
      ...y,
      children: /* @__PURE__ */ N("div", { className: "stat", children: [
        l ? /* @__PURE__ */ a("div", { className: "stat-figure", children: l }) : null,
        e ? /* @__PURE__ */ a("div", { className: "stat-title", children: e }) : null,
        t !== void 0 ? /* @__PURE__ */ a("div", { className: "stat-value", children: t }) : null,
        r ? /* @__PURE__ */ a("div", { className: "stat-desc", children: r }) : null,
        p
      ] })
    }
  ) });
}
function we({
  columns: e,
  rows: t,
  zebra: r,
  pinHeader: l,
  caption: n,
  paginated: s,
  pageSize: i = 10,
  page: o,
  onPageChange: d,
  size: m,
  color: c,
  foreground: h,
  background: u,
  borderColor: v,
  theme: p,
  className: y,
  style: g,
  id: k
}) {
  const [P, T] = E(1), S = o ?? P, z = s ? Math.max(1, Math.ceil(t.length / i)) : 1, $ = Math.min(Math.max(1, S), z), x = s ? t.slice(($ - 1) * i, $ * i) : t;
  function M(j) {
    const I = Math.min(Math.max(1, j), z);
    o == null && T(I), d == null || d(I);
  }
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N("div", { "data-theme": p, className: b("overflow-x-auto", y), style: { color: h, background: u, borderColor: v, "--me-wi-color": c, ...g }, children: [
    /* @__PURE__ */ N("table", { id: k, className: b("table", V("table", m), r && "table-zebra", l && "table-pin-rows"), children: [
      n ? /* @__PURE__ */ a("caption", { children: n }) : null,
      /* @__PURE__ */ a("thead", { children: /* @__PURE__ */ a("tr", { children: e.map((j) => /* @__PURE__ */ a("th", { children: j.header }, j.key)) }) }),
      /* @__PURE__ */ a("tbody", { children: x.map((j, I) => /* @__PURE__ */ a("tr", { children: e.map((K) => /* @__PURE__ */ a("td", { children: K.render ? K.render(j, ($ - 1) * i + I) : String(j[K.key] ?? "") }, K.key)) }, ($ - 1) * i + I)) })
    ] }),
    s ? /* @__PURE__ */ N("div", { className: "me-wi-table-pagination", style: { display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 0", justifyContent: "flex-end" }, children: [
      /* @__PURE__ */ N("span", { className: "me-wi-table-page-info", children: [
        "Page ",
        $,
        " of ",
        z
      ] }),
      /* @__PURE__ */ a("button", { type: "button", className: "btn btn-sm", disabled: $ <= 1, onClick: () => M($ - 1), "aria-label": "Previous page", children: "prev" }),
      /* @__PURE__ */ a("button", { type: "button", className: "btn btn-sm", disabled: $ >= z, onClick: () => M($ + 1), "aria-label": "Next page", children: "next" })
    ] }) : null
  ] }) });
}
function ge({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  children: c,
  ...h
}) {
  const u = w({ size: e, color: t, foreground: r, background: l, borderColor: n, variant: i, className: o, style: d }, { classPrefix: "list", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a("ul", { id: m, "data-theme": s, className: b("list", u.className, o), style: u.style, ...h, children: c }) });
}
function ke({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  children: c,
  ...h
}) {
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a("kbd", { id: m, "data-theme": s, className: b("kbd", o, V("kbd", e)), style: { color: r, background: l, borderColor: n, "--me-wi-color": t, ...d }, ...h, children: c }) });
}
function xe({
  value: e,
  max: t = 100,
  size: r,
  color: l = "primary",
  foreground: n,
  background: s,
  borderColor: i,
  theme: o,
  variant: d,
  className: m,
  style: c,
  id: h,
  ...u
}) {
  const v = w(
    { size: r, color: l, background: s, className: m, style: c },
    { classPrefix: "progress", colorVar: "--progress-color", sizePrefix: "progress" }
  );
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a(
    "progress",
    {
      id: h,
      "data-theme": o,
      className: b("progress", v.className),
      style: { ...v.style, background: s, "--me-wi-color": l },
      value: e ?? 0,
      max: t,
      ...u
    }
  ) });
}
function $e({
  value: e,
  size: t,
  color: r = "primary",
  foreground: l,
  background: n,
  borderColor: s,
  theme: i,
  variant: o,
  className: d,
  style: m,
  id: c,
  thickness: h,
  children: u,
  ...v
}) {
  const p = U(t), y = {
    "--value": e,
    "--size": p,
    "--thickness": h ?? `calc(${p} / 10)`,
    color: Z(r),
    background: n,
    borderColor: s,
    ...m
  };
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a("div", { id: c, "data-theme": i, className: b("radial-progress", d), style: y, role: "progressbar", "aria-valuenow": e, ...v, children: u ?? `${Math.round(e)}%` }) });
}
function U(e) {
  return typeof e == "number" ? `${e}px` : { s: "3rem", m: "4rem", l: "5rem" }[e] ?? (e || "4rem");
}
function Z(e) {
  return ["primary", "secondary", "accent", "tertiary", "neutral", "info", "success", "warning", "error"].includes(e) ? `var(--color-${e})` : e;
}
function Q({
  size: e,
  color: t,
  foreground: r,
  theme: l,
  className: n,
  style: s,
  id: i,
  kind: o = "spinner",
  ...d
}) {
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a(
    "span",
    {
      id: i,
      "data-theme": l,
      className: b("loading", `loading-${o}`, n, V("loading", e)),
      style: { color: Y(t), "--me-wi-color": t, ...s },
      role: "status",
      "aria-label": "Loading",
      ...d
    }
  ) });
}
function Y(e) {
  return e ? ["primary", "secondary", "accent", "tertiary", "neutral", "info", "success", "warning", "error"].includes(e) ? `var(--color-${e})` : e : void 0;
}
function Pe(e) {
  return /* @__PURE__ */ a(Q, { kind: "spinner", ...e });
}
function Ve({
  size: e,
  color: t,
  background: r,
  theme: l,
  className: n,
  style: s,
  id: i,
  width: o,
  height: d,
  circle: m,
  ...c
}) {
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a(
    "div",
    {
      id: i,
      "data-theme": l,
      className: b("skeleton", n, m && "rounded-full"),
      style: { width: o, height: d, background: r, ...s },
      "aria-hidden": "true",
      ...c
    }
  ) });
}
function Te({
  item: e,
  position: t = "top-end",
  size: r,
  color: l,
  theme: n,
  className: s,
  style: i,
  id: o,
  children: d,
  ...m
}) {
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N("div", { id: o, "data-theme": n, className: b("indicator", s), style: i, ...m, children: [
    /* @__PURE__ */ a("span", { className: b("indicator-item", `indicator-${t}`), children: e }),
    d
  ] }) });
}
function Se({
  content: e,
  position: t = "top",
  open: r,
  size: l,
  color: n = "neutral",
  theme: s,
  className: i,
  style: o,
  id: d,
  children: m,
  ...c
}) {
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N(
    "div",
    {
      id: d,
      "data-theme": s,
      className: b("tooltip", i, `tooltip-${t}`, r && "tooltip-open", `tooltip-${n}`),
      "data-tip": typeof e == "string" ? e : void 0,
      style: o,
      ...c,
      children: [
        typeof e == "string" ? null : /* @__PURE__ */ a("span", { className: "tooltip-content", children: e }),
        m
      ]
    }
  ) });
}
function ze({ className: e, children: t, ...r }) {
  return /* @__PURE__ */ a("div", { className: b("carousel-item", e), ...r, children: t });
}
function je({
  snap: e = "start",
  vertical: t,
  size: r,
  color: l,
  foreground: n,
  background: s,
  borderColor: i,
  theme: o,
  className: d,
  style: m,
  id: c,
  children: h,
  ...u
}) {
  const v = w({ size: r, color: l, foreground: n, background: s, borderColor: i, variant: void 0, className: void 0, style: m }, { classPrefix: "carousel", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a("div", { id: c, "data-theme": o, className: b("carousel", v.className, d, `carousel-${e}`, t && "carousel-vertical"), style: v.style, ...u, children: h }) });
}
function Le({
  side: e = "start",
  author: t,
  avatar: r,
  time: l,
  size: n,
  color: s,
  theme: i,
  className: o,
  style: d,
  id: m,
  children: c,
  ...h
}) {
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N("div", { id: m, "data-theme": i, className: b("chat", `chat-${e}`, o), style: d, ...h, children: [
    r ? /* @__PURE__ */ a("div", { className: "chat-image", children: r }) : null,
    t ? /* @__PURE__ */ a("div", { className: "chat-header", children: t }) : null,
    /* @__PURE__ */ a("div", { className: b("chat-bubble", s && `chat-bubble-${s}`), children: c }),
    l ? /* @__PURE__ */ a("div", { className: "chat-footer", children: l }) : null
  ] }) });
}
function Me({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  start: c,
  center: h,
  end: u,
  sticky: v,
  responsive: p,
  children: y,
  ...g
}) {
  const k = {
    ...e != null ? { "--me-wi-size": C(e) } : {},
    color: r,
    background: l,
    borderColor: n,
    "--me-wi-color": t,
    ...d
  };
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N(
    "nav",
    {
      id: m,
      "data-theme": s,
      className: b("navbar", "me-wi-navbar", o, v && "me-wi-navbar-sticky", p && "me-wi-navbar-responsive"),
      style: k,
      ...g,
      children: [
        /* @__PURE__ */ a("div", { className: "navbar-start", children: c }),
        h ? /* @__PURE__ */ a("div", { className: "navbar-center", children: h }) : null,
        /* @__PURE__ */ a("div", { className: "navbar-end", children: u }),
        y
      ]
    }
  ) });
}
function C(e) {
  return typeof e == "number" ? `${e}px` : { s: "0.5rem", m: "1rem", l: "1.5rem" }[e] ?? e;
}
function Ie({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  orientation: c = "vertical",
  mobileOrientation: h,
  title: u,
  children: v,
  ...p
}) {
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N(
    "ul",
    {
      id: m,
      "data-theme": s,
      className: b(
        "menu",
        "me-wi-menu",
        o,
        V("menu", e),
        c === "horizontal" && "menu-horizontal",
        h && `me-wi-menu-mobile-${h}`
      ),
      style: { color: r, background: l, borderColor: n, "--me-wi-color": t, ...d },
      ...p,
      children: [
        u ? /* @__PURE__ */ a("li", { className: "menu-title", children: u }) : null,
        v
      ]
    }
  ) });
}
function Be({
  active: e,
  disabled: t,
  size: r,
  color: l,
  foreground: n,
  background: s,
  borderColor: i,
  theme: o,
  variant: d,
  className: m,
  style: c,
  id: h,
  children: u,
  ...v
}) {
  const p = w(
    { size: r, color: l, foreground: n, background: s, borderColor: i, variant: d, className: m, style: c },
    { classPrefix: "menu", colorVar: "--me-wi-color" }
  );
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a(
    "li",
    {
      id: h,
      "data-theme": o,
      className: b(m, e && "menu-active me-wi-menu-active", t && "menu-disabled me-wi-menu-disabled", p.className),
      style: p.style,
      ...v,
      children: u
    }
  ) });
}
function Ke({
  items: e,
  value: t,
  onChange: r,
  size: l,
  color: n,
  foreground: s,
  background: i,
  borderColor: o,
  theme: d,
  variant: m,
  className: c,
  style: h,
  id: u,
  tabsVariant: v = "border",
  showPanel: p = !0,
  mobile: y = "tabs",
  desktop: g = "tabs"
}) {
  var $;
  const k = t ?? (($ = e[0]) == null ? void 0 : $.value), P = e.find((x) => x.value === k), T = { color: s, background: i, borderColor: o, "--me-wi-color": n, ...h }, S = /* @__PURE__ */ a("div", { role: "tablist", className: b("tabs", V("tabs", l), `tabs-${v}`, "me-wi-tabs-bar"), children: e.map((x) => /* @__PURE__ */ a(
    "button",
    {
      role: "tab",
      type: "button",
      "aria-selected": x.value === k,
      disabled: x.disabled,
      className: b("tab", x.value === k && "tab-active"),
      onClick: () => r == null ? void 0 : r(x.value),
      children: x.label
    },
    x.value
  )) }), z = /* @__PURE__ */ a("nav", { className: b("dock", "me-wi-tabs-bottom-nav"), "aria-label": "Tabs", children: e.map((x) => /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      className: b(x.value === k && "active"),
      disabled: x.disabled,
      "aria-current": x.value === k ? "page" : void 0,
      onClick: () => r == null ? void 0 : r(x.value),
      children: x.label
    },
    x.value
  )) });
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N(
    "div",
    {
      id: u,
      "data-theme": d,
      className: b("me-wi-tabs", c, `me-wi-tabs-mobile-${y}`, `me-wi-tabs-desktop-${g}`),
      style: T,
      children: [
        S,
        y === "bottom" ? z : null,
        p && (P != null && P.content) ? /* @__PURE__ */ a("div", { role: "tabpanel", className: "me-wi-tab-panel", children: P.content }) : null
      ]
    }
  ) });
}
function Ee({
  items: e,
  value: t,
  onChange: r,
  size: l = "m",
  color: n,
  foreground: s,
  background: i,
  borderColor: o,
  theme: d,
  className: m,
  style: c,
  id: h,
  mobileOnly: u
}) {
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a(
    "nav",
    {
      id: h,
      "data-theme": d,
      className: b("dock", "me-wi-bottom-nav", m, V("dock", l), u && "me-wi-bottom-nav-mobile-only"),
      style: { color: s, background: i, borderColor: o, "--me-wi-color": n, ...c },
      children: e.map((v) => /* @__PURE__ */ N(
        "button",
        {
          type: "button",
          className: b(v.value === t && "active", v.disabled && "disabled"),
          disabled: v.disabled,
          "aria-current": v.value === t ? "page" : void 0,
          onClick: () => r == null ? void 0 : r(v.value),
          children: [
            v.icon,
            v.label ? /* @__PURE__ */ a("span", { className: "btm-nav-label", children: v.label }) : null
          ]
        },
        v.value
      ))
    }
  ) });
}
function Fe({
  items: e,
  separator: t,
  size: r,
  color: l,
  foreground: n,
  background: s,
  borderColor: i,
  theme: o,
  className: d,
  style: m,
  id: c
}) {
  const h = w({ size: r, color: l, foreground: n, background: s, borderColor: i, variant: void 0, className: void 0, style: m }, { classPrefix: "breadcrumbs", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a("nav", { id: c, "data-theme": o, "aria-label": "Breadcrumb", className: b("breadcrumbs", h.className, d), style: h.style, children: /* @__PURE__ */ a("ul", { children: e.map((u, v) => /* @__PURE__ */ N("li", { "aria-current": u.current ? "page" : void 0, children: [
    u.href && !u.current ? /* @__PURE__ */ a("a", { href: u.href, children: u.label }) : u.label,
    t ? /* @__PURE__ */ a("span", { "aria-hidden": "true", className: "me-wi-breadcrumb-sep", children: t }) : null
  ] }, v)) }) }) });
}
function Re({
  page: e,
  total: t,
  onChange: r,
  siblings: l = 1,
  size: n = "s",
  color: s,
  theme: i,
  className: o,
  id: d
}) {
  const m = ee(e, t, l);
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a("nav", { id: d, "data-theme": i, "aria-label": "Pagination", className: o, children: /* @__PURE__ */ N("div", { className: "join", children: [
    /* @__PURE__ */ a(B, { size: n, color: s, variant: "outline", disabled: e <= 1, onClick: () => r == null ? void 0 : r(e - 1), "aria-label": "Previous", children: "prev" }),
    m.map(
      (c, h) => c === "..." ? /* @__PURE__ */ a(B, { size: n, variant: "ghost", disabled: !0, "aria-hidden": "true", children: "..." }, `gap-${h}`) : /* @__PURE__ */ a(
        B,
        {
          size: n,
          color: s,
          variant: c === e ? "solid" : "outline",
          "aria-current": c === e ? "page" : void 0,
          onClick: () => r == null ? void 0 : r(c),
          children: c
        },
        c
      )
    ),
    /* @__PURE__ */ a(B, { size: n, color: s, variant: "outline", disabled: e >= t, onClick: () => r == null ? void 0 : r(e + 1), "aria-label": "Next", children: "next" })
  ] }) }) });
}
function ee(e, t, r) {
  const l = [], n = Math.max(1, e - r), s = Math.min(t, e + r);
  n > 1 && l.push(1), n > 2 && l.push("...");
  for (let i = n; i <= s; i++) l.push(i);
  return s < t - 1 && l.push("..."), s < t && l.push(t), l;
}
const ae = /* @__PURE__ */ new Set([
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
function L(e) {
  if (e)
    return ae.has(e) ? `var(--color-${e})` : e;
}
const re = /* @__PURE__ */ new Set([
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
function _e({
  items: e,
  orientation: t = "horizontal",
  color: r = "primary",
  foreground: l,
  background: n,
  borderColor: s,
  theme: i,
  className: o,
  style: d,
  id: m
}) {
  const c = re.has(r), h = c ? `step-${r}` : "";
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a(
    "ul",
    {
      id: m,
      "data-theme": i,
      className: b("steps", o, t === "vertical" && "steps-vertical"),
      style: { color: l, background: n, borderColor: s, "--me-wi-color": L(r), "--step-bg": c ? void 0 : L(r), ...d },
      children: e.map((u, v) => /* @__PURE__ */ a(
        "li",
        {
          className: b("step", (u.done || u.active) && h, u.active && "me-wi-step-active"),
          "data-content": u.active ? "●" : void 0,
          children: u.label
        },
        v
      ))
    }
  ) });
}
function Ae({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  className: i,
  style: o,
  id: d,
  center: m,
  children: c,
  ...h
}) {
  const u = w({ size: e, color: t, foreground: r, background: l, borderColor: n, variant: void 0, className: void 0, style: o }, { classPrefix: "footer", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a(
    "footer",
    {
      id: d,
      "data-theme": s,
      className: b("footer", "me-wi-footer", u.className, i, m && "footer-center"),
      style: u.style,
      ...h,
      children: c
    }
  ) });
}
function Oe({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  title: c,
  subtitle: h,
  actions: u,
  align: v = "start",
  heroBackground: p,
  children: y,
  ...g
}) {
  const k = l ?? p;
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a(
    "div",
    {
      id: m,
      "data-theme": s,
      className: b("hero", o, `hero-${v}`),
      style: {
        background: k,
        color: r,
        "--me-wi-size": te(e),
        ...d
      },
      ...g,
      children: /* @__PURE__ */ a("div", { className: "hero-content", children: /* @__PURE__ */ N("div", { className: "hero-inner", children: [
        c ? /* @__PURE__ */ a("h1", { className: "hero-title", children: c }) : null,
        h ? /* @__PURE__ */ a("p", { className: "hero-subtitle", children: h }) : null,
        y,
        u ? /* @__PURE__ */ a("div", { className: "hero-actions", children: u }) : null
      ] }) })
    }
  ) });
}
function te(e) {
  return e == null ? void 0 : typeof e == "number" ? `${e}px` : { s: "0.5rem", m: "1rem", l: "1.5rem" }[e] ?? e;
}
function We({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  orientation: c = "horizontal",
  placement: h,
  children: u,
  ...v
}) {
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a(
    "div",
    {
      id: m,
      role: "separator",
      "data-theme": s,
      className: b(
        "divider",
        o,
        c === "vertical" && "divider-horizontal",
        h === "start" && "divider-start",
        h === "end" && "divider-end"
      ),
      style: { color: r, borderColor: n ?? L(t), ...d },
      ...v,
      children: u
    }
  ) });
}
function De({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  className: i,
  style: o,
  open: d = !1,
  onClose: m,
  side: c,
  sidePosition: h = "left",
  responsive: u,
  children: v
}) {
  const p = w(
    { size: e, color: t, foreground: r, background: l, borderColor: n, variant: void 0, className: void 0, style: o },
    { classPrefix: "drawer", colorVar: "--me-wi-color" }
  );
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N(
    "div",
    {
      "data-theme": s,
      className: b(
        "drawer",
        "me-wi-drawer",
        i,
        h === "right" && "drawer-end",
        d && "drawer-open me-wi-drawer-open",
        u && "me-wi-drawer-responsive"
      ),
      style: p.style,
      "aria-hidden": !d,
      children: [
        /* @__PURE__ */ a("div", { className: "drawer-content", children: v }),
        d ? /* @__PURE__ */ N("div", { className: "drawer-side me-wi-drawer-side", style: { background: l ?? "var(--color-base-100)", borderColor: n, visibility: "visible", opacity: 1, translate: "0", transform: "none", pointerEvents: "auto", zIndex: 50 }, children: [
          /* @__PURE__ */ a("button", { type: "button", "aria-label": "Close drawer", className: "drawer-overlay", onClick: m }),
          /* @__PURE__ */ N("div", { className: "me-wi-drawer-panel", children: [
            /* @__PURE__ */ a("button", { type: "button", className: "me-wi-drawer-close btn btn-sm btn-ghost", "aria-label": "Close drawer", onClick: m, children: "x" }),
            c
          ] })
        ] }) : null
      ]
    }
  ) });
}
function qe({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  className: i,
  style: o,
  id: d,
  open: m = !1,
  onClose: c,
  title: h,
  actions: u,
  hideBackdrop: v,
  showClose: p = !0,
  children: y
}) {
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N(
    "div",
    {
      id: d,
      "data-theme": s,
      className: b("modal", i, m && "modal-open"),
      style: { color: r, "--me-wi-size": le(e), ...o },
      role: "dialog",
      "aria-modal": "true",
      "aria-hidden": !m,
      children: [
        /* @__PURE__ */ N("div", { className: "modal-box", style: { background: l ?? L(t), borderColor: n }, children: [
          p ? /* @__PURE__ */ a(
            B,
            {
              size: "s",
              variant: "ghost",
              className: "modal-close",
              "aria-label": "Close",
              onClick: c,
              children: "x"
            }
          ) : null,
          h ? /* @__PURE__ */ a("h3", { className: "modal-title", children: h }) : null,
          y,
          u ? /* @__PURE__ */ a("div", { className: "modal-action", children: u }) : null
        ] }),
        v ? null : /* @__PURE__ */ a("button", { type: "button", className: "modal-backdrop", "aria-label": "Close", onClick: c, children: /* @__PURE__ */ a("span", { "aria-hidden": "true" }) })
      ]
    }
  ) });
}
function le(e) {
  return e == null ? void 0 : typeof e == "number" ? `${e}px` : { s: "16rem", m: "24rem", l: "32rem" }[e] ?? e;
}
function Ge({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  vertical: c = "bottom",
  horizontal: h = "end",
  open: u = !0,
  duration: v = 5e3,
  onClose: p,
  children: y,
  ...g
}) {
  const [k, P] = E(!1);
  R(() => {
    if (!u) {
      P(!1);
      return;
    }
    if (v <= 0) return;
    const S = setTimeout(() => {
      P(!0), p == null || p();
    }, v);
    return () => clearTimeout(S);
  }, [u, v, p]);
  const T = () => {
    P(!0), p == null || p();
  };
  return !u || k ? null : /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N(
    "div",
    {
      id: m,
      "data-theme": s,
      className: b("toast", "me-wi-toast", o, `toast-${c}`, `toast-${h}`),
      style: {
        color: r,
        background: l ?? "color-mix(in srgb, var(--color-base-100) 82%, transparent)",
        borderColor: n,
        "--me-wi-color": t,
        zIndex: 9999,
        ...d
      },
      ...g,
      children: [
        p ? /* @__PURE__ */ a("button", { type: "button", "aria-label": "Close", className: "me-wi-toast-close", onClick: T, style: { position: "absolute", top: "0.25rem", right: "0.25rem", background: "none", border: "none", cursor: "pointer", lineHeight: 1 }, children: "x" }) : null,
        y
      ]
    }
  ) });
}
function He({
  size: e,
  color: t = "info",
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  role: c = "alert",
  children: h,
  ...u
}) {
  const v = w(
    { size: e, color: t, foreground: r, background: l, borderColor: n, variant: i, className: o, style: d },
    { classPrefix: "alert", colorVar: "--me-wi-color" }
  );
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a("div", { id: m, role: c, "data-theme": s, className: b("alert", v.className), style: v.style, ...u, children: h }) });
}
function Xe({
  items: e,
  name: t = "me-wi-accordion",
  size: r,
  color: l,
  foreground: n,
  background: s,
  borderColor: i,
  theme: o,
  className: d,
  style: m,
  id: c
}) {
  const h = w({ size: r, color: l, foreground: n, background: s, borderColor: i, variant: void 0, className: void 0, style: m }, { classPrefix: "accordion", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a("div", { id: c, "data-theme": o, className: b("me-wi-accordion", h.className, d), style: h.style, children: e.map((u, v) => /* @__PURE__ */ N("details", { className: "collapse collapse-arrow join-item", open: u.open, name: t, children: [
    /* @__PURE__ */ a("summary", { className: "collapse-title", children: u.title }),
    /* @__PURE__ */ a("div", { className: "collapse-content", children: u.content })
  ] }, v)) }) });
}
function Je({
  title: e,
  children: t,
  open: r,
  arrow: l,
  size: n,
  color: s,
  foreground: i,
  background: o,
  borderColor: d,
  theme: m,
  className: c,
  style: h,
  id: u
}) {
  const v = w({ size: n, color: s, foreground: i, background: o, borderColor: d, variant: void 0, className: void 0, style: h }, { classPrefix: "collapse", colorVar: "--me-wi-color" });
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N("details", { id: u, "data-theme": m, className: b("collapse", v.className, c, l && "collapse-arrow"), open: r, style: v.style, children: [
    /* @__PURE__ */ a("summary", { className: "collapse-title", children: e }),
    /* @__PURE__ */ a("div", { className: "collapse-content", children: t })
  ] }) });
}
function Ue({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  type: c = "text",
  ...h
}) {
  const u = w(
    { size: e, color: t, foreground: r, background: l, borderColor: n, variant: i, className: o, style: d },
    { classPrefix: "input", colorVar: "--input-color" }
  );
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a("input", { id: m, type: c, "data-theme": s, className: b("input", u.className), style: u.style, ...h }) });
}
function Ze({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  ...c
}) {
  const h = w(
    { size: e, color: t, foreground: r, background: l, borderColor: n, variant: i, className: o, style: d },
    { classPrefix: "textarea", colorVar: "--input-color" }
  );
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a("textarea", { id: m, "data-theme": s, className: b("textarea", h.className), style: h.style, ...c }) });
}
function Qe({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  options: c,
  children: h,
  ...u
}) {
  const v = w(
    { size: e, color: t, foreground: r, background: l, borderColor: n, variant: i, className: o, style: d },
    { classPrefix: "select", colorVar: "--input-color" }
  );
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N("select", { id: m, "data-theme": s, className: b("select", v.className), style: v.style, ...u, children: [
    c == null ? void 0 : c.map((p) => /* @__PURE__ */ a("option", { value: p.value, disabled: p.disabled, children: p.label }, p.value)),
    h
  ] }) });
}
function Ye({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  label: c,
  ...h
}) {
  const u = w(
    { size: e, color: t, foreground: r, background: l, borderColor: n, variant: i, className: o, style: d },
    { classPrefix: "checkbox", colorVar: "--input-color" }
  ), v = /* @__PURE__ */ a("input", { id: m, type: "checkbox", "data-theme": s, className: b("checkbox", u.className), style: u.style, ...h });
  return c ? /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N("label", { className: "me-wi-check-label", children: [
    v,
    c
  ] }) }) : /* @__PURE__ */ a(f, { children: v });
}
function Ce({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  label: c,
  ...h
}) {
  const u = w(
    { size: e, color: t, foreground: r, background: l, borderColor: n, variant: i, className: o, style: d },
    { classPrefix: "radio", colorVar: "--input-color" }
  ), v = /* @__PURE__ */ a("input", { id: m, type: "radio", "data-theme": s, className: b("radio", u.className), style: u.style, ...h });
  return c ? /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N("label", { className: "me-wi-check-label", children: [
    v,
    c
  ] }) }) : /* @__PURE__ */ a(f, { children: v });
}
function ea({
  size: e,
  color: t = "primary",
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  ...c
}) {
  const h = w({ size: e, color: t, className: o, style: d }, { classPrefix: "range", colorVar: "--range-color" });
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a("input", { id: m, type: "range", "data-theme": s, className: b("range", h.className), style: { ...h.style, background: l }, ...c }) });
}
const se = /* @__PURE__ */ new Set([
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
function aa({
  value: e = 0,
  max: t = 5,
  onChange: r,
  half: l,
  mask: n = "star-2",
  readOnly: s,
  clearable: i,
  size: o = "m",
  color: d = "primary",
  foreground: m,
  background: c,
  borderColor: h,
  theme: u,
  className: v,
  style: p,
  id: y
}) {
  const g = y ?? "me-wi-rating", k = l ? t * 2 : t, P = se.has(d), T = P ? `bg-${d}` : "", S = P ? void 0 : L(d);
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N(
    "div",
    {
      id: y,
      "data-theme": u,
      role: "radiogroup",
      "aria-label": "Rating",
      className: b("rating", "me-wi-rating", v, V("rating", o), l && "rating-half"),
      style: {
        "--me-wi-color": L(d),
        color: m,
        background: c,
        borderColor: h,
        ...p
      },
      children: [
        i ? /* @__PURE__ */ a(
          "input",
          {
            type: "radio",
            name: g,
            className: "rating-hidden",
            checked: e === 0,
            disabled: s,
            onChange: () => r == null ? void 0 : r(0),
            "aria-label": "No rating"
          }
        ) : null,
        Array.from({ length: k }).map((z, $) => {
          const x = l ? ($ + 1) / 2 : $ + 1, M = x === e;
          return /* @__PURE__ */ a(
            "input",
            {
              type: "radio",
              name: g,
              className: b("mask", `mask-${n}`, T, l && ($ % 2 === 0 ? "mask-half-1" : "mask-half-2")),
              style: { backgroundColor: S },
              checked: M,
              disabled: s,
              onChange: () => r == null ? void 0 : r(x),
              "aria-label": `${x}`,
              "aria-checked": M
            },
            $
          );
        })
      ]
    }
  ) });
}
function ra({
  label: e,
  helper: t,
  error: r,
  required: l,
  size: n,
  color: s,
  theme: i,
  className: o,
  style: d,
  id: m,
  children: c
}) {
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N("div", { "data-theme": i, className: b("fieldset", "me-wi-field", o), style: d, children: [
    e ? /* @__PURE__ */ N("label", { className: "fieldset-legend", htmlFor: m, children: [
      e,
      l ? /* @__PURE__ */ a("span", { "aria-hidden": "true", children: " *" }) : null
    ] }) : null,
    c,
    r ? /* @__PURE__ */ a("p", { className: "me-wi-field-error", role: "alert", children: r }) : t ? /* @__PURE__ */ a("p", { className: "me-wi-field-helper", children: t }) : null
  ] }) });
}
function ta({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  children: c,
  ...h
}) {
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a("label", { id: m, "data-theme": s, className: b("label", o), style: { color: r ?? L(t), ...d }, ...h, children: c }) });
}
function la({
  legend: e,
  size: t,
  color: r,
  theme: l,
  className: n,
  style: s,
  id: i,
  children: o,
  ...d
}) {
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ N("fieldset", { id: i, "data-theme": l, className: b("fieldset", n), style: s, ...d, children: [
    e ? /* @__PURE__ */ a("legend", { className: "fieldset-legend", children: e }) : null,
    o
  ] }) });
}
function sa({
  size: e,
  color: t,
  foreground: r,
  background: l,
  borderColor: n,
  theme: s,
  variant: i,
  className: o,
  style: d,
  id: m,
  ...c
}) {
  const h = w(
    { size: e, color: t, foreground: r, background: l, borderColor: n, variant: i, className: o, style: d },
    { classPrefix: "file-input", colorVar: "--input-color" }
  );
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a("input", { id: m, type: "file", "data-theme": s, className: b("file-input", h.className), style: h.style, ...c }) });
}
function na({
  size: e,
  color: t,
  theme: r,
  className: l,
  style: n,
  id: s,
  ...i
}) {
  return /* @__PURE__ */ a(f, { children: /* @__PURE__ */ a("input", { id: s, type: "color", "data-theme": r, className: b("input me-wi-color-input", l, V("input", e)), style: n, ...i }) });
}
export {
  Xe as Accordion,
  He as Alert,
  pe as Avatar,
  Ne as AvatarGroup,
  ve as Badge,
  Ee as BottomNav,
  Fe as Breadcrumbs,
  B as Button,
  ie as ButtonGroup,
  fe as Card,
  je as Carousel,
  ze as CarouselItem,
  Le as ChatBubble,
  Ye as Checkbox,
  Je as Collapse,
  na as ColorInput,
  We as Divider,
  De as Drawer,
  de as Dropdown,
  ra as Field,
  la as Fieldset,
  sa as FileInput,
  Ae as Footer,
  Oe as Hero,
  Te as Indicator,
  Ue as Input,
  oe as Join,
  ke as Kbd,
  ta as Label,
  he as Link,
  ge as List,
  Q as Loading,
  Ie as Menu,
  Be as MenuItem,
  qe as Modal,
  Me as Navbar,
  Re as Pagination,
  xe as Progress,
  $e as RadialProgress,
  Ce as Radio,
  ea as Range,
  aa as Rating,
  Qe as Select,
  Ve as Skeleton,
  Pe as Spinner,
  ye as Stat,
  _e as Steps,
  ue as Swap,
  we as Table,
  Ke as Tabs,
  be as Tag,
  Ze as Textarea,
  me as ThemeController,
  Ge as Toast,
  X as Toggle,
  Se as Tooltip,
  b as cn,
  D as resolveColor,
  F as resolveSize,
  w as resolveStyles,
  V as sizeClass
};
