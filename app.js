// Fills the page from data.js (written by build_site.py). Everything shown is a stored record;
// nothing here starts a run. Text from the records is written with textContent, never as HTML.
(function () {
  "use strict";
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const SVG = "http://www.w3.org/2000/svg";
  let current = null;       // the policy shown
  let step = 1;             // the agent whose record is shown
  // The page is black: the charts take their inks from the stylesheet's palette, and each system keeps
  // the hue it has in the report, lightened so that it reads on the dark ground.
  const INK = { text: "#e6ecf1", txt: "#c6c6c6", muted: "#979797", faint: "#747474", grid: "rgba(255,255,255,0.08)", band: "rgba(255,255,255,0.10)", data: "#8fbab8", card: "#0b0b0b" };
  const ON_DARK = { "Single-call LLM": "#84c792", "Simple ReAct agent": "#93bbe3", "Simple ReAct agent without the reporting format": "#e69f88",
    "Simple ReAct agent with the reporting format": "#93bbe3", "Customized LLM": "#b9a0ee", "Multi-agent system": "#ebbb4d" };
  const colourOf = (name) => ON_DARK[name] || "#cfd4d4";

  // ---------- small helpers ----------
  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === "class") node.className = v; else if (k === "text") node.textContent = v; else node.setAttribute(k, v);
    }
    for (const c of children) if (c != null) node.append(c);
    return node;
  }
  function svg(tag, attrs, text) {
    const node = document.createElementNS(SVG, tag);
    for (const [k, v] of Object.entries(attrs || {})) node.setAttribute(k, v);
    if (text != null) node.textContent = text;
    return node;
  }
  const minus = (s) => String(s).replace(/-/g, "−");
  const fixed = (x, d) => (x == null || Number.isNaN(x) ? "not reported" : minus(Number(x).toFixed(d)));
  const pText = (p) => (p == null ? "not reported" : p < 0.001 ? "<0.001" : Number(p).toFixed(3));

  function ticks(lo, hi, target) {
    const span = hi - lo, raw = span / target, mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const stepSize = [1, 2, 5, 10].map((m) => m * mag).find((s) => span / s <= target + 1) || 10 * mag;
    const out = [];
    for (let v = Math.ceil(lo / stepSize - 1e-9) * stepSize; v <= hi + 1e-9; v += stepSize) out.push(Math.abs(v) < 1e-12 ? 0 : v);
    return { values: out, digits: stepSize < 0.1 ? 2 : stepSize < 1 ? 1 : 0 };
  }

  const tip = $("tooltip");
  function showTip(evt, lines) {
    tip.replaceChildren(...lines.map((t, i) => el("div", { text: t, style: i === 0 ? "font-weight:600" : "" })));
    tip.hidden = false;
    const pad = 14, w = tip.offsetWidth, h = tip.offsetHeight;
    let x = evt.clientX + pad, y = evt.clientY + pad;
    if (x + w > window.innerWidth - 8) x = evt.clientX - w - pad;
    if (y + h > window.innerHeight - 8) y = evt.clientY - h - pad;
    tip.style.left = x + "px"; tip.style.top = y + "px";
  }
  const hideTip = () => { tip.hidden = true; };
  function hover(node, lines) {
    node.addEventListener("mousemove", (e) => showTip(e, lines));
    node.addEventListener("mouseleave", hideTip);
    node.addEventListener("focus", () => { const r = node.getBoundingClientRect(); showTip({ clientX: r.right, clientY: r.top }, lines); });
    node.addEventListener("blur", hideTip);
  }

  // ---------- the eight agents ----------
  function drawPipeline() {
    $("pipeline").replaceChildren(...S.agents.map((a) => {
      const b = el("button", { class: "agent", type: "button", "aria-pressed": "false", "data-n": a.n },
        el("span", { class: "n", text: a.n }), el("span", { class: "name", text: a.name }),
        el("span", { class: "short", text: a.short }),
        el("span", { class: "tool", text: a.tool === "none" ? "no tool" : a.tool }));
      b.addEventListener("click", () => openAgent(a.n));
      return el("li", {}, b);
    }));
  }
  function openAgent(n) {
    const a = S.agents.find((x) => x.n === n), box = $("agent-detail");
    const already = !box.hidden && box.dataset.n === String(n);
    document.querySelectorAll(".agent").forEach((b) => b.setAttribute("aria-pressed", String(!already && Number(b.dataset.n) === n)));
    if (already) { box.hidden = true; return; }
    const route = current.route === "roster" ? "roster" : "single";
    const jump = el("button", { class: "button ghost", type: "button", text: "See what agent " + n + " recorded in this run" });
    jump.addEventListener("click", () => { selectStep(n); $("step-tabs").scrollIntoView({ behavior: "smooth", block: "center" }); });
    box.dataset.n = String(n);
    box.replaceChildren(
      el("h3", { text: "Agent " + n + ": " + a.name }),
      el("dl", {}, el("dt", { text: "What the agent does" }), el("dd", { text: a.does }),
        el("dt", { text: "What it records" }), el("dd", { text: a.records }),
        el("dt", { text: "R tool" }), el("dd", { text: a.tool === "none" ? "none: the agent decides from the record and the earlier tool output" : a.tool })),
      jump);
    // the public copy of the site carries no instructions
    if (a.prompt) box.append(el("details", {}, el("summary", { text: "Instructions of this agent (" + (route === "roster" ? "route for policies adopted by several countries" : "route for a policy of one country") + ")" }),
      el("pre", { text: a.prompt[route] })));
    box.hidden = false;
  }

  // ---------- policies ----------
  function drawCases() {
    $("cases").replaceChildren(...S.cases.map((c) => {
      const b = el("button", { class: "case", type: "button", role: "tab", "aria-selected": "false", "data-id": c.id, title: c.kind, text: c.name });
      b.addEventListener("click", () => { selectCase(c.id, true); $("explore").scrollIntoView({ block: "start" }); });
      return b;
    }));
    const select = $("policy-select");
    select.replaceChildren(...S.cases.map((c) => el("option", { value: c.id, text: c.name })));
    select.addEventListener("change", () => selectCase(select.value, true));
  }

  function selectCase(id, push) {
    current = S.cases.find((c) => c.id === id) || S.cases[0];
    document.querySelectorAll(".case").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.id === current.id)));
    if (push) { try { history.replaceState(null, "", "#policy-" + current.id.replace(/_/g, "-")); } catch (e) { /* a host may fix the address */ } }
    const d = current.demo, r = current.reference;
    $("policy-select").value = current.id;
    $("panel-title").textContent = current.name;
    $("panel-kind").textContent = current.kind;
    turnGlobeTo(current);
    // the legend of the globe: one treated country or several, and a note where the run compares with countries that adopt later
    $("legend-treated").textContent = d.countries.treated.length === 1 ? "Treated country" : "Treated countries";
    $("legend-note").hidden = !d.design.some((row) => row.label === "Comparison rule" && row.recorded === "not_yet_treated");

    // The panel of the first screen: the question, the main result, the reference beside it, then the policy
    $("question-card").replaceChildren(el("p", { class: "q", text: current.question }));
    $("reference-top").replaceChildren("Reference estimate: " + fixed(r.estimate, 3) + " log points (reference range " + fixed(r.low, 3) + " to " + fixed(r.high, 3) + ")" +
      (r.source.short ? ", adapted to the country panel from " : ", from our own reference analysis."),
      ...(r.source.short ? [el("a", { href: r.source.doi, target: "_blank", rel: "noopener", text: r.source.short }), "."] : []));
    $("policy-note").textContent = current.policy;

    $("run-line").textContent = "Run " + d.number + " of " + d.date +
      (current.kind === "Benchmark case" ? " (the run of the seeded reading sample)." : " (the first run of that day).") +
      " All eight agents completed" + (d.returned ? "; agent 2 returned the task to agent 1 once." : ".");

    drawResult(); drawDesign(); drawTrend(); drawEvent(); drawMeans(); drawRobust(); drawAnswer(); drawTabs(); selectStep(step); drawRuns(); drawFiles();
    const box = $("agent-detail");
    if (!box.hidden) { box.hidden = true; openAgent(Number(box.dataset.n)); }
  }

  // the main result of the stored run: one sentence and a table, as the run reported it
  const treatedLabel = (d) => (d.countries.treated.length === 1 ? d.countries.treated[0] : d.countries.treated.length + " treated countries");
  function drawResult() {
    const d = current.demo, s = d.stats, r = current.reference, x = d.descriptives;
    const inside = s.estimate != null && s.estimate >= r.low && s.estimate <= r.high;
    const gap = s.estimate == null ? null : Math.abs(s.estimate - r.estimate);
    const size = fixed(s.estimate, 3) + " log points" + (s.percent != null ? " (" + fixed(s.percent, 1) + "%)" : "");
    const interval = s.interval ? fixed(s.interval[0], 3) + " to " + fixed(s.interval[1], 3) : "not reported";
    $("result-line").textContent = "Difference-in-differences estimate for " + x.outcome + ", " + treatedLabel(d) + " against " +
      x.comparison.countries + " comparison countries: " + size + (s.interval ? ", interval " + interval : "") +
      (s.p_value != null ? ", p " + (s.p_value < 0.001 ? "" : "= ") + pText(s.p_value) : "") + ".";
    $("result-top").textContent = $("result-line").textContent;
    const rows = [["Estimate", size]];
    if (s.standard_error != null) rows.push(["Standard error", fixed(s.standard_error, 3)]);
    rows.push(["Interval" + (s.level ? " (" + s.level + "%)" : ""), interval], ["p-value", pText(s.p_value)]);
    if (s.method) rows.push(["Inference", s.method]);
    rows.push(["Reference estimate", fixed(r.estimate, 3) + " (range " + fixed(r.low, 3) + " to " + fixed(r.high, 3) + ")"],
      ["Distance from the reference", gap == null ? "not reported" : fixed(gap, 3) + ", " + (inside ? "inside" : "outside") + " the reference range"],
      ["Source of the reference", r.source.doi ? el("a", { href: r.source.doi, target: "_blank", rel: "noopener", text: r.source.text }) : r.source.text]);
    $("result-table").replaceChildren(el("tbody", {}, ...rows.map(([k, v]) => el("tr", {}, el("th", { scope: "row", text: k }), el("td", {}, v)))));
  }

  function valueNode(v) {
    if (v && typeof v === "object" && "json" in v) {
      return el("details", {}, el("summary", { text: "Show the recorded value" }), el("pre", { text: JSON.stringify(v.json, null, 1) }));
    }
    return document.createTextNode(String(v));
  }

  function drawDesign() {
    const nodes = [];
    for (const row of current.demo.design) {
      const dd = el("dd", {}, valueNode(row.value));
      if (row.recorded != null) {
        const raw = typeof row.recorded === "object" ? JSON.stringify(row.recorded.json, null, 1) : String(row.recorded);
        dd.append(el("details", {}, el("summary", { text: "Show the recorded value" }), el("pre", { text: raw })));
      }
      nodes.push(el("dt", { text: row.label })); nodes.push(dd);
    }
    // the estimand, the identifying assumptions and the threats as agents 1 and 2 recorded them: folded, the text unchanged
    const recorded = (n, field) => { const rec = current.demo.steps[String(n)], d = rec && rec.decisions.find((x) => x.field === field); return d && d.value !== "" ? d.value : null; };
    const words = (v) => (v && typeof v === "object" && "json" in v ? JSON.stringify(v.json, null, 1) : String(v));
    const folded = (label, summary, ...body) => { nodes.push(el("dt", { text: label })); nodes.push(el("dd", {}, el("details", { class: "record" }, el("summary", { text: summary }), ...body))); };
    const estimand = recorded(1, "estimand");
    if (estimand != null) folded("Target estimand", "Show the recorded estimand", el("p", { class: "recorded", text: words(estimand) }));
    const assumptions = [["Parallel trends", "parallel_trends"], ["Anticipation", "anticipation"], ["Spillovers", "spillovers"]]
      .map(([name, field]) => [name, recorded(2, field)]).filter(([, v]) => v != null);
    if (assumptions.length) folded("Identifying assumptions", "Show the recorded assumptions (" + assumptions.map(([name]) => name.toLowerCase()).join(", ") + ")",
      ...assumptions.map(([name, v]) => el("p", { class: "recorded" }, el("strong", { text: name + ". " }), words(v))));
    const threats = recorded(2, "threats");
    if (threats != null) {
      const list = threats && typeof threats === "object" && Array.isArray(threats.json) && threats.json.every((t) => t && typeof t === "object" && t.threat) ? threats.json : null;
      folded("Threats to identification", list ? "Show the " + list.length + " recorded threats, each with its check" : "Show the recorded threats",
        ...(list ? list.map((t) => el("p", { class: "recorded" }, el("strong", { text: (t.id ? t.id + ". " : "") }), String(t.threat),
          ...(t.check ? [el("span", { class: "check" }, el("em", { text: "Check: " }), String(t.check))] : [])))
          : [el("p", { class: "recorded", text: words(threats) })]));
    }
    $("design").replaceChildren(...nodes);
  }

  function drawAnswer() {
    const d = current.demo;
    $("identification").replaceChildren(
      document.createTextNode("Causal identification: "), el("span", { class: "badge", text: d.identification || "not recorded" }));
    $("answer").textContent = d.answer || "No interpretation was recorded.";
  }

  // ---------- records of the agents ----------
  function drawTabs() {
    $("step-tabs").replaceChildren(...S.agents.map((a) => {
      const b = el("button", { class: "tab", type: "button", role: "tab", "aria-selected": "false", "data-n": a.n, text: a.n + " · " + a.name });
      b.addEventListener("click", () => selectStep(a.n));
      return b;
    }));
  }
  function selectStep(n) {
    step = n;
    document.querySelectorAll(".tab").forEach((b) => b.setAttribute("aria-selected", String(Number(b.dataset.n) === n)));
    const rec = current.demo.steps[String(n)], body = $("step-body");
    if (!rec) { body.replaceChildren(el("p", { class: "hint", text: "No record for this step." })); return; }
    const rows = rec.decisions.map((d) => el("tr", {}, el("td", { class: "field", text: d.field }), el("td", {}, valueNode(d.value)), el("td", { class: "reason", text: d.reason || "" })));
    const table = el("table", { class: "records" },
      el("thead", {}, el("tr", {}, el("th", { text: "Field" }), el("th", { text: "Decision" }), el("th", { text: "Reason the agent gave" }))),
      el("tbody", {}, ...rows));
    const parts = [el("div", { class: "table-scroll" }, table)];
    if (rec.evidence.length) {
      parts.push(el("details", {}, el("summary", { text: "Tool output the agent cites (" + rec.evidence.length + ")" }),
        el("ul", { class: "plain" }, ...rec.evidence.map((e) => el("li", { text: (e.source ? e.source + ": " : "") + e.result })))));
    }
    if (rec.open.length) {
      parts.push(el("details", {}, el("summary", { text: "Points the agent left open (" + rec.open.length + ")" }),
        el("ul", { class: "plain" }, ...rec.open.map((o) => el("li", { text: o })))));
    }
    body.replaceChildren(...parts);
  }

  // ---------- descriptives: the outcome by year for the two groups, and the means before and after ----------
  const GROUPS = { treated: "#d9793f", comparison: "#2fa6bd" };
  function drawTrend() {
    const d = current.demo, x = d.descriptives, roster = current.route === "roster";
    const staggered = roster && !(d.event && /^\d{4}$/.test(d.event.start_label || ""));   // one cohort: all treated countries start in that year
    const W = 540, H = 300, m = { l: 52, r: 116, t: 16, b: 40 };
    const series = ["treated", "comparison"].map((g) => ({ g, name: g === "treated" ? (roster ? "Treated" : d.countries.treated[0]) : "Comparison",
      values: x[g].by_year.map((v) => v - x[g].before) }));
    const all = series.flatMap((s) => s.values).concat([0]);
    let lo = Math.min(...all), hi = Math.max(...all); const padY = (hi - lo) * 0.08 || 0.05; lo -= padY; hi += padY;
    const x0 = x.years[0] - 0.5, x1 = x.years[x.years.length - 1] + 0.5;
    const X = (v) => m.l + (v - x0) / (x1 - x0) * (W - m.l - m.r), Y = (v) => m.t + (hi - v) / (hi - lo) * (H - m.t - m.b);
    const g = svg("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Mean of the outcome by year for the treated countries and the comparison group, relative to the pre-policy mean" });
    const yt = ticks(lo, hi, 5);
    for (const v of yt.values) {
      g.append(svg("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v), stroke: v === 0 ? INK.faint : INK.grid, "stroke-width": 1 }));
      g.append(svg("text", { x: m.l - 8, y: Y(v) + 4, "text-anchor": "end" }, minus(v.toFixed(yt.digits))));
    }
    const everyX = Math.ceil(x.years.length / 8);
    x.years.forEach((v, i) => { if (i % everyX === 0) g.append(svg("text", { x: X(v), y: H - m.b + 16, "text-anchor": "middle" }, String(v))); });
    g.append(svg("text", { x: (m.l + W - m.r) / 2, y: H - 6, "text-anchor": "middle", class: "axis-title" }, "Year"));
    g.append(svg("text", { x: 13, y: (m.t + H - m.b) / 2, "text-anchor": "middle", class: "axis-title", transform: `rotate(-90 13 ${(m.t + H - m.b) / 2})` }, "Log points"));
    const xs0 = X(x.post[0] - 0.5);
    g.append(svg("line", { x1: xs0, x2: xs0, y1: m.t, y2: H - m.b, stroke: INK.text, "stroke-width": 1, "stroke-dasharray": "4 3" }));
    g.append(svg("text", { x: xs0 + 5, y: m.t + 10 }, staggered ? "first adoption" : "policy starts"));
    // the names at the ends of the lines, kept apart when the lines end close together
    const ends = series.map((s) => Y(s.values[s.values.length - 1]));
    if (Math.abs(ends[0] - ends[1]) < 15) { const mid = (ends[0] + ends[1]) / 2, up = ends[0] <= ends[1] ? 0 : 1; ends[up] = mid - 7.5; ends[1 - up] = mid + 7.5; }
    series.forEach((s, k) => {
      g.append(svg("path", { d: s.values.map((v, i) => (i ? "L" : "M") + X(x.years[i]) + " " + Y(v)).join(" "), fill: "none", stroke: GROUPS[s.g], "stroke-width": 2, "stroke-linejoin": "round" }));
      s.values.forEach((v, i) => g.append(svg("circle", { cx: X(x.years[i]), cy: Y(v), r: 3, fill: GROUPS[s.g], stroke: INK.card, "stroke-width": 1 })));
      g.append(svg("text", { x: W - m.r + 8, y: ends[k] + 4, class: "row-label" }, s.name));
    });
    const bandW = (W - m.l - m.r) / (x1 - x0);
    x.years.forEach((year, i) => {
      const hit = svg("rect", { x: X(year) - bandW / 2, y: m.t, width: bandW, height: H - m.t - m.b, fill: "transparent", tabindex: 0 });
      hover(hit, [String(year), ...series.map((s) => s.name + " " + fixed(s.values[i], 3) + " (mean " + fixed(x[s.g].by_year[i], 2) + ")")]);
      g.append(hit);
    });
    $("trend-chart").replaceChildren(g);
    $("trend-key").replaceChildren(
      el("span", {}, el("i", { class: "k-line", style: "border-color:" + GROUPS.treated }), roster ? "treated countries (" + x.treated.countries + ")" : d.countries.treated[0]),
      el("span", {}, el("i", { class: "k-line", style: "border-color:" + GROUPS.comparison }), "comparison group (" + x.comparison.countries + " countries)"));
    $("trend-note").textContent = "Mean of the log of " + x.outcome + " by year, as the difference from the group's own mean over " + x.pre[0] +
      (x.pre[1] > x.pre[0] ? "–" + x.pre[1] : "") + "." + (staggered ? " Countries that adopted later are in the treated group in every year." : "") +
      (x.left_out.length ? " Years the run left out: " + x.left_out.join(", ") + "." : "");
    // "the United Kingdom", "Germany": the names that take an article in a sentence
    const named = { "United Kingdom": "the United Kingdom", "United States": "the United States", "Netherlands": "the Netherlands" };
    const treatedName = roster ? x.treated.countries + " treated countries" : (named[d.countries.treated[0]] || d.countries.treated[0]);
    $("descriptives-hint").replaceChildren("The analysis uses " + x.outcome + " for " + treatedName + " and " + x.comparison.countries +
      " comparison countries over the period " + x.years[0] + "–" + x.years[x.years.length - 1] +
      ", based on the country-level panel data from ",
      el("a", { href: "https://doi.org/10.1126/science.adl6547", target: "_blank", rel: "noopener", text: "Stechemesser et al. (2024)" }), ".");
  }

  function drawMeans() {
    const d = current.demo, x = d.descriptives, roster = current.route === "roster";
    const staggered = roster && !(d.event && /^\d{4}$/.test(d.event.start_label || ""));   // one cohort: all treated countries start in that year
    const span = (p) => p[0] + (p[1] > p[0] ? "–" + p[1] : "");
    const head = el("tr", {}, ...["Group", "Countries", "Mean " + span(x.pre), "Mean " + span(x.post), "Change"].map((t) => el("th", { text: t })));
    const change = (g) => x[g].after - x[g].before;
    const row = (g, name) => el("tr", {}, el("td", { text: name }), el("td", { text: x[g].countries }), el("td", { text: fixed(x[g].before, 3) }),
      el("td", { text: fixed(x[g].after, 3) }), el("td", { text: fixed(change(g), 3) }));
    $("means-table").replaceChildren(el("thead", {}, head), el("tbody", {},
      row("treated", roster ? "Treated countries" : d.countries.treated[0]), row("comparison", "Comparison group"),
      el("tr", { class: "total" }, el("td", { text: "Difference between the two changes" }), el("td", {}), el("td", {}), el("td", {}),
        el("td", { text: fixed(change("treated") - change("comparison"), 3) }))));
    $("means-note").textContent = "Means of the log of " + x.outcome + " over the countries and years of each group; no covariates, no weights. " +
      "The main estimate of this run is " + fixed(d.stats.estimate, 3) + " log points." +
      (staggered ? " The two periods are calendar years: a country that adopted after " + x.post[0] + " counts as treated in both, so the difference in this table is not the estimate of the staggered design." : "");
  }

  // ---------- robustness checks: the estimates of the checks beside the main estimate ----------
  function drawRobust() {
    const d = current.demo, s = d.stats;
    const number3 = (v) => fixed(v, 3);
    const main = { name: "Main estimate", estimate: s.estimate, interval: s.interval, p_value: s.p_value, unit: "log points", main: true, note: "" };
    const drawn = [main].concat(d.robustness.filter((c) => c.unit === "log points" && (c.estimate != null || c.range)));
    // The chart follows the forest plot of my report (Figure A2): a square for the estimate, a thin line for
    // the interval, a solid line at zero, a dashed line at the value the rows are compared with (here the
    // main estimate), and the estimate with its interval and the p-value as columns on the right.
    const W = 1060, rowH = 26, m = { l: 404, r: 262, t: 40, b: 44 }, H = m.t + m.b + rowH * drawn.length;
    const values = drawn.flatMap((c) => [c.estimate, ...(c.interval || []), ...(c.range || [])]).filter((v) => v != null).concat([0]);
    let lo = Math.min(...values), hi = Math.max(...values); const pad = (hi - lo) * 0.06 || 0.05; lo -= pad; hi += pad;
    const X = (v) => m.l + (v - lo) / (hi - lo) * (W - m.l - m.r);
    const g = svg("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Forest plot of the robustness checks of this run beside its main estimate, in log points" });
    const colEstimate = W - m.r + 22, colP = W - 52;
    g.append(svg("text", { x: 0, y: 16, class: "col-head" }, "Check"));
    g.append(svg("text", { x: colEstimate, y: 16, class: "col-head" }, "Estimate (interval)"));
    g.append(svg("text", { x: colP, y: 16, class: "col-head" }, "p-value"));
    const xt = ticks(lo, hi, 6);
    for (const v of xt.values) {
      g.append(svg("line", { x1: X(v), x2: X(v), y1: H - m.b, y2: H - m.b + 5, stroke: INK.muted }));
      g.append(svg("text", { x: X(v), y: H - m.b + 19, "text-anchor": "middle" }, minus(v.toFixed(xt.digits))));
    }
    g.append(svg("line", { x1: m.l, x2: W - m.r, y1: H - m.b, y2: H - m.b, stroke: INK.muted }));
    g.append(svg("text", { x: (m.l + W - m.r) / 2, y: H - 6, "text-anchor": "middle", class: "axis-title" }, "Effect estimate (log points)"));
    g.append(svg("line", { x1: X(0), x2: X(0), y1: m.t - 8, y2: H - m.b, stroke: INK.text, "stroke-width": 1.2 }));
    if (s.estimate != null) {
      g.append(svg("line", { x1: X(s.estimate), x2: X(s.estimate), y1: m.t - 8, y2: H - m.b, stroke: INK.muted, "stroke-width": 1.2, "stroke-dasharray": "4 3" }));
      g.append(svg("text", { x: X(s.estimate), y: 16, "text-anchor": "middle", class: "ref-label" }, "Main " + number3(s.estimate)));
    }
    drawn.forEach((c, i) => {
      const cy = m.t + rowH * i + rowH / 2;
      const short = c.name.length > 60 ? c.name.slice(0, 59).trimEnd() + "…" : c.name;
      g.append(svg("text", { x: 0, y: cy + 4, class: "row-label", "font-weight": c.main ? 700 : 400 }, short));
      const bar = c.interval || c.range;
      if (bar) g.append(svg("line", { x1: X(bar[0]), x2: X(bar[1]), y1: cy, y2: cy, stroke: INK.txt, "stroke-width": 1 }));
      if (c.estimate != null) {
        const side = c.main ? 11 : 10;
        g.append(svg("rect", { x: X(c.estimate) - side / 2, y: cy - side / 2, width: side, height: side,
          fill: c.main ? INK.text : c.falsification ? INK.card : INK.data, stroke: c.main || !c.falsification ? INK.card : INK.data, "stroke-width": c.falsification && !c.main ? 1.8 : 1.2 }));
      }
      const text = c.estimate != null
        ? number3(c.estimate) + (c.interval ? " (" + number3(c.interval[0]) + ", " + number3(c.interval[1]) + ")" : " (not reported)")
        : c.range ? number3(c.range[0]) + " to " + number3(c.range[1]) + " (range)" : "not reported";
      g.append(svg("text", { x: colEstimate, y: cy + 4, class: "row-label", "font-weight": c.main ? 700 : 400 }, text));
      if (c.p_value != null) g.append(svg("text", { x: colP, y: cy + 4, class: "row-label", "font-weight": c.main ? 700 : 400 }, pText(c.p_value)));
      const lines = [c.name, c.estimate != null ? "Estimate " + number3(c.estimate) : "No single estimate"];
      if (c.interval) lines.push("Interval " + number3(c.interval[0]) + " to " + number3(c.interval[1]));
      if (c.range) lines.push("Range " + number3(c.range[0]) + " to " + number3(c.range[1]));
      if (c.p_value != null) lines.push("p " + (c.p_value < 0.001 ? "" : "= ") + pText(c.p_value));
      if (c.falsification) lines.push("Falsification test");
      const hit = svg("rect", { x: 0, y: m.t + rowH * i, width: W, height: rowH, fill: "transparent", tabindex: 0 });
      hover(hit, lines);
      g.append(hit);
    });
    $("robust-chart").replaceChildren(g);
    $("robust-key").replaceChildren(
      el("span", {}, el("i", { class: "k-sq", style: "background:" + INK.text }), "main estimate"),
      el("span", {}, el("i", { class: "k-sq", style: "background:" + INK.data }), "check"),
      el("span", {}, el("i", { class: "k-sq hollow", style: "border-color:" + INK.data }), "falsification test"),
      el("span", {}, el("i", { class: "k-ref muted" }), "main estimate " + number3(s.estimate)), el("span", {}, el("i", { class: "k-zero strong" }), "zero"));
    const elsewhere = d.robustness.length - (drawn.length - 1);
    $("robust-note").textContent = "Each row is one check. Squares show the estimate and lines the interval the run recorded, in log points; a square without a line has no recorded interval, and a line without a square is the range of a check that gives several estimates. The dashed line is the main estimate and the solid line is zero." +
      (elsewhere ? " " + elsewhere + (elsewhere === 1 ? " check in another unit is" : " checks in another unit are") + " in the table only." : "");

    const cell = (c) => {
      const name = el("td", { text: c.name });
      if (c.falsification) name.append(el("span", { class: "tag", text: "falsification test" }));
      const estimate = c.estimate != null ? number3(c.estimate) + (c.unit && c.unit !== "log points" ? " " + c.unit : "") : c.range ? number3(c.range[0]) + " to " + number3(c.range[1]) + " (range)" : "not reported";
      return el("tr", { class: c.main ? "total" : "" }, name, el("td", { class: "num", text: estimate }),
        el("td", { class: "num", text: c.interval ? number3(c.interval[0]) + " to " + number3(c.interval[1]) : "" }),
        el("td", { class: "num", text: c.p_value != null ? pText(c.p_value) : "" }), el("td", { class: "reason", text: c.note }));
    };
    $("robust-table").replaceChildren(
      el("thead", {}, el("tr", {}, ...["Check", "Estimate", "Interval", "p-value", "Note of agent 6"].map((t) => el("th", { text: t })))),
      el("tbody", {}, cell(main), ...d.robustness.map(cell)));
  }

  // ---------- chart: the estimate over time ----------
  function drawEvent() {
    const ev = current.demo.event, box = $("event-chart");
    $("event-note").textContent = ev ? ev.note : "";
    if (!ev || !ev.points.length) { box.replaceChildren(el("p", { class: "hint", text: "The run saved no estimates over time." })); return; }
    $("event-title").textContent = "Event-study estimates by " + ev.x_label.charAt(0).toLowerCase() + ev.x_label.slice(1);
    const W = 540, H = 300, m = { l: 52, r: 14, t: 16, b: 40 };
    const pts = ev.points, xs = pts.map((p) => p.x);
    const all = pts.flatMap((p) => [p.y, p.low, p.high]).filter((v) => v != null).concat([0]);
    let lo = Math.min(...all), hi = Math.max(...all); const padY = (hi - lo) * 0.08 || 0.05; lo -= padY; hi += padY;
    const x0 = Math.min(...xs) - 0.5, x1 = Math.max(...xs) + 0.5;
    const X = (v) => m.l + (v - x0) / (x1 - x0) * (W - m.l - m.r), Y = (v) => m.t + (hi - v) / (hi - lo) * (H - m.t - m.b);
    const g = svg("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Estimates over time of this run, in log points" });
    const ink = INK.text, accent = INK.data, grid = INK.grid;

    const yt = ticks(lo, hi, 5);
    for (const v of yt.values) {
      g.append(svg("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v), stroke: v === 0 ? INK.faint : grid, "stroke-width": 1 }));
      g.append(svg("text", { x: m.l - 8, y: Y(v) + 4, "text-anchor": "end" }, minus(v.toFixed(yt.digits))));
    }
    const everyX = Math.ceil(xs.length / 9);
    xs.forEach((v, i) => { if (i % everyX === 0) g.append(svg("text", { x: X(v), y: H - m.b + 16, "text-anchor": "middle" }, minus(v))); });
    g.append(svg("text", { x: (m.l + W - m.r) / 2, y: H - 6, "text-anchor": "middle", class: "axis-title" }, ev.x_label));
    const yTitle = svg("text", { x: 13, y: (m.t + H - m.b) / 2, "text-anchor": "middle", class: "axis-title", transform: `rotate(-90 13 ${(m.t + H - m.b) / 2})` }, "Log points");
    g.append(yTitle);

    if (ev.start != null && ev.start - 0.5 > x0 && ev.start - 0.5 < x1) {
      const xs0 = X(ev.start - 0.5);
      g.append(svg("line", { x1: xs0, x2: xs0, y1: m.t, y2: H - m.b, stroke: ink, "stroke-width": 1, "stroke-dasharray": "4 3" }));
      g.append(svg("text", { x: xs0 + 5, y: m.t + 10 }, ev.x_label === "Year" ? "policy starts" : ev.start_label));
    }
    if (ev.band) {
      const withBand = pts.filter((p) => p.low != null && p.high != null);
      const path = withBand.map((p, i) => (i ? "L" : "M") + X(p.x) + " " + Y(p.high)).join(" ") + " " +
        withBand.slice().reverse().map((p) => "L" + X(p.x) + " " + Y(p.low)).join(" ") + " Z";
      g.append(svg("path", { d: path, fill: INK.band }));
    } else {
      for (const p of pts) if (p.low != null && p.high != null) g.append(svg("line", { x1: X(p.x), x2: X(p.x), y1: Y(p.low), y2: Y(p.high), stroke: INK.muted, "stroke-width": 1.2 }));
    }
    g.append(svg("path", { d: pts.map((p, i) => (i ? "L" : "M") + X(p.x) + " " + Y(p.y)).join(" "), fill: "none", stroke: accent, "stroke-width": 2, "stroke-linejoin": "round" }));
    const bandW = (W - m.l - m.r) / (x1 - x0);
    for (const p of pts) {
      g.append(svg("circle", { cx: X(p.x), cy: Y(p.y), r: 4, fill: accent, stroke: INK.card, "stroke-width": 1.5 }));
      const hit = svg("rect", { x: X(p.x) - bandW / 2, y: m.t, width: bandW, height: H - m.t - m.b, fill: "transparent", tabindex: 0 });
      const lines = [ev.x_label === "Year" ? String(p.x) : ev.x_label + ": " + minus(p.x), "Estimate " + fixed(p.y, 3)];
      if (p.low != null && p.high != null) lines.push((ev.band ? "Placebo range " : "±1.96 SE ") + fixed(p.low, 3) + " to " + fixed(p.high, 3));
      hover(hit, lines);
      g.append(hit);
    }
    box.replaceChildren(g);
    const note = ev.note ? ev.note.charAt(0).toUpperCase() + ev.note.slice(1) + (/[.!?]$/.test(ev.note) ? "" : ".") : "";
    $("event-note").textContent = (ev.band ? "Grey band: the range of the placebo estimates of the comparison countries. " : "") + note;
  }

  // ---------- chart and table: all runs on the policy ----------
  function drawRuns() {
    const c = current, r = c.reference, systems = c.counts.map((x) => x.system);
    $("runs-hint").textContent = "Shown are the estimates of our multi-agent system and of the other systems on this policy, in log points, " +
      "with the reference estimate and its range. Each point is one run; every system ran " + c.counts[0].attempts + " times.";
    $("runs-note").textContent = "The columns count the runs of each system: with a comparable estimate, within 0.05 and within 0.20 log points of the reference estimate, and inside the reference range." +
      (c.id === "uk_cps" ? "" : " For the three agent systems a point is the estimate reproduced from the design the run recorded.");
    // One figure for the comparison, in the form of the forest plot of the checks: a row per system with
    // its runs as points, and the counts of the row as columns on the right. The table of the same counts
    // stays in the page for screen readers only.
    const W = 1060, rowH = c.counts[0].attempts > 10 ? 64 : 44, m = { l: 180, r: 440, t: 40, b: 44 }, H = m.t + m.b + rowH * systems.length;
    const values = c.runs.filter((x) => x.estimate != null).map((x) => x.estimate).concat([r.low, r.high, r.estimate, 0]);
    let lo = Math.min(...values), hi = Math.max(...values); const pad = (hi - lo) * 0.07; lo -= pad; hi += pad;
    const X = (v) => m.l + (v - lo) / (hi - lo) * (W - m.l - m.r);
    const g = svg("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Estimates of the systems on this policy, by run, with the reference range and the counts of each system" });
    const columns = [["Comparable", (x) => x.comparable], ["Within 0.05", (x) => x.within_005], ["Within 0.20", (x) => x.within_020], ["In the range", (x) => x.in_range]];
    const colX = (k) => W - m.r + 34 + k * 102;
    g.append(svg("text", { x: 0, y: 16, class: "col-head" }, "System"));
    columns.forEach(([title], k) => g.append(svg("text", { x: colX(k), y: 16, class: "col-head" }, title)));
    g.append(svg("rect", { x: X(r.low), y: m.t - 8, width: Math.max(1, X(r.high) - X(r.low)), height: H - m.t - m.b + 8, fill: INK.band }));
    const xt = ticks(lo, hi, 5);
    for (const v of xt.values) {
      g.append(svg("line", { x1: X(v), x2: X(v), y1: H - m.b, y2: H - m.b + 5, stroke: INK.muted }));
      g.append(svg("text", { x: X(v), y: H - m.b + 19, "text-anchor": "middle" }, minus(v.toFixed(xt.digits))));
    }
    g.append(svg("line", { x1: m.l, x2: W - m.r, y1: H - m.b, y2: H - m.b, stroke: INK.muted }));
    g.append(svg("text", { x: (m.l + W - m.r) / 2, y: H - 6, "text-anchor": "middle", class: "axis-title" }, "Effect estimate (log points)"));
    g.append(svg("line", { x1: X(0), x2: X(0), y1: m.t - 8, y2: H - m.b, stroke: INK.text, "stroke-width": 1.2 }));
    g.append(svg("line", { x1: X(r.estimate), x2: X(r.estimate), y1: m.t - 8, y2: H - m.b, stroke: INK.muted, "stroke-width": 1.2, "stroke-dasharray": "4 3" }));
    g.append(svg("text", { x: X(r.estimate), y: 16, "text-anchor": "middle", class: "ref-label" }, "Ref. " + fixed(r.estimate, 3)));

    systems.forEach((name, i) => {
      const cy = m.t + rowH * i + rowH / 2, colour = colourOf(name), count = c.counts.find((x) => x.system === name);
      const label = svg("text", { x: 0, y: cy + 4, class: "row-label" });
      const words = name.replace("Simple ReAct agent with", "Simple ReAct agent,|with").replace("Simple ReAct agent without", "Simple ReAct agent,|without").split("|");
      words.forEach((w, k) => label.append(svg("tspan", { x: 0, dy: k === 0 ? (words.length > 1 ? -6 : 0) : 14 }, w)));
      g.append(label);
      const mine = c.runs.filter((x) => x.system === name);
      const dots = mine.filter((x) => x.estimate != null).sort((a, b) => a.estimate - b.estimate);
      // points that would overlap are stacked around the row's line, in a fixed order
      const placed = [];
      for (const d of dots) {
        const x = X(d.estimate); let level = 0;
        const taken = placed.filter((p) => Math.abs(p.x - x) < 9.5).map((p) => p.level);
        while (taken.includes(level)) level = level <= 0 ? -level + 1 : -level;
        placed.push({ x, level, d });
      }
      const spread = Math.min(9.5, (rowH - 12) / Math.max(1, 2 * Math.max(...placed.map((p) => Math.abs(p.level)), 0)));
      for (const p of placed) {
        const dot = svg("circle", { cx: p.x, cy: cy + p.level * spread, r: 4.5, fill: colour, stroke: INK.card, "stroke-width": 1.5, tabindex: 0 });
        const inside = p.d.estimate >= r.low && p.d.estimate <= r.high;
        hover(dot, [name, "Estimate " + fixed(p.d.estimate, 3), "Distance from the reference " + fixed(Math.abs(p.d.estimate - r.estimate), 3), inside ? "Inside the reference range" : "Outside the reference range"]);
        g.append(dot);
      }
      columns.forEach(([, value], k) => g.append(svg("text", { x: colX(k), y: cy + 4, class: "row-label" }, value(count) + " of " + count.attempts)));
    });
    $("runs-chart").replaceChildren(g);

    $("runs-key").replaceChildren(
      el("span", {}, el("i", { class: "k-dot", style: "background:" + INK.muted }), "one run"),
      el("span", {}, el("i", { class: "k-band" }), "reference range"), el("span", {}, el("i", { class: "k-ref muted" }), "reference estimate " + fixed(r.estimate, 3)),
      el("span", {}, el("i", { class: "k-zero strong" }), "zero"));

    const head = el("tr", {}, ...["System", "Attempts", "Comparable", "Within 0.05", "Within 0.20", "Inside the reference range"].map((t) => el("th", { text: t })));
    const body = c.counts.map((x) => el("tr", {},
      el("td", {}, x.system),
      el("td", { text: x.attempts }), el("td", { text: x.comparable }), el("td", { text: x.within_005 }), el("td", { text: x.within_020 }), el("td", { text: x.in_range })));
    $("runs-table").replaceChildren(el("thead", {}, head), el("tbody", {}, ...body));
  }

  function drawFiles() {
    $("files").replaceChildren(...current.demo.files.map((f) => el("li", {}, el("a", { href: f.href, text: f.name, target: "_blank", rel: "noopener" }), el("span", { text: f.what }))));
  }

  // ---------- figures ----------
  function drawGallery() {
    if (!S.figures.length) { $("figures").hidden = true; document.querySelectorAll('a[href="#figures"]').forEach((a) => { a.hidden = true; }); return; }
    $("gallery").replaceChildren(...S.figures.map((f) => {
      const b = el("button", { type: "button" }, el("img", { src: f.file, alt: f.caption, loading: "lazy" }), el("div", { class: "t", text: f.title }), el("div", { class: "c", text: f.caption }));
      b.addEventListener("click", () => { $("lightbox-img").src = f.file; $("lightbox-img").alt = f.caption; $("lightbox-cap").textContent = f.title + ". " + f.caption; $("lightbox").hidden = false; });
      return b;
    }));
    const close = () => { $("lightbox").hidden = true; };
    $("lightbox-close").addEventListener("click", close);
    $("lightbox").addEventListener("click", (e) => { if (e.target === $("lightbox")) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  // ---------- the report, read page by page ----------
  function openReport(page) {
    const box = $("reader-pages");
    if (!box.childElementCount) {
      box.replaceChildren(...S.report.pages.map((src, i) => el("img", { src, alt: "Page " + (i + 1) + " of the report", id: "report-page-" + (i + 1), loading: i < 2 ? "eager" : "lazy", width: 910, height: 1287 })));
      if (S.report.pdf) { $("reader-pdf").href = S.report.pdf; $("reader-pdf").hidden = false; }
    }
    $("reader").hidden = false;
    const target = $("report-page-" + page);
    if (target) target.scrollIntoView({ block: "start" });
  }
  document.querySelectorAll("[data-report]").forEach((b) => b.addEventListener("click", () => openReport(Number(b.dataset.report))));
  // the public copy of the site carries no report and no instructions: nothing on the page points to them
  if (!S.report) { document.querySelectorAll("[data-report]").forEach((b) => { b.hidden = true; }); $("report").hidden = true; }
  if (!S.agents[0].prompt) { const hint = document.querySelector("#agents .hint"); hint.textContent = hint.textContent.replace("to view its instructions and recorded decisions", "to view what it does and its recorded decisions"); }
  $("reader-close").addEventListener("click", () => { $("reader").hidden = true; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") $("reader").hidden = true; });

  // ---------- the globe: the treated countries and the comparison group of the stored run ----------
  // Country outlines from Natural Earth (world.js); d3 draws them on a canvas. Without the two
  // libraries the page works as before and the globe stays empty.
  const atlas = (window.d3 && window.topojson && window.WORLD) ? topojson.feature(WORLD, WORLD.objects.countries).features : [];
  const byName = new Map(atlas.map((f) => [f.properties.name, f]));
  const feature = (panelName) => byName.get(S.atlas_names[panelName] || panelName);
  const globe = { rotate: [-10, -30], roles: new Map(), timer: null };
  const calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function drawGlobe(canvas, opts) {
    if (!atlas.length) return;
    const ratio = window.devicePixelRatio || 1, w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * ratio)) { canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio); }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const projection = d3.geoOrthographic().translate(opts.centre(w, h)).scale(opts.radius(w, h)).rotate(globe.rotate).clipAngle(90);
    const path = d3.geoPath(projection, ctx);
    canvas._projection = projection;
    // A dark map, as on my GLEAM site: land a step above black with hairline borders, a faint
    // graticule. The comparison group is shaded in grey-green with a light edge, the treated
    // countries are filled in ochre, the rest of the analysis sample is a step above the land.
    ctx.beginPath(); path({ type: "Sphere" }); ctx.fillStyle = "#04070a"; ctx.fill();
    ctx.beginPath(); path(d3.geoGraticule10()); ctx.strokeStyle = "#15232c"; ctx.lineWidth = 0.6; ctx.stroke();
    const fills = { treated: "#dda085", comparison: "#3f6462", sample: "#25313b" };
    const edges = { treated: "#f1cdb9", comparison: "#7fc0ba", sample: "#3a4753" };
    for (const pass of [false, true]) {   // the countries of the run last, so that their edges lie on top
      for (const f of atlas) {
        const role = globe.roles.get(f.properties.name), marked = role === "treated" || role === "comparison";
        if (marked !== pass) continue;
        ctx.beginPath(); path(f);
        ctx.fillStyle = fills[role] || "#141b22"; ctx.fill();
        ctx.strokeStyle = edges[role] || "#26313b"; ctx.lineWidth = marked ? 0.9 : 0.6; ctx.stroke();
      }
    }
    ctx.beginPath(); path({ type: "Sphere" }); ctx.strokeStyle = "#2b353f"; ctx.lineWidth = 1; ctx.stroke();
  }
  const views = [
    [$("globe"), { centre: (w, h) => [w / 2, h / 2], radius: (w, h) => Math.min(w, h) * 0.46 }],
    // behind the title the same globe once more, large and to the right
    [$("globe-hero"), { centre: (w, h) => [w * 0.72, h * 0.66], radius: (w, h) => Math.max(h * 0.82, 280) }],
  ];
  const drawGlobes = () => views.forEach(([canvas, opts]) => drawGlobe(canvas, opts));

  function turnGlobeTo(c) {
    if (!atlas.length) return;
    const countries = c.demo.countries;
    globe.roles = new Map();
    for (const name of S.sample) { const f = feature(name); if (f) globe.roles.set(f.properties.name, "sample"); }
    for (const name of countries.comparison) { const f = feature(name); if (f) globe.roles.set(f.properties.name, "comparison"); }
    for (const name of countries.treated) { const f = feature(name); if (f) globe.roles.set(f.properties.name, "treated"); }
    globe.names = new Map();
    for (const name of S.sample.concat(countries.comparison, countries.treated)) { const f = feature(name); if (f) globe.names.set(f.properties.name, name); }
    // turn to the treated countries
    const shown = countries.treated.map(feature).filter(Boolean);
    const [lon, lat] = d3.geoCentroid({ type: "FeatureCollection", features: shown });
    const target = [-lon, -Math.max(-55, Math.min(55, lat))], from = globe.rotate.slice();
    if (globe.timer) cancelAnimationFrame(globe.timer);
    if (calm) { globe.rotate = target; drawGlobes(); return; }
    const turn = d3.interpolate(from, [from[0] + ((target[0] - from[0] + 540) % 360) - 180, target[1]]), t0 = performance.now();
    const frame = (now) => {
      const t = Math.min(1, (now - t0) / 900);
      globe.rotate = turn(d3.easeCubicInOut(t));
      drawGlobes();
      if (t < 1) globe.timer = requestAnimationFrame(frame);
    };
    globe.timer = requestAnimationFrame(frame);
  }

  (function globeControls() {
    const canvas = $("globe");
    if (!atlas.length) { $("map").hidden = true; $("globe-hero").hidden = true; return; }
    let drag = null;
    canvas.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, rotate: globe.rotate.slice() }; canvas.setPointerCapture(e.pointerId); hideTip(); });
    canvas.addEventListener("pointerup", () => { drag = null; });
    canvas.addEventListener("pointercancel", () => { drag = null; });
    canvas.addEventListener("pointermove", (e) => {
      if (drag) {
        if (globe.timer) cancelAnimationFrame(globe.timer);
        const k = 0.28;
        globe.rotate = [drag.rotate[0] + (e.clientX - drag.x) * k, Math.max(-80, Math.min(80, drag.rotate[1] - (e.clientY - drag.y) * k))];
        drawGlobes();
        return;
      }
      // the country under the pointer, if it has a part in the stored run
      const box = canvas.getBoundingClientRect(), where = canvas._projection && canvas._projection.invert([e.clientX - box.left, e.clientY - box.top]);
      const hit = where && atlas.find((f) => globe.roles.has(f.properties.name) && d3.geoContains(f, where));
      if (!hit) { hideTip(); return; }
      const role = globe.roles.get(hit.properties.name);
      showTip(e, [globe.names.get(hit.properties.name), role === "treated" ? "Treated country" : role === "comparison" ? "Comparison country" : "Other country in the dataset"]);
    });
    canvas.addEventListener("pointerleave", hideTip);
    window.addEventListener("resize", drawGlobes);
  })();

  // ---------- start ----------
  $("report-meta").textContent = "Fourth report of the agent comparison, working draft. The systems are frozen as " + S.tag + " (commit " + S.commit + ").";
  // the references: the studies behind the reference estimates, as the page data names them, and the study behind the country panel
  const PANEL_STUDY = { text: "Stechemesser, A., Koch, N., Mark, E. et al. (2024). Climate policies that achieved major emission reductions: Global evidence from two decades. Science 385(6711), 884-892.",
    doi: "https://doi.org/10.1126/science.adl6547" };
  const studies = S.cases.map((c) => c.reference.source).filter((s) => s.doi).concat([PANEL_STUDY]).sort((a, b) => a.text.localeCompare(b.text));
  $("references-list").replaceChildren(...studies.map((s) => el("li", {}, s.text + " ",
    el("a", { href: s.doi, target: "_blank", rel: "noopener", text: s.doi.replace("https://", "") }))));
  // the footer: the month of the latest stored run, as the state of the work the page shows
  const latestRun = S.cases.map((c) => c.demo.date).sort().pop();
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  $("foot-version").textContent = "Research prototype · " + MONTHS[Number(latestRun.slice(5, 7)) - 1] + " " + latestRun.slice(0, 4);
  drawPipeline(); drawCases(); drawGallery();
  const fromHash = /^#policy-/.test(location.hash) ? location.hash.slice(8).replace(/-/g, "_") : null;
  const wanted = fromHash || new URLSearchParams(location.search).get("case");
  selectCase({ uk: "uk_cps" }[wanted] || wanted || "uk_cps", false);
})();
