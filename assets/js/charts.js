/* ==========================================================================
   Editorial SVG Data Visualizations (Zero-Dependency, Theme-Aware, Interactive)
   ========================================================================== */

(function () {
  const PALETTE = {
    teal: "var(--accent-teal)",
    terracotta: "var(--accent-terracotta)",
    sage: "var(--accent-sage)",
    amber: "var(--accent-amber)",
    muted: "var(--ink-muted)",
    ink: "var(--ink-primary)",
    grid: "var(--border-hairline)"
  };

  function createTooltip(host) {
    let tip = host.querySelector(".chart-tooltip");
    if (!tip) {
      tip = document.createElement("div");
      tip.className = "chart-tooltip";
      host.appendChild(tip);
    }
    return tip;
  }

  function showTip(tip, host, evt, html) {
    tip.innerHTML = html;
    tip.style.opacity = "1";
    const rect = host.getBoundingClientRect();
    const x = evt.clientX - rect.left + 12;
    const y = evt.clientY - rect.top - 10;
    const maxX = Math.max(10, rect.width - 230);
    tip.style.left = Math.min(Math.max(8, x), maxX) + "px";
    tip.style.top = Math.max(8, y - 34) + "px";
  }

  function hideTip(tip) {
    tip.style.opacity = "0";
  }

  function svgEl(tag, attrs = {}, text = null) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    if (text !== null) el.textContent = text;
    return el;
  }

  /* 1. Horizontal Editorial Bar Chart */
  function renderHorizontalBar(host, cfg) {
    const W = 760;
    const rowH = 44;
    const padL = cfg.labelWidth || 230;
    const padR = 72;
    const padT = 18;
    const padB = 26;
    const H = padT + cfg.items.length * rowH + padB;
    const maxVal = cfg.max || Math.max(...cfg.items.map((d) => d.value)) * 1.1;
    const plotW = W - padL - padR;

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": cfg.ariaLabel || "Bar chart" });
    const tip = createTooltip(host);

    // Subtle vertical gridlines
    for (let i = 0; i <= 4; i++) {
      const gx = padL + (plotW * i) / 4;
      svg.appendChild(svgEl("line", { x1: gx, y1: padT - 4, x2: gx, y2: H - padB, stroke: PALETTE.grid, "stroke-dasharray": "3 3" }));
      const tickVal = Math.round((maxVal * i) / 4);
      svg.appendChild(svgEl("text", { x: gx, y: H - 6, "text-anchor": "middle", fill: PALETTE.muted, "font-size": "11", "font-family": "var(--font-mono)" }, `${tickVal}${cfg.unit || ""}`));
    }

    cfg.items.forEach((item, idx) => {
      const y = padT + idx * rowH;
      const barW = Math.max(4, (item.value / maxVal) * plotW);
      const color = PALETTE[item.color || "teal"] || item.color;

      // Label
      svg.appendChild(svgEl("text", {
        x: padL - 12,
        y: y + 21,
        "text-anchor": "end",
        fill: PALETTE.ink,
        "font-size": "13",
        "font-weight": "600"
      }, item.label));

      // Background track
      svg.appendChild(svgEl("rect", {
        x: padL, y: y + 6, width: plotW, height: 22, rx: 5,
        fill: "var(--bg-parchment)"
      }));

      // Foreground bar
      const bar = svgEl("rect", {
        x: padL, y: y + 6, width: barW, height: 22, rx: 5,
        fill: color, style: "cursor:pointer;transition:opacity 0.15s;"
      });
      bar.addEventListener("mousemove", (e) => {
        bar.style.opacity = "0.85";
        showTip(tip, host, e, `<strong>${item.label}</strong><br>${item.value}${cfg.unit || ""}${item.note ? `<br><span style="opacity:0.85">${item.note}</span>` : ""}`);
      });
      bar.addEventListener("mouseleave", () => {
        bar.style.opacity = "1";
        hideTip(tip);
      });
      svg.appendChild(bar);

      // Value readout
      svg.appendChild(svgEl("text", {
        x: padL + barW + 8,
        y: y + 21,
        fill: PALETTE.ink,
        "font-size": "12",
        "font-weight": "700",
        "font-family": "var(--font-mono)"
      }, `${item.value}${cfg.unit || ""}`));
    });

    host.innerHTML = "";
    host.appendChild(svg);
    host.appendChild(tip);
  }

  /* 2. Grouped Vertical Bar Chart */
  function renderGroupedBar(host, cfg) {
    const W = 760;
    const H = 310;
    const padL = 54;
    const padR = 24;
    const padT = 40;
    const padB = 56;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const allVals = cfg.categories.flatMap((c) => c.values);
    const maxVal = cfg.max || Math.max(...allVals) * 1.15;

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": cfg.ariaLabel || "Grouped bar chart" });
    const tip = createTooltip(host);

    // Legend
    let lx = padL;
    cfg.series.forEach((s) => {
      svg.appendChild(svgEl("rect", { x: lx, y: 8, width: 12, height: 12, rx: 3, fill: PALETTE[s.color] }));
      svg.appendChild(svgEl("text", { x: lx + 18, y: 18, fill: PALETTE.ink, "font-size": "12", "font-weight": "600" }, s.name));
      lx += s.name.length * 7.5 + 38;
    });

    // Horizontal grid
    for (let i = 0; i <= 4; i++) {
      const gy = padT + plotH - (plotH * i) / 4;
      svg.appendChild(svgEl("line", { x1: padL, y1: gy, x2: W - padR, y2: gy, stroke: PALETTE.grid, "stroke-dasharray": i === 0 ? "" : "3 3" }));
      const tick = Math.round((maxVal * i) / 4);
      svg.appendChild(svgEl("text", { x: padL - 8, y: gy + 4, "text-anchor": "end", fill: PALETTE.muted, "font-size": "11", "font-family": "var(--font-mono)" }, `${tick}${cfg.unit || ""}`));
    }

    const groupW = plotW / cfg.categories.length;
    const nSeries = cfg.series.length;
    const barW = Math.min(38, (groupW - 26) / nSeries);

    cfg.categories.forEach((cat, ci) => {
      const cx = padL + ci * groupW + groupW / 2;
      const totalBarsW = nSeries * barW + (nSeries - 1) * 5;
      const startX = cx - totalBarsW / 2;

      cat.values.forEach((v, si) => {
        const bh = Math.max(2, (v / maxVal) * plotH);
        const bx = startX + si * (barW + 5);
        const by = padT + plotH - bh;
        const bar = svgEl("rect", {
          x: bx, y: by, width: barW, height: bh, rx: 4,
          fill: PALETTE[cfg.series[si].color], style: "cursor:pointer;"
        });
        bar.addEventListener("mousemove", (e) => {
          bar.style.opacity = "0.84";
          showTip(tip, host, e, `<strong>${cat.label}</strong><br>${cfg.series[si].name}: <strong>${v}${cfg.unit || ""}</strong>`);
        });
        bar.addEventListener("mouseleave", () => { bar.style.opacity = "1"; hideTip(tip); });
        svg.appendChild(bar);

        svg.appendChild(svgEl("text", {
          x: bx + barW / 2, y: by - 6, "text-anchor": "middle",
          fill: PALETTE.ink, "font-size": "11", "font-weight": "700", "font-family": "var(--font-mono)"
        }, `${v}${cfg.unit || ""}`));
      });

      // Category label (supports 2 lines via \n)
      const lines = cat.label.split("\n");
      lines.forEach((ln, li) => {
        svg.appendChild(svgEl("text", {
          x: cx, y: padT + plotH + 20 + li * 15, "text-anchor": "middle",
          fill: PALETTE.ink, "font-size": "12", "font-weight": "600"
        }, ln));
      });
    });

    host.innerHTML = "";
    host.appendChild(svg);
    host.appendChild(tip);
  }

  /* 3. Multi-Line / Area Trajectory Chart */
  function renderLineChart(host, cfg) {
    const W = 760;
    const H = 310;
    const padL = 54;
    const padR = 28;
    const padT = 40;
    const padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxVal = cfg.max || 100;

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": cfg.ariaLabel || "Trajectory chart" });
    const tip = createTooltip(host);

    // Legend
    let lx = padL;
    cfg.series.forEach((s) => {
      svg.appendChild(svgEl("line", { x1: lx, y1: 14, x2: lx + 18, y2: 14, stroke: PALETTE[s.color], "stroke-width": "3", "stroke-linecap": "round" }));
      svg.appendChild(svgEl("text", { x: lx + 24, y: 18, fill: PALETTE.ink, "font-size": "12", "font-weight": "600" }, s.name));
      lx += s.name.length * 7.4 + 44;
    });

    // Grid
    for (let i = 0; i <= 4; i++) {
      const gy = padT + plotH - (plotH * i) / 4;
      svg.appendChild(svgEl("line", { x1: padL, y1: gy, x2: W - padR, y2: gy, stroke: PALETTE.grid, "stroke-dasharray": i === 0 ? "" : "3 3" }));
      svg.appendChild(svgEl("text", { x: padL - 8, y: gy + 4, "text-anchor": "end", fill: PALETTE.muted, "font-size": "11", "font-family": "var(--font-mono)" }, `${Math.round((maxVal * i) / 4)}${cfg.unit || ""}`));
    }

    const n = cfg.labels.length;
    const xAt = (i) => padL + (plotW * i) / Math.max(1, n - 1);
    const yAt = (v) => padT + plotH - (v / maxVal) * plotH;

    cfg.labels.forEach((lbl, i) => {
      svg.appendChild(svgEl("text", { x: xAt(i), y: H - 14, "text-anchor": "middle", fill: PALETTE.ink, "font-size": "11.5", "font-weight": "600" }, lbl));
    });

    cfg.series.forEach((s) => {
      const pts = s.data.map((v, i) => [xAt(i), yAt(v)]);
      const dPath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
      if (s.area) {
        const areaD = `${dPath} L${pts[pts.length - 1][0].toFixed(1)},${(padT + plotH).toFixed(1)} L${pts[0][0].toFixed(1)},${(padT + plotH).toFixed(1)} Z`;
        svg.appendChild(svgEl("path", { d: areaD, fill: PALETTE[s.color], opacity: "0.10" }));
      }
      svg.appendChild(svgEl("path", {
        d: dPath, fill: "none", stroke: PALETTE[s.color], "stroke-width": "3", "stroke-linecap": "round", "stroke-linejoin": "round"
      }));

      pts.forEach(([px, py], i) => {
        const dot = svgEl("circle", {
          cx: px, cy: py, r: 5.5, fill: "var(--bg-surface)", stroke: PALETTE[s.color], "stroke-width": "2.6", style: "cursor:pointer;"
        });
        dot.addEventListener("mousemove", (e) => {
          dot.setAttribute("r", "7.5");
          showTip(tip, host, e, `<strong>${cfg.labels[i]}</strong><br>${s.name}: <strong>${s.data[i]}${cfg.unit || ""}</strong>`);
        });
        dot.addEventListener("mouseleave", () => { dot.setAttribute("r", "5.5"); hideTip(tip); });
        svg.appendChild(dot);
      });
    });

    host.innerHTML = "";
    host.appendChild(svg);
    host.appendChild(tip);
  }

  /* 4. Radar Competency Web */
  function renderRadarChart(host, cfg) {
    const W = 720;
    const H = 340;
    const cx = 240;
    const cy = 175;
    const R = 120;
    const axes = cfg.axes;
    const N = axes.length;

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": cfg.ariaLabel || "Radar chart" });
    const tip = createTooltip(host);

    // Rings
    [0.25, 0.5, 0.75, 1].forEach((f) => {
      const pts = axes.map((_, i) => {
        const a = (Math.PI * 2 * i) / N - Math.PI / 2;
        return `${(cx + Math.cos(a) * R * f).toFixed(1)},${(cy + Math.sin(a) * R * f).toFixed(1)}`;
      }).join(" ");
      svg.appendChild(svgEl("polygon", { points: pts, fill: "none", stroke: PALETTE.grid, "stroke-width": "1" }));
    });

    // Spokes + Labels
    axes.forEach((ax, i) => {
      const a = (Math.PI * 2 * i) / N - Math.PI / 2;
      const ex = cx + Math.cos(a) * R;
      const ey = cy + Math.sin(a) * R;
      svg.appendChild(svgEl("line", { x1: cx, y1: cy, x2: ex, y2: ey, stroke: PALETTE.grid }));
      const lx = cx + Math.cos(a) * (R + 22);
      const ly = cy + Math.sin(a) * (R + 22);
      const anchor = Math.cos(a) > 0.2 ? "start" : Math.cos(a) < -0.2 ? "end" : "middle";
      svg.appendChild(svgEl("text", { x: lx, y: ly + 4, "text-anchor": anchor, fill: PALETTE.ink, "font-size": "12", "font-weight": "600" }, ax));
    });

    // Polygons
    cfg.series.forEach((s) => {
      const pts = s.values.map((v, i) => {
        const a = (Math.PI * 2 * i) / N - Math.PI / 2;
        const r = (v / 100) * R;
        return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
      });
      svg.appendChild(svgEl("polygon", {
        points: pts.map((p) => p.join(",")).join(" "),
        fill: PALETTE[s.color], "fill-opacity": "0.18",
        stroke: PALETTE[s.color], "stroke-width": "2.6"
      }));
      pts.forEach(([px, py], i) => {
        const dot = svgEl("circle", { cx: px, cy: py, r: 4.5, fill: PALETTE[s.color], style: "cursor:pointer;" });
        dot.addEventListener("mousemove", (e) => {
          showTip(tip, host, e, `<strong>${axes[i]}</strong><br>${s.name}: <strong>${s.values[i]}/100</strong>`);
        });
        dot.addEventListener("mouseleave", () => hideTip(tip));
        svg.appendChild(dot);
      });
    });

    // Right-hand side explanatory legend
    let ry = 90;
    cfg.series.forEach((s) => {
      svg.appendChild(svgEl("rect", { x: 470, y: ry, width: 14, height: 14, rx: 3, fill: PALETTE[s.color] }));
      svg.appendChild(svgEl("text", { x: 492, y: ry + 12, fill: PALETTE.ink, "font-size": "14", "font-weight": "700" }, s.name));
      if (s.desc) {
        svg.appendChild(svgEl("text", { x: 492, y: ry + 30, fill: PALETTE.muted, "font-size": "12" }, s.desc));
      }
      ry += 62;
    });

    host.innerHTML = "";
    host.appendChild(svg);
    host.appendChild(tip);
  }

  /* 5. 100% Stacked Proportion Bars */
  function renderStackedBar(host, cfg) {
    const W = 760;
    const rowH = 68;
    const padL = 175;
    const padR = 24;
    const padT = 42;
    const H = padT + cfg.rows.length * rowH + 16;
    const plotW = W - padL - padR;

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": cfg.ariaLabel || "Stacked comparison" });
    const tip = createTooltip(host);

    // Legend
    let lx = 16;
    cfg.segments.forEach((seg) => {
      svg.appendChild(svgEl("rect", { x: lx, y: 8, width: 12, height: 12, rx: 3, fill: PALETTE[seg.color] }));
      svg.appendChild(svgEl("text", { x: lx + 17, y: 18, fill: PALETTE.ink, "font-size": "11.5", "font-weight": "600" }, seg.name));
      lx += seg.name.length * 6.8 + 32;
    });

    cfg.rows.forEach((row, ri) => {
      const y = padT + ri * rowH;
      svg.appendChild(svgEl("text", { x: padL - 14, y: y + 23, "text-anchor": "end", fill: PALETTE.ink, "font-size": "13", "font-weight": "700" }, row.label));
      let curX = padL;
      row.values.forEach((val, si) => {
        const sw = (val / 100) * plotW;
        const rect = svgEl("rect", {
          x: curX, y: y + 4, width: Math.max(2, sw - 2), height: 32, rx: 4,
          fill: PALETTE[cfg.segments[si].color], style: "cursor:pointer;"
        });
        rect.addEventListener("mousemove", (e) => {
          rect.style.opacity = "0.85";
          showTip(tip, host, e, `<strong>${row.label}</strong><br>${cfg.segments[si].name}: <strong>${val}%</strong>`);
        });
        rect.addEventListener("mouseleave", () => { rect.style.opacity = "1"; hideTip(tip); });
        svg.appendChild(rect);
        if (val >= 11) {
          svg.appendChild(svgEl("text", {
            x: curX + sw / 2, y: y + 24, "text-anchor": "middle",
            fill: "#fff", "font-size": "11.5", "font-weight": "700", "font-family": "var(--font-mono)"
          }, `${val}%`));
        }
        curX += sw;
      });
    });

    host.innerHTML = "";
    host.appendChild(svg);
    host.appendChild(tip);
  }

  /* 6. 2D Quadrant Scatter Map */
  function renderQuadrant(host, cfg) {
    const W = 760;
    const H = 360;
    const padL = 62;
    const padR = 30;
    const padT = 30;
    const padB = 48;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": cfg.ariaLabel || "Quadrant map" });
    const tip = createTooltip(host);

    // Quadrant tint boxes
    const midX = padL + plotW / 2;
    const midY = padT + plotH / 2;
    svg.appendChild(svgEl("rect", { x: padL, y: padT, width: plotW / 2, height: plotH / 2, fill: "var(--accent-sage-soft)" }));
    svg.appendChild(svgEl("rect", { x: midX, y: padT, width: plotW / 2, height: plotH / 2, fill: "var(--accent-teal-soft)" }));
    svg.appendChild(svgEl("rect", { x: padL, y: midY, width: plotW / 2, height: plotH / 2, fill: "var(--bg-parchment)" }));
    svg.appendChild(svgEl("rect", { x: midX, y: midY, width: plotW / 2, height: plotH / 2, fill: "var(--accent-terracotta-soft)" }));

    svg.appendChild(svgEl("line", { x1: midX, y1: padT, x2: midX, y2: padT + plotH, stroke: PALETTE.muted, "stroke-dasharray": "4 4" }));
    svg.appendChild(svgEl("line", { x1: padL, y1: midY, x2: padL + plotW, y2: midY, stroke: PALETTE.muted, "stroke-dasharray": "4 4" }));

    // Quadrant labels
    svg.appendChild(svgEl("text", { x: padL + 12, y: padT + 20, fill: PALETTE.sage, "font-size": "11", "font-weight": "700", "font-family": "var(--font-mono)" }, cfg.quads[0]));
    svg.appendChild(svgEl("text", { x: padL + plotW - 12, y: padT + 20, "text-anchor": "end", fill: PALETTE.teal, "font-size": "11", "font-weight": "700", "font-family": "var(--font-mono)" }, cfg.quads[1]));
    svg.appendChild(svgEl("text", { x: padL + 12, y: padT + plotH - 12, fill: PALETTE.muted, "font-size": "11", "font-weight": "700", "font-family": "var(--font-mono)" }, cfg.quads[2]));
    svg.appendChild(svgEl("text", { x: padL + plotW - 12, y: padT + plotH - 12, "text-anchor": "end", fill: PALETTE.terracotta, "font-size": "11", "font-weight": "700", "font-family": "var(--font-mono)" }, cfg.quads[3]));

    // Axis titles
    svg.appendChild(svgEl("text", { x: padL + plotW / 2, y: H - 10, "text-anchor": "middle", fill: PALETTE.ink, "font-size": "12", "font-weight": "700" }, cfg.xAxis));
    svg.appendChild(svgEl("text", {
      x: 18, y: padT + plotH / 2, "text-anchor": "middle", fill: PALETTE.ink, "font-size": "12", "font-weight": "700",
      transform: `rotate(-90 18 ${padT + plotH / 2})`
    }, cfg.yAxis));

    // Points
    cfg.points.forEach((pt) => {
      const px = padL + (pt.x / 100) * plotW;
      const py = padT + plotH - (pt.y / 100) * plotH;
      const g = svgEl("g", { style: "cursor:pointer;" });
      const c = svgEl("circle", { cx: px, cy: py, r: 8, fill: PALETTE[pt.color], stroke: "var(--bg-surface)", "stroke-width": "2" });
      const lbl = svgEl("text", {
        x: px + (pt.x > 72 ? -12 : 12),
        y: py + 4,
        "text-anchor": pt.x > 72 ? "end" : "start",
        fill: PALETTE.ink, "font-size": "11.5", "font-weight": "600"
      }, pt.label);
      g.appendChild(c);
      g.appendChild(lbl);
      g.addEventListener("mousemove", (e) => {
        c.setAttribute("r", "10");
        showTip(tip, host, e, `<strong>${pt.label}</strong><br>${pt.note}`);
      });
      g.addEventListener("mouseleave", () => { c.setAttribute("r", "8"); hideTip(tip); });
      svg.appendChild(g);
    });

    host.innerHTML = "";
    host.appendChild(svg);
    host.appendChild(tip);
  }

  /* ========================================================================
     Grounded Dataset Registry for Home + All 15 Chapters
     ======================================================================== */
  const CHARTS = {
    "home-workforce": {
      type: "groupedBar",
      unit: "M",
      max: 190,
      series: [
        { name: "Roles Displaced by 2030", color: "terracotta" },
        { name: "New Roles Created by 2030", color: "teal" },
        { name: "Net Job Expansion", color: "sage" }
      ],
      categories: [
        { label: "Global Workforce\nReallocation (WEF)", values: [92, 170, 78] }
      ]
    },
    "ch01-knowledge-arc": {
      type: "line",
      max: 100,
      unit: "",
      labels: ["Oral Tradition", "Printing Press", "Public Libraries", "The Internet", "Generative AI", "Agentic Era 2030"],
      series: [
        { name: "Information Abundance Index", color: "teal", area: true, data: [8, 22, 38, 72, 92, 100] },
        { name: "Demand for Human Synthesis & Wisdom", color: "terracotta", area: false, data: [45, 54, 65, 76, 89, 98] }
      ]
    },
    "ch02-skills-2030": {
      type: "horizontalBar",
      unit: "%",
      max: 100,
      labelWidth: 255,
      items: [
        { label: "Analytical & Critical Thinking", value: 92, color: "teal", note: "Highest-ranked durable capability in WEF 2030 projections" },
        { label: "AI Agent Fluency & Orchestration", value: 88, color: "terracotta", note: "Directing, auditing, and chaining multi-agent workflows" },
        { label: "Resilience, Flexibility & Agility", value: 84, color: "sage", note: "Thriving amid rapid tool and workflow evolution" },
        { label: "Leadership & Human Relations", value: 82, color: "amber", note: "Trust, empathy, alignment, and cross-functional persuasion" },
        { label: "Creative Problem-Solving (PBL)", value: 80, color: "teal", note: "Framing ambiguous real-world problems into prototypes" },
        { label: "Routine Memorization & Clerical", value: 18, color: "muted", note: "Rapidly automated by intelligent agents" }
      ]
    },
    "ch03-competency-radar": {
      type: "radar",
      axes: ["Project Execution", "Human Relations", "AI Agent Fluency", "Critical Thinking", "Ethical Judgment", "Rote Recall"],
      series: [
        { name: "Industrial Model", color: "terracotta", desc: "Optimized for standardized recall", values: [28, 35, 10, 42, 30, 94] },
        { name: "AI-Era Capability Model", color: "teal", desc: "Built for PBL, relations & agents", values: [92, 90, 88, 94, 89, 32] }
      ]
    },
    "ch04-pbl-impact": {
      type: "groupedBar",
      unit: "%",
      max: 100,
      series: [
        { name: "Passive Lecture Model", color: "terracotta" },
        { name: "G5 Project-Based Learning + AI Agents", color: "sage" }
      ],
      categories: [
        { label: "Deep Concept\nRetention", values: [34, 86] },
        { label: "Real-World\nProblem Transfer", values: [28, 91] },
        { label: "Team & Human\nRelations Skill", values: [25, 89] },
        { label: "Learner Agency\n& Ownership", values: [31, 93] }
      ]
    },
    "ch05-assessment-shift": {
      type: "stackedBar",
      segments: [
        { name: "Timed Recall Tests", color: "terracotta" },
        { name: "PBL Artifacts & Portfolios", color: "teal" },
        { name: "Oral Defense & Socratic Review", color: "sage" },
        { name: "Peer & Human Collaboration", color: "amber" }
      ],
      rows: [
        { label: "Industrial Schooling", values: [78, 10, 6, 6] },
        { label: "AI-Era Authentic Studio", values: [15, 40, 25, 20] }
      ]
    },
    "ch06-prompt-mastery": {
      type: "line",
      max: 100,
      unit: "",
      labels: ["L0: Copy-Paste", "L1: Direct Ask", "L2: Persona+Context", "L3: Socratic Co-Pilot", "L4: Prompt & Provoke"],
      series: [
        { name: "Genuine Student Understanding", color: "sage", area: true, data: [14, 34, 58, 82, 95] },
        { name: "Cognitive Offloading Risk", color: "terracotta", area: false, data: [92, 68, 42, 18, 10] }
      ]
    },
    "ch07-ethics-trust": {
      type: "horizontalBar",
      unit: "%",
      max: 100,
      labelWidth: 255,
      items: [
        { label: "Cognitive Offloading & Skill Erosion", value: 86, color: "terracotta", note: "Biggest classroom threat: outsourcing struggle to chatbots" },
        { label: "Student Data Privacy & Surveillance", value: 82, color: "teal", note: "Requires FERPA/PDPA governance and explicit consent" },
        { label: "Algorithmic Bias in Grading/Access", value: 78, color: "amber", note: "Training data can amplify historical inequities" },
        { label: "Unverified AI Hallucinations", value: 74, color: "terracotta", note: "Solved via mandatory human verification & citation habits" },
        { label: "Unequal Access / Digital Divide", value: 88, color: "sage", note: "Requires public-private equity and open learning infrastructure" }
      ]
    },
    "ch08-teacher-time": {
      type: "stackedBar",
      segments: [
        { name: "Grading & Admin", color: "terracotta" },
        { name: "Lecture Delivery", color: "amber" },
        { name: "1-on-1 Mentoring & Relations", color: "sage" },
        { name: "PBL Studio Design", color: "teal" }
      ],
      rows: [
        { label: "Traditional Week", values: [34, 38, 16, 12] },
        { label: "AI-Augmented Architect", values: [10, 14, 46, 30] }
      ]
    },
    "ch09-cognitive-curve": {
      type: "line",
      max: 100,
      unit: "",
      labels: ["0% AI (Solo)", "20% Scaffold", "40% Co-Pilot", "60% Heavy Aid", "80% Auto-Draft", "100% Offload"],
      series: [
        { name: "Durable Neural Mastery", color: "teal", area: true, data: [64, 82, 94, 76, 44, 15] },
        { name: "Short-Term Output Speed", color: "amber", area: false, data: [30, 52, 74, 86, 94, 98] }
      ]
    },
    "ch10-sel-balance": {
      type: "groupedBar",
      unit: "",
      max: 100,
      series: [
        { name: "Screen-Isolated Learning", color: "terracotta" },
        { name: "Truly Human PBL + AI Studio", color: "sage" }
      ],
      categories: [
        { label: "Empathy &\nPerspective", values: [36, 91] },
        { label: "Conflict\nResolution", values: [29, 88] },
        { label: "Sense of\nBelonging", values: [34, 94] },
        { label: "Collaborative\nLeadership", values: [38, 90] }
      ]
    },
    "ch11-lifelong-reskilling": {
      type: "line",
      max: 26,
      unit: " yrs",
      labels: ["1985", "1995", "2005", "2015", "2022", "2026", "2030 (Proj.)"],
      series: [
        { name: "Average Half-Life of a Technical Skill", color: "terracotta", area: true, data: [24, 18, 12, 7.5, 4.5, 3.0, 2.2] }
      ]
    },
    "ch12-global-landscape": {
      type: "horizontalBar",
      unit: "%",
      max: 100,
      labelWidth: 250,
      items: [
        { label: "Singapore (EdTech Masterplan 2030)", value: 92, color: "teal", note: "National MOE coherence, SLS AI assistants & SkillsFuture" },
        { label: "Dubai / UAE (KHDA & AI Blueprint)", value: 87, color: "amber", note: "Private-sector agility, 35% British / 32% Indian / 15% US curricula" },
        { label: "United States (DoE & AI4K12)", value: 78, color: "sage", note: "Strong innovation & ethics frameworks; decentralized equity challenge" },
        { label: "India (NEP 2020 & Mass Reskilling)", value: 68, color: "terracotta", note: "Massive youth demographic pivoting from rote to PBL & AI fluency" },
        { label: "Global Offline Equity Gap (2.6B)", value: 33, color: "muted", note: "One-third of humanity remains offline (ITU) — closing this is imperative" }
      ]
    },
    "ch13-parent-impact": {
      type: "horizontalBar",
      unit: "%",
      max: 100,
      labelWidth: 255,
      items: [
        { label: "Daily Curiosity & Open Questions", value: 93, color: "sage", note: "Modeling 'I don't know—let's investigate together'" },
        { label: "Unplugged Creative Play & Making", value: 89, color: "amber", note: "Builds executive function and social imagination" },
        { label: "Co-Created Digital Boundaries", value: 85, color: "teal", note: "Agency and trust outperform rigid surveillance" },
        { label: "Family AI Literacy Conversations", value: 82, color: "terracotta", note: "Discussing how algorithms work and checking sources" },
        { label: "Community & School Partnership", value: 79, color: "sage", note: "Libraries, makerspaces, and parent-educator dialogue" }
      ]
    },
    "ch14-human-frontier": {
      type: "quadrant",
      xAxis: "Algorithmic Pattern Repeatability →",
      yAxis: "Human Empathy, Moral Judgment & Meaning →",
      quads: ["IRREPLACEABLY HUMAN", "SUPERAGENCY (HUMAN + AGENTS)", "FOUNDATIONAL CRAFT", "DELEGATE TO AI AGENTS"],
      points: [
        { x: 10, y: 78, color: "sage", label: "Mentoring & Love", note: "Seeing a child's unseen potential requires real human presence." },
        { x: 12, y: 66, color: "sage", label: "Moral & Ethical Tradeoffs", note: "Machines predict outcomes; humans decide what ought to be." },
        { x: 10, y: 55, color: "sage", label: "Conflict Healing & Trust", note: "Bob Chapman's Truly Human Leadership builds psychological safety." },
        { x: 76, y: 80, color: "teal", label: "Interdisciplinary PBL Design", note: "Humans frame purpose & relations; AI agents prototype & stress-test." },
        { x: 82, y: 68, color: "teal", label: "Scientific Hypothesis Lab", note: "Human curiosity meets multi-agent simulation speed." },
        { x: 64, y: 58, color: "teal", label: "Civic Policy Co-Creation", note: "Data synthesis paired with community empathy and ethics." },
        { x: 86, y: 28, color: "terracotta", label: "Routine Scheduling & Drills", note: "Ideal to offload to reliable AI agents." },
        { x: 80, y: 16, color: "terracotta", label: "First-Pass Fact Lookup", note: "Fast machine retrieval—verified by human critical thinking." },
        { x: 14, y: 26, color: "amber", label: "Tactile Making & Play", note: "Embodied motor and spatial learning remains essential." }
      ]
    },
    "ch15-vision-2030": {
      type: "groupedBar",
      unit: "",
      max: 100,
      series: [
        { name: "Human-Centered Ecosystem", color: "sage" },
        { name: "Technocentric School", color: "amber" },
        { name: "Fragmented Future", color: "terracotta" }
      ],
      categories: [
        { label: "Learner\nAgency", values: [94, 42, 31] },
        { label: "Global\nEquity", values: [88, 52, 22] },
        { label: "Human\nConnection", values: [95, 34, 40] },
        { label: "AI Agent\nReadiness", values: [92, 78, 45] }
      ]
    }
  };

  function renderAllCharts() {
    document.querySelectorAll("[data-chart-id]").forEach((host) => {
      const id = host.dataset.chartId;
      const cfg = CHARTS[id];
      if (!cfg) return;
      if (cfg.type === "horizontalBar") renderHorizontalBar(host, cfg);
      else if (cfg.type === "groupedBar") renderGroupedBar(host, cfg);
      else if (cfg.type === "line") renderLineChart(host, cfg);
      else if (cfg.type === "radar") renderRadarChart(host, cfg);
      else if (cfg.type === "stackedBar") renderStackedBar(host, cfg);
      else if (cfg.type === "quadrant") renderQuadrant(host, cfg);
    });
  }

  window.BookCharts = { renderAll: renderAllCharts };
  document.addEventListener("DOMContentLoaded", renderAllCharts);
})();
