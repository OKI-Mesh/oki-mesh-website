// Live network stats strip (themes/okimesh-radio/layouts/_partials/stats.html).
// Polls CoreScope's /api/stats, counts numbers up to their new values, shows a
// "+N" chip when node count grows, draws a packets/min sparkline from this
// session's polls, and keeps an "updated Xs ago" status line honest.
(function () {
  const root = document.getElementById("live-stats");
  if (!root) return;

  const API       = root.dataset.api;
  const POLL_MS   = 30_000;
  const STALE_MS  = 95_000;   // ~3 missed polls
  const SPARK_KEY = "okimesh:ppm-history";
  const SPARK_MAX = 30;       // 30 polls ≈ 15 minutes
  const reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const dot    = root.querySelector(".ls-dot");
  const status = document.getElementById("ls-status");
  const fmt    = n => Math.round(n).toLocaleString();

  const current = {};        // last value shown per stat key
  let lastOk = 0;            // timestamp of last successful fetch
  let everOk = false;

  // ── Number display ─────────────────────────────────────────────────────────
  function el(key) { return root.querySelector(`[data-stat="${key}"]`); }

  function show(key, value) {
    const node = el(key);
    if (!node || typeof value !== "number" || !isFinite(value)) return;
    const from = current[key];
    current[key] = value;

    if (from === undefined || from === value || reduceMotion) {
      node.textContent = fmt(value);
      return;
    }
    const start = performance.now();
    const dur = 900;
    (function step(now) {
      const t = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - t, 3); // ease-out cubic
      node.textContent = fmt(from + (value - from) * e);
      if (t < 1) requestAnimationFrame(step);
    })(start);
  }

  function showText(key, text) {
    const node = el(key);
    if (node && text) node.textContent = text;
  }

  function flashDelta(key, prev, next) {
    const chip = root.querySelector(`[data-delta="${key}"]`);
    if (!chip || prev === undefined || next <= prev) return;
    chip.textContent = "+" + fmt(next - prev);
    chip.classList.remove("is-on");
    void chip.offsetWidth; // restart the animation
    chip.classList.add("is-on");
  }

  // ── Sparkline (packets/min across this browser session) ────────────────────
  function loadHistory() {
    try { return JSON.parse(sessionStorage.getItem(SPARK_KEY)) || []; }
    catch (e) { return []; }
  }
  function saveHistory(h) {
    try { sessionStorage.setItem(SPARK_KEY, JSON.stringify(h)); } catch (e) { /* ok */ }
  }
  let history = loadHistory();

  function pushHistory(ppm) {
    const now = Date.now();
    const last = history[history.length - 1];
    // Don't double-count a reload a few seconds after the last poll.
    if (last && now - last.t < POLL_MS / 2) last.v = ppm;
    else history.push({ t: now, v: ppm });
    history = history.slice(-SPARK_MAX);
    saveHistory(history);
  }

  function drawSpark() {
    const svg = root.querySelector('[data-spark="ppm"]');
    if (!svg) return;
    const line = svg.querySelector("polyline");
    if (history.length < 3) { svg.classList.remove("is-on"); return; }
    const vals = history.map(p => p.v);
    const lo = Math.min(...vals), hi = Math.max(...vals);
    const span = hi - lo || 1;
    const W = 60, H = 16, pad = 2;
    const pts = vals.map((v, i) => {
      const x = (i / (vals.length - 1)) * W;
      const y = H - pad - ((v - lo) / span) * (H - pad * 2);
      return x.toFixed(1) + "," + y.toFixed(1);
    });
    line.setAttribute("points", pts.join(" "));
    svg.classList.add("is-on");
  }

  // ── Status line ────────────────────────────────────────────────────────────
  function ago(ms) {
    const s = Math.max(0, Math.round(ms / 1000));
    if (s < 60) return s + "S AGO";
    const m = Math.round(s / 60);
    return m + "M AGO";
  }

  function paintStatus() {
    if (!everOk) return;
    const age = Date.now() - lastOk;
    const stale = age > STALE_MS;
    dot.dataset.state = stale ? "stale" : "live";
    status.textContent = (stale ? "STALE · " : "LIVE · UPDATED ") + ago(age);
  }

  // ── Poll ───────────────────────────────────────────────────────────────────
  async function refresh() {
    try {
      const r = await fetch(API, { mode: "cors", cache: "no-store" });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const d = await r.json();
      const c = d.counts || {};

      flashDelta("nodes", current.nodes, d.totalNodes);
      show("nodes",      d.totalNodes);
      show("observers",  d.totalObservers);
      show("pkt24h",     d.packetsLast24h);
      show("pkt1h",      d.packetsLastHour);
      show("repeaters",  c.repeaters);
      show("rooms",      c.rooms);
      show("companions", c.companions);
      show("obs",        d.totalObservations);
      showText("version", d.version);

      if (typeof d.packetsLastHour === "number") {
        const ppm = d.packetsLastHour / 60;
        show("ppm", ppm);
        pushHistory(ppm);
        drawSpark();
      }

      lastOk = Date.now();
      everOk = true;
      paintStatus();
    } catch (e) {
      if (!everOk) {
        dot.dataset.state = "down";
        status.textContent = "OFFLINE · RETRYING";
      } else {
        paintStatus();
      }
    }
  }

  drawSpark();
  refresh();
  setInterval(refresh, POLL_MS);
  setInterval(paintStatus, 1_000);

  // Catch up right away when someone comes back to the tab.
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && Date.now() - lastOk > POLL_MS) refresh();
  });
})();
