import React, { useEffect, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const PROGRAM = {
  UPPER: {
    shortLabel: "UP",
    fullLabel: "Upper Day",
    accent: "#3EC1B5",
    muscles: "CHEST · BACK · SHOULDERS · ARMS",
    day: "MON",
    exercises: [
      { id: "smithbench", name: "Smith Machine Bench Press", tag: "C", sets: 4, reps: [5, 8], rir: [1, 2], tempo: "3-1-X-0", rest: "2–3m", cue: "Scapulae retracted & depressed. 3s eccentric. Drive explosively through the bar." },
      { id: "tbarrow", name: "Chest-Supported T-Bar Row", tag: "C", sets: 4, reps: [8, 10], rir: [1, 2], tempo: "2-1-X-1", rest: "2m", cue: "Chest pinned to pad removes low-back fatigue. Full protraction at stretch; squeeze scapulae at top." },
      { id: "latpull", name: "Lat Pulldown (neutral grip)", tag: "C", sets: 3, reps: [8, 12], rir: [1, 2], tempo: "2-1-X-1", rest: "90s", cue: "Pull to upper chest; lean 15° back. Lean hard into the stretch at top." },
      { id: "dbshoulder", name: "Seated DB Shoulder Press", tag: "C", sets: 3, reps: [8, 12], rir: [1, 2], tempo: "2-0-X-0", rest: "90s", cue: "45° seat angle reduces anterior capsule stress. Neutral or slight external rotation grip." },
      { id: "inclinecurl", name: "Incline DB Curl", tag: "L", sets: 3, reps: [10, 12], rir: [0, 1], tempo: "3-1-X-0", rest: "75s", cue: "⚡ LENGTHENED: Bicep in full stretch at bottom (shoulder extension). Wolf 2024 meta-analysis — superior to shortened-position curls." },
      { id: "ohtri", name: "Overhead Cable Tricep Extension", tag: "L", sets: 3, reps: [10, 12], rir: [0, 1], tempo: "3-0-X-0", rest: "75s", cue: "⚡ LENGTHENED: Long head of triceps in full stretch overhead. Rope attachment; elbows tight to head throughout." },
    ],
  },
  LOWER_A: {
    shortLabel: "LA",
    fullLabel: "Lower A — Quad Focus",
    accent: "#59CB7A",
    muscles: "QUADRICEPS · GLUTES · CALVES",
    day: "TUE",
    exercises: [
      { id: "hacksquat", name: "Hack Squat (machine)", tag: "CK", sets: 4, reps: [8, 10], rir: [1, 2], tempo: "3-1-X-0", rest: "2–3m", cue: "⚠ KNEE: Stop at 90° knee flexion. Machine-guided path locks knee tracking. Pedrosa 2023 — deeper drives more quad growth, but we cap for PFJ safety." },
      { id: "legpress", name: "Leg Press (moderate foot pos.)", tag: "C", sets: 4, reps: [10, 15], rir: [1, 2], tempo: "2-1-X-1", rest: "2m", cue: "⚠ KNEE: Stop at 90°. Feet mid-plate, hip-width. Varovic 2025 — beyond 90° doesn’t add quad hypertrophy in trained lifters." },
      { id: "walkinglunge", name: "Walking Lunge (DB, long stride)", tag: "L", sets: 3, reps: [10, 12], rir: [1, 1], tempo: "2-0-X-0", rest: "90s", cue: "⚡ LENGTHENED: Long stride puts glute/quad in deep stretch. Step-THROUGH, not back — keeps shin more vertical. Reps per leg." },
      { id: "hipthrust", name: "Barbell Hip Thrust", tag: "C", sets: 4, reps: [8, 12], rir: [1, 2], tempo: "2-1-X-1", rest: "90s", cue: "Contreras 2015 — superior glute EMG vs. squat/deadlift. Drive through mid-foot. Pause 1s at lockout; no lumbar hyperextension." },
      { id: "stdcalf", name: "Standing Calf Raise (deficit)", tag: "L", sets: 4, reps: [10, 12], rir: [0, 1], tempo: "3-1-X-0", rest: "60s", cue: "⚡ LENGTHENED: Kassiano 2023 — greater gastrocnemius growth from deep stretch. Pause 2s at bottom." },
    ],
  },
  PUSH: {
    shortLabel: "PH",
    fullLabel: "Push Day",
    accent: "#E84A5F",
    muscles: "CHEST · SHOULDERS · TRICEPS",
    day: "THU",
    exercises: [
      { id: "inclinedb", name: "Incline DB Press (30–45°)", tag: "C", sets: 4, reps: [8, 10], rir: [1, 2], tempo: "3-1-X-0", rest: "2–3m", cue: "Complements Monday flat bench. DB allows deeper stretch than BB. 30–45° incline optimal for upper pec (Rodríguez-Ridao 2020)." },
      { id: "machineshd", name: "Seated Machine Shoulder Press", tag: "C", sets: 3, reps: [10, 12], rir: [1, 2], tempo: "2-1-X-0", rest: "2m", cue: "Machine stability allows true progressive overload. Full ROM, stop short of lockout to maintain tension." },
      { id: "cablefly", name: "Cable Pec Fly (high-to-low)", tag: "L", sets: 3, reps: [12, 15], rir: [0, 1], tempo: "3-1-X-0", rest: "75s", cue: "⚡ LENGTHENED: Cables maintain tension at full stretch — superior to DB flies. Lean slightly forward; cross wrists at bottom." },
      { id: "deepstretch", name: "Deep-Stretch Pushup (feet elev.)", tag: "L", sets: 3, reps: [10, 15], rir: [0, 1], tempo: "3-1-X-0", rest: "60s", cue: "⚡ LENGTHENED: Feet on bench + parallettes deepen chest stretch. Pause 1s at bottom." },
      { id: "cablelat", name: "Cable Lateral Raise (behind)", tag: "L", sets: 4, reps: [12, 15], rir: [0, 1], tempo: "2-0-X-1", rest: "60s", cue: "⚡ LENGTHENED: Cable behind torso keeps medial delt loaded at bottom. Coratella 2022 — superior to DB variant." },
      { id: "skullcrush", name: "Skull-Crusher (EZ-bar)", tag: "L", sets: 3, reps: [10, 12], rir: [0, 1], tempo: "3-1-X-0", rest: "75s", cue: "⚡ LENGTHENED: Lower past forehead toward bench edge for long-head stretch. Elbows slight flare protects wrists." },
    ],
  },
  LOWER_B: {
    shortLabel: "LB",
    fullLabel: "Lower B — Hamstring Focus",
    accent: "#59CB7A",
    muscles: "HAMSTRINGS · GLUTES · ADDUCTORS · CALVES",
    day: "FRI",
    exercises: [
      { id: "rdl", name: "Romanian Deadlift", tag: "CK", sets: 4, reps: [8, 10], rir: [1, 2], tempo: "3-1-X-1", rest: "2–3m", cue: "⚠ KNEE: Hip-hinge = minimal knee joint load. Slight knee bend locked. Bar travels thighs → mid-shin. Feel hamstring stretch." },
      { id: "seatedcurl", name: "Seated Leg Curl", tag: "LK", sets: 4, reps: [10, 12], rir: [0, 1], tempo: "3-1-X-1", rest: "90s", cue: "⚡ LENGTHENED + ⚠ KNEE-SAFE: Hip-flexed position = longer hamstring length than lying. Maeo 2021 — 1.4× greater growth vs. lying curl." },
      { id: "backext", name: "45° Back Extension (weighted)", tag: "L", sets: 3, reps: [10, 12], rir: [1, 2], tempo: "2-1-X-1", rest: "90s", cue: "⚡ LENGTHENED: Hamstrings fully loaded at bottom. Hold plate at chest. Round upper back slightly for erector variant." },
      { id: "sglhipthrust", name: "Single-Leg Hip Thrust", tag: "C", sets: 3, reps: [10, 12], rir: [1, 1], tempo: "2-1-X-1", rest: "90s", cue: "Corrects L/R asymmetries. Drive through heel; plant foot fully. Keep hips level. Reps per leg." },
      { id: "adductor", name: "Hip Adductor Machine", tag: "-", sets: 3, reps: [15, 20], rir: [0, 1], tempo: "2-0-X-0", rest: "60s", cue: "Adductors = ~30% of hip extension force (Neumann 2010). Strengthening reduces knee valgus collapse." },
      { id: "seatcalf", name: "Seated Calf Raise (deep stretch)", tag: "L", sets: 4, reps: [12, 15], rir: [0, 1], tempo: "3-2-X-0", rest: "60s", cue: "⚡ LENGTHENED: Soleus-dominant (knee flexed). Pause 2s at bottom for full stretch. Kassiano 2023 evidence." },
    ],
  },
  PULL: {
    shortLabel: "PL",
    fullLabel: "Pull Day",
    accent: "#4FC3F7",
    muscles: "BACK · REAR DELTS · BICEPS",
    day: "SAT",
    exercises: [
      { id: "pullup", name: "Pull-Up (weighted if possible)", tag: "C", sets: 4, reps: [6, 8], rir: [1, 2], tempo: "2-1-X-1", rest: "2–3m", cue: "Complements Monday’s row. Add weight once 8 clean BW reps. Full hang; drive elbows to hips. Chin over bar." },
      { id: "sglrow", name: "Single-Arm DB Row", tag: "C", sets: 3, reps: [10, 12], rir: [1, 2], tempo: "2-1-X-1", rest: "90s", cue: "Deeper ROM than bilateral rows. Chest supported; pull elbow past ribs. Reps per side." },
      { id: "pullover", name: "Cable Pullover (rope)", tag: "L", sets: 3, reps: [12, 15], rir: [0, 1], tempo: "3-1-X-0", rest: "75s", cue: "⚡ LENGTHENED: Lat at full overhead stretch. Arms slightly bent; pull rope to thighs. Excellent for lat thickness." },
      { id: "reardelt", name: "Cable Rear-Delt Fly", tag: "L", sets: 3, reps: [15, 20], rir: [0, 1], tempo: "2-0-X-1", rest: "60s", cue: "Cables maintain posterior delt tension at stretch. Cross setup; pinkies up. Horizontal abduction only." },
      { id: "preacher", name: "Preacher Curl (EZ-bar)", tag: "L", sets: 3, reps: [10, 12], rir: [0, 1], tempo: "3-1-X-0", rest: "75s", cue: "⚡ LENGTHENED: Preacher bench locks scapula; fuller bicep stretch. Don’t slam into extension." },
      { id: "hammerrope", name: "Cable Hammer Curl (rope)", tag: "L", sets: 2, reps: [12, 15], rir: [0, 1], tempo: "2-0-X-0", rest: "60s", cue: "Brachialis bias (neutral grip). Rope allows full elbow extension; constant tension." },
    ],
  },
};

const WEEK_ORDER = ["UPPER", "LOWER_A", null, "PUSH", "LOWER_B", "PULL", null];
const DAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

const epley = (w, r) => (r <= 1 ? w : +(w * (1 + r / 30)).toFixed(1));
const volumeLoad = (sets) => sets.reduce((a, s) => a + ((+s.weight || 0) * (+s.reps || 0)), 0);

const getWeekKey = (date) => {
  const d = new Date(date);
  const day = d.getDay();
  const mon = new Date(d);
  mon.setHours(0, 0, 0, 0);
  mon.setDate(d.getDate() - (day === 0 ? 6 : day - 1));
  return mon.toISOString().slice(0, 10);
};

const STORAGE_KEY = "hv2_tracker";

async function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { weeks: {} };
  } catch {
    return { weeks: {} };
  }
}

async function saveData(d) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
  } catch (e) {
    console.error(e);
  }
}

function getLastSession(data, dayType, currentWeekKey) {
  if (!data) return null;
  const weeks = Object.keys(data.weeks).sort().reverse();
  for (const wk of weeks) {
    if (currentWeekKey && wk === currentWeekKey) continue;
    const sessionData = data.weeks[wk]?.[dayType];
    if (sessionData?.sets && Object.values(sessionData.sets).some((s) => s.some((x) => x.weight && x.reps))) {
      return { weekKey: wk, data: sessionData };
    }
  }
  return null;
}

function suggestNext(lastSession, exercise) {
  if (!lastSession) return null;
  const sets = lastSession.data.sets?.[exercise.id] || [];
  const filled = sets.filter((s) => s.weight && s.reps);
  if (filled.length === 0) return null;

  const [minR, maxR] = exercise.reps;
  const weights = filled.map((s) => +s.weight);
  const reps = filled.map((s) => +s.reps);
  const lastWeight = weights[weights.length - 1];

  const allAtTop = reps.every((r) => r >= maxR);
  if (allAtTop) {
    const isLower = lastWeight > 100;
    const increment = isLower ? 5 : 2.5;
    return {
      weight: lastWeight + increment,
      reps: minR,
      action: "LOAD UP",
      note: `All sets hit ${maxR} reps — add ${increment} lbs, drop to ${minR} reps.`,
    };
  }

  const avgReps = Math.round(reps.reduce((a, b) => a + b, 0) / reps.length);
  const nextReps = Math.min(avgReps + 1, maxR);
  return {
    weight: lastWeight,
    reps: nextReps,
    action: "+1 REP",
    note: `Same weight — push for ${nextReps} reps. Last: ${reps.join("/")} reps.`,
  };
}

const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700;800&family=Archivo+Narrow:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
:root {
  --bg: #06090D;
  --bg2: #0B1017;
  --panel: #0F1620;
  --panel2: #131C28;
  --border: #1A2532;
  --border2: #243142;
  --dim: #2A3848;
  --teal: #3EC1B5;
  --green: #59CB7A;
  --red: #E84A5F;
  --cyan: #4FC3F7;
  --amber: #F2A93C;
  --purple: #9D7BDB;
  --warn: #FF8A50;
  --text: #E5ECF2;
  --sub: #7A8999;
  --muted: #4A5868;
  --m-display: 'Archivo Narrow', sans-serif;
  --m-mono: 'JetBrains Mono', monospace;
  --m-body: 'Space Grotesk', sans-serif;
}
html, body, #root { background: var(--bg); }
body {
  color: var(--text); font-family: var(--m-body); min-height: 100vh;
  background:
    radial-gradient(ellipse 80% 40% at 50% 0%, rgba(62,193,181,0.04), transparent),
    radial-gradient(ellipse 80% 40% at 50% 100%, rgba(157,123,219,0.03), transparent),
    var(--bg);
}
.app::before {
  content: ''; position: fixed; inset: 0; pointer-events: none;
  background-image:
    linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px);
  background-size: 24px 24px; z-index: 0;
}
.app { max-width: 460px; margin: 0 auto; min-height: 100vh; position: relative; display: flex; flex-direction: column; z-index: 1; }
.top { background: linear-gradient(180deg, var(--bg2) 0%, var(--bg) 100%); border-bottom: 1px solid var(--border); padding: 14px 18px 0; position: sticky; top: 0; z-index: 100; backdrop-filter: blur(10px); }
.top-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin-bottom: 10px; }
.brand { font-family: var(--m-display); font-size: 22px; font-weight: 700; letter-spacing: 2px; color: var(--amber); line-height: 1; display: flex; align-items: center; gap: 8px; }
.brand-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--amber); box-shadow: 0 0 8px var(--amber); animation: pulse 2s infinite; }
@keyframes pulse { 50% { opacity: .4; } }
.status { font-family: var(--m-mono); font-size: 10px; color: var(--sub); display: flex; align-items: center; gap: 6px; }
.status-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--green); box-shadow: 0 0 6px var(--green); }
.status-dot.saving { background: var(--amber); box-shadow: 0 0 6px var(--amber); }
.tabs { display: flex; gap: 0; }
.tab { flex: 1; padding: 10px 0; background: none; border: none; cursor: pointer; color: var(--muted); font-family: var(--m-mono); font-size: 10px; font-weight: 500; letter-spacing: 1.5px; text-transform: uppercase; border-bottom: 2px solid transparent; transition: all .15s; }
.tab.active { color: var(--amber); border-bottom-color: var(--amber); }
.main { flex: 1; padding: 16px 18px 32px; }
.week-nav { display: flex; align-items: center; gap: 10px; margin-bottom: 18px; }
.week-arrow { width: 34px; height: 34px; border-radius: 4px; background: var(--panel); border: 1px solid var(--border); color: var(--sub); cursor: pointer; font-size: 16px; display: flex; align-items: center; justify-content: center; transition: all .15s; }
.week-arrow:hover:not(:disabled) { border-color: var(--amber); color: var(--amber); }
.week-arrow:disabled { opacity: .3; cursor: not-allowed; }
.week-box { flex: 1; background: var(--panel); border: 1px solid var(--border); border-radius: 4px; padding: 8px 12px; text-align: center; font-family: var(--m-mono); font-size: 11px; letter-spacing: 1px; color: var(--text); position: relative; overflow: hidden; }
.week-box::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px; background: linear-gradient(90deg, transparent, var(--amber), transparent); opacity: .3; }
.week-box .wk-label { color: var(--amber); font-weight: 700; font-size: 10px; margin-right: 6px; }
.week-strip { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; margin-bottom: 22px; }
.strip-cell { background: var(--panel); border: 1px solid var(--border); border-radius: 4px; padding: 8px 4px; display: flex; flex-direction: column; align-items: center; gap: 4px; cursor: pointer; transition: all .15s; position: relative; }
.strip-cell.rest { opacity: .5; cursor: default; }
.strip-cell.today { border-color: var(--amber); box-shadow: 0 0 0 1px var(--amber); }
.strip-cell.done::after { content: '✓'; position: absolute; top: 2px; right: 3px; font-size: 9px; color: var(--green); font-weight: 700; }
.strip-day { font-family: var(--m-mono); font-size: 9px; color: var(--muted); letter-spacing: 1px; }
.strip-code { font-family: var(--m-display); font-weight: 700; font-size: 13px; letter-spacing: 1px; padding: 2px 4px; border-radius: 2px; }
.strip-code.UPPER { color: var(--teal); }
.strip-code.LOWER_A, .strip-code.LOWER_B { color: var(--green); }
.strip-code.PUSH { color: var(--red); }
.strip-code.PULL { color: var(--cyan); }
.strip-code.REST { color: var(--muted); }
.day-list { display: flex; flex-direction: column; gap: 10px; }
.day-tile { background: var(--panel); border: 1px solid var(--border); border-radius: 8px; padding: 14px 16px; cursor: pointer; transition: all .2s; position: relative; overflow: hidden; }
.day-tile::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; }
.day-tile.UPPER::before { background: var(--teal); }
.day-tile.LOWER_A::before, .day-tile.LOWER_B::before { background: var(--green); }
.day-tile.PUSH::before { background: var(--red); }
.day-tile.PULL::before { background: var(--cyan); }
.tile-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px; }
.tile-dayname { font-family: var(--m-display); font-size: 20px; font-weight: 700; letter-spacing: 1.5px; line-height: 1; }
.tile-weekday { font-family: var(--m-mono); font-size: 9px; color: var(--muted); letter-spacing: 2px; }
.tile-muscles { font-family: var(--m-mono); font-size: 10px; color: var(--sub); letter-spacing: .5px; margin-bottom: 10px; }
.tile-stats { display: flex; gap: 14px; font-family: var(--m-mono); font-size: 10px; color: var(--muted); }
.tile-stat { display: flex; flex-direction: column; gap: 1px; }
.tile-stat b { color: var(--text); font-weight: 600; font-size: 13px; }
.tile-stat.ok b, .tile-stat.ok .lbl { color: var(--green); }
.workout-head { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; padding-bottom: 14px; border-bottom: 1px solid var(--border); }
.back-btn { width: 36px; height: 36px; background: var(--panel); border: 1px solid var(--border); color: var(--sub); border-radius: 4px; cursor: pointer; font-size: 18px; display: flex; align-items: center; justify-content: center; }
.wh-info { flex: 1; }
.wh-title { font-family: var(--m-display); font-size: 24px; font-weight: 700; letter-spacing: 1.5px; line-height: 1; }
.wh-sub { font-family: var(--m-mono); font-size: 9px; color: var(--muted); letter-spacing: 1.5px; margin-top: 4px; }
.finish-btn { padding: 8px 14px; border: none; border-radius: 4px; cursor: pointer; font-family: var(--m-mono); font-size: 10px; font-weight: 600; letter-spacing: 1.5px; transition: all .15s; }
.finish-btn.pending { background: var(--panel); border: 1px solid var(--border); color: var(--sub); }
.finish-btn.done { background: var(--green); color: #000; }
.notes-block, .chart-box, .rir-scale, .stat, .sci-card { background: var(--panel); border: 1px solid var(--border); border-radius: 6px; }
.notes-block { padding: 10px 12px; margin-bottom: 14px; }
.notes-lbl, .chart-hdr, .rir-ttl, .stat-l, .prog-sub, .sec-title, .sci-hdr { font-family: var(--m-mono); }
.notes-lbl { font-size: 9px; color: var(--muted); letter-spacing: 1.5px; margin-bottom: 6px; }
.notes-txt { width: 100%; background: var(--bg2); border: 1px solid var(--border); border-radius: 4px; padding: 8px; color: var(--text); font-family: var(--m-body); font-size: 12px; resize: none; line-height: 1.5; }
.ex { background: var(--panel); border: 1px solid var(--border); border-radius: 6px; margin-bottom: 10px; overflow: hidden; position: relative; }
.ex.L { border-left: 3px solid var(--purple); }
.ex.C { border-left: 3px solid var(--amber); }
.ex.K, .ex.CK { border-left: 3px solid var(--warn); }
.ex.LK { border-left: 3px solid var(--purple); border-top: 1px solid var(--warn); }
.ex-head { padding: 12px 14px; cursor: pointer; display: flex; align-items: flex-start; gap: 10px; }
.ex-info { flex: 1; min-width: 0; }
.ex-name { font-family: var(--m-body); font-size: 13px; font-weight: 600; line-height: 1.3; color: var(--text); }
.ex-tags { display: flex; gap: 4px; margin-top: 6px; flex-wrap: wrap; }
.ex-tag { font-family: var(--m-mono); font-size: 8px; font-weight: 700; padding: 2px 5px; border-radius: 2px; letter-spacing: .5px; background: var(--bg2); border: 1px solid var(--border); color: var(--muted); text-transform: uppercase; }
.ex-tag.reps { color: var(--text); border-color: var(--border2); background: var(--panel2); }
.ex-tag.C { color: var(--amber); border-color: rgba(242,169,60,.3); }
.ex-tag.L { color: var(--purple); border-color: rgba(157,123,219,.3); }
.ex-tag.K { color: var(--warn); border-color: rgba(255,138,80,.3); }
.ex-tag.rir { color: var(--teal); border-color: rgba(62,193,181,.3); }
.ex-tag.tempo { color: var(--sub); font-variant-numeric: tabular-nums; }
.ex-right { display: flex; flex-direction: column; align-items: flex-end; gap: 3px; flex-shrink: 0; }
.ex-1rm { font-family: var(--m-mono); font-size: 10px; color: var(--amber); font-weight: 600; }
.ex-chev { color: var(--dim); font-size: 11px; transition: transform .2s; }
.ex-chev.open { transform: rotate(180deg); }
.suggest { background: linear-gradient(135deg, rgba(62,193,181,0.08) 0%, rgba(62,193,181,0.02) 100%); border-top: 1px solid rgba(62,193,181,0.2); border-bottom: 1px solid var(--border); padding: 8px 14px; display: flex; align-items: center; gap: 10px; font-family: var(--m-mono); font-size: 10px; }
.suggest.loadup { background: linear-gradient(135deg, rgba(242,169,60,0.1) 0%, rgba(242,169,60,0.02) 100%); border-top-color: rgba(242,169,60,0.3); }
.suggest-tag { font-weight: 700; letter-spacing: 1px; padding: 2px 6px; border-radius: 2px; background: var(--bg2); color: var(--teal); border: 1px solid rgba(62,193,181,0.3); }
.suggest.loadup .suggest-tag { color: var(--amber); border-color: rgba(242,169,60,0.4); }
.suggest-text { flex: 1; color: var(--sub); line-height: 1.4; }
.suggest-text b { color: var(--text); }
.cue { padding: 8px 14px; background: var(--bg2); border-top: 1px solid var(--border); font-family: var(--m-mono); font-size: 9px; line-height: 1.6; color: var(--sub); }
.cue.warn { color: var(--warn); }
.cue.lml { color: var(--purple); }
.sets-panel { padding: 10px 12px 12px; border-top: 1px solid var(--border); }
.set-labels-row, .set-row { display: grid; grid-template-columns: 20px 1fr 1fr 24px; gap: 6px; align-items: center; }
.set-labels-row { padding-bottom: 5px; margin-bottom: 5px; border-bottom: 1px solid var(--border); }
.set-lbl { font-family: var(--m-mono); font-size: 8px; color: var(--muted); letter-spacing: 1px; text-align: center; text-transform: uppercase; }
.set-row { margin-bottom: 5px; }
.set-n { font-family: var(--m-mono); font-size: 10px; color: var(--muted); text-align: center; }
.set-in { background: var(--bg2); border: 1px solid var(--border); border-radius: 3px; padding: 8px 6px; color: var(--text); font-family: var(--m-mono); font-size: 14px; font-weight: 500; width: 100%; text-align: center; font-variant-numeric: tabular-nums; -moz-appearance: textfield; }
.set-in:focus { outline: none; border-color: var(--amber); background: rgba(242,169,60,0.05); }
.set-in.has-val { border-color: var(--border2); background: var(--panel2); }
.set-in.pr { border-color: var(--amber); box-shadow: 0 0 0 1px rgba(242,169,60,0.3); color: var(--amber); }
.set-in.below-range { border-color: var(--warn); color: var(--warn); }
.set-in.above-range { border-color: var(--green); color: var(--green); }
.set-x { background: none; border: none; color: var(--dim); cursor: pointer; font-size: 14px; padding: 0; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; }
.sets-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 10px; padding-top: 8px; border-top: 1px dashed var(--border); }
.add-set { background: none; border: 1px dashed var(--border2); color: var(--sub); padding: 6px 12px; border-radius: 3px; cursor: pointer; font-family: var(--m-mono); font-size: 10px; letter-spacing: .5px; }
.vol-stat { font-family: var(--m-mono); font-size: 9px; color: var(--muted); }
.vol-stat b { color: var(--text); }
.pr-flag { font-family: var(--m-mono); font-size: 9px; font-weight: 700; color: var(--amber); letter-spacing: 1px; padding: 2px 6px; background: rgba(242,169,60,0.1); border: 1px solid rgba(242,169,60,0.3); border-radius: 2px; }
.prog-title { font-family: var(--m-display); font-size: 26px; font-weight: 700; letter-spacing: 2px; color: var(--text); line-height: 1; }
.prog-sub { font-size: 10px; color: var(--muted); letter-spacing: 1.5px; margin-top: 4px; }
.stats-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; margin-bottom: 20px; }
.stat { padding: 10px 8px; text-align: center; }
.stat-n { font-family: var(--m-display); font-size: 24px; font-weight: 700; color: var(--amber); line-height: 1; margin-bottom: 3px; font-variant-numeric: tabular-nums; }
.stat-l { font-size: 8px; color: var(--muted); letter-spacing: 1px; text-transform: uppercase; }
.sec-title { font-size: 14px; font-weight: 700; letter-spacing: 1.5px; color: var(--amber); margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }
.sec-title::before { content: '▸'; font-size: 10px; }
.ex-chips, .sci-cat { display: flex; gap: 5px; flex-wrap: wrap; margin-bottom: 14px; }
.ex-chip, .sci-chip { background: var(--panel); border: 1px solid var(--border); color: var(--sub); padding: 6px 10px; border-radius: 3px; font-family: var(--m-mono); font-size: 9px; cursor: pointer; }
.ex-chip.active { background: rgba(242,169,60,0.1); border-color: var(--amber); color: var(--amber); }
.sci-chip.active { background: rgba(62,193,181,0.1); border-color: var(--teal); color: var(--teal); }
.chart-box { padding: 14px 10px 10px; margin-bottom: 10px; }
.chart-hdr { font-size: 9px; color: var(--muted); letter-spacing: 1.5px; margin-bottom: 12px; text-transform: uppercase; padding: 0 4px; }
.chart-empty { text-align: center; color: var(--dim); font-family: var(--m-mono); font-size: 10px; padding: 30px 0; letter-spacing: 1px; }
.pr-list { display: flex; flex-direction: column; gap: 5px; }
.pr-row { background: var(--panel); border: 1px solid var(--border); border-radius: 4px; padding: 10px 12px; display: flex; align-items: center; gap: 10px; }
.pr-name { flex: 1; font-family: var(--m-mono); font-size: 10px; color: var(--text); }
.pr-val { font-family: var(--m-display); font-size: 16px; font-weight: 700; color: var(--amber); font-variant-numeric: tabular-nums; }
.rir-scale { padding: 12px; margin-bottom: 14px; }
.rir-ttl { font-size: 10px; color: var(--amber); letter-spacing: 1.5px; margin-bottom: 10px; }
.rir-bar { display: flex; gap: 4px; margin-bottom: 8px; }
.rir-cell { flex: 1; text-align: center; padding: 6px 2px; border-radius: 3px; background: var(--bg2); border: 1px solid var(--border); }
.rir-cell.opt { background: rgba(62,193,181,0.1); border-color: var(--teal); }
.rir-cell.max { background: rgba(232,74,95,0.08); border-color: rgba(232,74,95,0.3); }
.rir-n { font-family: var(--m-display); font-size: 16px; font-weight: 700; color: var(--text); line-height: 1; }
.rir-d { font-family: var(--m-mono); font-size: 7px; color: var(--muted); letter-spacing: 0.5px; margin-top: 3px; text-transform: uppercase; }
.sci-card { border-left: 3px solid var(--teal); padding: 12px 14px; margin-bottom: 8px; }
.sci-hdr { font-size: 10px; color: var(--teal); letter-spacing: 1.5px; margin-bottom: 8px; text-transform: uppercase; display: flex; align-items: center; gap: 6px; }
.sci-body { font-size: 12px; color: var(--text); line-height: 1.6; margin-bottom: 6px; }
.sci-cite { font-family: var(--m-mono); font-size: 9px; color: var(--muted); font-style: italic; line-height: 1.5; padding-top: 6px; border-top: 1px solid var(--border); }
.toast { position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%); background: var(--amber); color: #000; padding: 10px 18px; border-radius: 3px; font-family: var(--m-mono); font-size: 11px; font-weight: 700; letter-spacing: 1px; z-index: 999; pointer-events: none; box-shadow: 0 4px 20px rgba(242,169,60,0.4); }
.loading { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: var(--bg); color: var(--amber); font-family: var(--m-mono); font-size: 12px; letter-spacing: 3px; }
`;

const SCIENCE_CARDS = {
  volume: [
    { title: "DOSE-RESPONSE CURVE", body: "Hypertrophy increases as weekly set volume increases, with diminishing returns beyond ~20 sets/muscle/week. This program targets 10–15 direct sets/muscle/week.", cite: "Pelland JC, et al. (2024). Sports Med." },
    { title: "MODERATE vs HIGH VOLUME", body: "Moderate and high set volumes often produce similar hypertrophy in trained lifters when recovery is controlled.", cite: "Baz-Valle E, et al. (2022). J Hum Kinet 81:199–210." },
  ],
  frequency: [
    { title: "2× PER WEEK OPTIMAL", body: "Training a muscle group twice weekly generally outperforms once-weekly training when volume is equated.", cite: "Schoenfeld B & Grgic J (2018). J Sports Sci." },
  ],
  length: [
    { title: "LENGTHENED-POSITION HYPERTROPHY", body: "Long-muscle-length training can outperform short-length training for hypertrophy, which is why these lifts are flagged with ⚡.", cite: "Sport Sciences for Health (2025) meta-analysis." },
  ],
  failure: [
    { title: "RIR 1–2 OPTIMAL", body: "Most hypertrophy benefit is captured close to failure without taking every set to failure.", cite: "Robinson ZP, et al. (2024). Sports Med." },
  ],
  knee: [
    { title: "PATELLOFEMORAL LOAD TIERS", body: "Deep knee flexion and certain single-leg patterns raise patellofemoral stress, so this plan caps ROM in several quad-dominant lifts.", cite: "Song K, et al. (2023). Am J Sports Med 51(8):2110–2119." },
  ],
  progression: [
    { title: "DOUBLE PROGRESSION", body: "Add reps until the top of the range is hit, then increase load. The app’s suggestion banner follows that rule.", cite: "ACSM Position Stand (2009). Med Sci Sports Exerc 41:687–708." },
  ],
  rest: [
    { title: "2–3 MIN COMPOUNDS", body: "Longer inter-set rest supports higher quality work and often better hypertrophy and strength outcomes.", cite: "Schoenfeld B, et al. (2016). J Strength Cond Res 30(7):1805." },
  ],
};

const CustomTip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#0F1620", border: "1px solid #243142", borderRadius: 4, padding: "6px 10px", fontFamily: "'JetBrains Mono', monospace", fontSize: 10 }}>
      <div style={{ color: "#7A8999", marginBottom: 3 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, fontWeight: 600 }}>
          {p.name}: {p.value}
        </div>
      ))}
    </div>
  );
};

export default function App() {
  const [tab, setTab] = useState("log");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [weekOffset, setWeekOffset] = useState(0);
  const [activeDay, setActiveDay] = useState(null);
  const [expandedEx, setExpandedEx] = useState({});
  const [selectedEx, setSelectedEx] = useState(null);
  const [sciCat, setSciCat] = useState("volume");
  const [toast, setToast] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadData().then((d) => {
      setData(d);
      setLoading(false);
    });
  }, []);

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2000);
  };

  const viewDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + weekOffset * 7);
    return d;
  }, [weekOffset]);

  const weekKey = getWeekKey(viewDate);
  const weekStart = new Date(weekKey);
  const weekEnd = new Date(weekKey);
  weekEnd.setDate(weekEnd.getDate() + 6);
  const todayISO = new Date().toISOString().slice(0, 10);

  const fmt = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });

  const getDay = (dayType) => {
    if (!data) return { sets: {}, completed: false, note: "" };
    return data.weeks[weekKey]?.[dayType] || { sets: {}, completed: false, note: "" };
  };

  const updateDay = async (dayType, updater) => {
    const newData = structuredClone(data ?? { weeks: {} });
    if (!newData.weeks[weekKey]) newData.weeks[weekKey] = {};
    if (!newData.weeks[weekKey][dayType]) newData.weeks[weekKey][dayType] = { sets: {}, completed: false, note: "" };
    updater(newData.weeks[weekKey][dayType]);
    setData(newData);
    setSaving(true);
    await saveData(newData);
    window.setTimeout(() => setSaving(false), 200);
  };

  const updateSet = (dayType, exId, idx, field, value) => {
    updateDay(dayType, (d) => {
      if (!d.sets[exId]) d.sets[exId] = [];
      while (d.sets[exId].length <= idx) d.sets[exId].push({ weight: "", reps: "" });
      d.sets[exId][idx] = { ...d.sets[exId][idx], [field]: value };
    });
  };

  const addSet = (dayType, exId) => updateDay(dayType, (d) => {
    if (!d.sets[exId]) d.sets[exId] = [];
    d.sets[exId].push({ weight: "", reps: "" });
  });

  const removeSet = (dayType, exId, idx) => updateDay(dayType, (d) => {
    if (d.sets[exId]) d.sets[exId].splice(idx, 1);
  });

  const toggleDone = (dayType) => {
    const wasDone = getDay(dayType).completed;
    updateDay(dayType, (d) => {
      d.completed = !d.completed;
    });
    showToast(wasDone ? "Marked incomplete" : "✓ WORKOUT COMPLETE");
  };

  const updateNote = (dayType, val) => updateDay(dayType, (d) => {
    d.note = val;
  });

  const getBest1RM = (exId) => {
    if (!data) return null;
    let best = 0;
    for (const wk of Object.values(data.weeks)) {
      for (const day of Object.values(wk)) {
        for (const s of day.sets?.[exId] || []) {
          if (s.weight && s.reps) best = Math.max(best, epley(+s.weight, +s.reps));
        }
      }
    }
    return best > 0 ? best : null;
  };

  const isPR = (exId, w, r) => {
    if (!w || !r || !data) return false;
    const cur = epley(+w, +r);
    for (const [wk, wkData] of Object.entries(data.weeks)) {
      if (wk > weekKey) continue;
      for (const day of Object.values(wkData)) {
        for (const s of day.sets?.[exId] || []) {
          if (!s?.weight || !s?.reps) continue;
          const sE = epley(+s.weight, +s.reps);
          if (sE >= cur && !(+s.weight === +w && +s.reps === +r)) return false;
        }
      }
    }
    return cur > 0;
  };

  const getProgressData = (exId) => {
    if (!data) return [];
    const points = [];
    const sorted = Object.keys(data.weeks).sort();
    for (const wk of sorted) {
      let best = 0;
      let vol = 0;
      for (const day of Object.values(data.weeks[wk])) {
        for (const s of day.sets?.[exId] || []) {
          if (s.weight && s.reps) {
            best = Math.max(best, epley(+s.weight, +s.reps));
            vol += +s.weight * +s.reps;
          }
        }
      }
      if (best > 0) {
        const d = new Date(wk);
        points.push({ week: `${d.getMonth() + 1}/${d.getDate()}`, est1RM: Math.round(best), volume: Math.round(vol) });
      }
    }
    return points;
  };

  const weekStats = useMemo(() => {
    if (!data) return { done: 0, sets: 0, vol: 0 };
    const w = data.weeks[weekKey] || {};
    let done = 0;
    let sets = 0;
    let vol = 0;
    for (const day of Object.values(w)) {
      if (day.completed) done += 1;
      for (const exSets of Object.values(day.sets || {})) {
        for (const s of exSets) {
          if (s.weight && s.reps) {
            sets += 1;
            vol += +s.weight * +s.reps;
          }
        }
      }
    }
    return { done, sets, vol };
  }, [data, weekKey]);

  const totalVolume = useMemo(() => {
    if (!data) return 0;
    return Object.values(data.weeks || {}).reduce((a, w) => {
      for (const d of Object.values(w)) {
        for (const sets of Object.values(d.sets || {})) {
          for (const s of sets) if (s.weight && s.reps) a += +s.weight * +s.reps;
        }
      }
      return a;
    }, 0);
  }, [data]);

  const totalSessions = useMemo(() => {
    if (!data) return 0;
    return Object.values(data.weeks || {}).reduce((a, w) => a + Object.values(w).filter((d) => d.completed).length, 0);
  }, [data]);

  if (loading) return <div className="loading">INITIALIZING…</div>;

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <div className="app">
        <header className="top">
          <div className="top-head">
            <div className="brand"><span className="brand-dot" />HYPERTROPHY.V2</div>
            <div className="status"><span className={`status-dot ${saving ? "saving" : ""}`} /><span>{saving ? "SYNC" : "LIVE"}</span></div>
          </div>
          <div className="tabs">
            {[ ["log", "WORKOUT"], ["progress", "PROGRESS"], ["science", "SCIENCE"] ].map(([id, label]) => (
              <button key={id} className={`tab ${tab === id ? "active" : ""}`} onClick={() => { setTab(id); setActiveDay(null); }}>
                {label}
              </button>
            ))}
          </div>
        </header>

        <main className="main">
          {tab === "log" && !activeDay && (
            <>
              <div className="week-nav">
                <button className="week-arrow" onClick={() => setWeekOffset((o) => o - 1)}>‹</button>
                <div className="week-box">{weekOffset === 0 && <span className="wk-label">CURRENT</span>}<span>{fmt(weekStart)} – {fmt(weekEnd)}</span></div>
                <button className="week-arrow" onClick={() => setWeekOffset((o) => o + 1)} disabled={weekOffset >= 0}>›</button>
              </div>

              <div className="week-strip">
                {WEEK_ORDER.map((dayType, i) => {
                  const d = new Date(weekStart);
                  d.setDate(d.getDate() + i);
                  const isToday = d.toISOString().slice(0, 10) === todayISO;
                  const done = dayType ? getDay(dayType).completed : false;
                  return (
                    <div key={i} className={`strip-cell ${dayType ? "" : "rest"} ${isToday ? "today" : ""} ${done ? "done" : ""}`} onClick={() => dayType && setActiveDay(dayType)}>
                      <span className="strip-day">{DAY_LABELS[i]}</span>
                      <span className={`strip-code ${dayType || "REST"}`}>{dayType ? PROGRAM[dayType].shortLabel : "—"}</span>
                    </div>
                  );
                })}
              </div>

              <div className="stats-grid">
                <div className="stat"><div className="stat-n">{weekStats.done}<span style={{ color: "var(--muted)", fontSize: 14 }}>/5</span></div><div className="stat-l">Sessions</div></div>
                <div className="stat"><div className="stat-n">{weekStats.sets}</div><div className="stat-l">Total sets</div></div>
                <div className="stat"><div className="stat-n">{Math.round(weekStats.vol / 1000)}<span style={{ color: "var(--muted)", fontSize: 14 }}>k</span></div><div className="stat-l">Volume lbs</div></div>
              </div>

              <div className="day-list">
                {Object.entries(PROGRAM).map(([dayType, cfg]) => {
                  const day = getDay(dayType);
                  const totalSetsForDay = cfg.exercises.reduce((a, e) => a + e.sets, 0);
                  const filled = Object.values(day.sets).reduce((a, s) => a + s.filter((x) => x.weight && x.reps).length, 0);
                  const vol = Object.values(day.sets).reduce((a, s) => a + s.reduce((b, x) => b + (+x.weight || 0) * (+x.reps || 0), 0), 0);
                  return (
                    <div key={dayType} className={`day-tile ${dayType}`} onClick={() => setActiveDay(dayType)}>
                      <div className="tile-head"><div className="tile-dayname" style={{ color: cfg.accent }}>{cfg.fullLabel}</div><span className="tile-weekday">{cfg.day}</span></div>
                      <div className="tile-muscles">{cfg.muscles}</div>
                      <div className="tile-stats">
                        <div className={`tile-stat ${day.completed ? "ok" : ""}`}><b>{day.completed ? "✓" : filled > 0 ? "●" : "○"}</b><span className="lbl">{day.completed ? "DONE" : filled > 0 ? "IN PROG" : "PENDING"}</span></div>
                        <div className="tile-stat"><b>{filled}/{totalSetsForDay}</b><span>sets</span></div>
                        {vol > 0 && <div className="tile-stat"><b>{(vol / 1000).toFixed(1)}k</b><span>lbs vol</span></div>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {tab === "log" && activeDay && (() => {
            const cfg = PROGRAM[activeDay];
            const day = getDay(activeDay);
            const lastSession = getLastSession(data, activeDay, weekKey);

            return (
              <>
                <div className="workout-head">
                  <button className="back-btn" onClick={() => setActiveDay(null)}>‹</button>
                  <div className="wh-info"><div className="wh-title" style={{ color: cfg.accent }}>{cfg.fullLabel}</div><div className="wh-sub">{cfg.muscles}</div></div>
                  <button className={`finish-btn ${day.completed ? "done" : "pending"}`} onClick={() => toggleDone(activeDay)}>{day.completed ? "✓ DONE" : "FINISH"}</button>
                </div>

                <div className="notes-block">
                  <div className="notes-lbl">SESSION NOTES</div>
                  <textarea className="notes-txt" rows={2} placeholder="Energy, form issues, pain, modifications..." value={day.note || ""} onChange={(e) => updateNote(activeDay, e.target.value)} />
                </div>

                {cfg.exercises.map((ex) => {
                  const exSets = day.sets[ex.id] || Array.from({ length: ex.sets }, () => ({ weight: "", reps: "" }));
                  const isOpen = expandedEx[ex.id] !== false;
                  const vol = volumeLoad(exSets);
                  const best = getBest1RM(ex.id);
                  const liveBest = exSets.filter((s) => s.weight && s.reps).reduce((b, s) => Math.max(b, epley(+s.weight, +s.reps)), 0);
                  const suggestion = suggestNext(lastSession, ex);

                  return (
                    <div key={ex.id} className={`ex ${ex.tag}`}>
                      <div className="ex-head" onClick={() => setExpandedEx((s) => ({ ...s, [ex.id]: !isOpen }))}>
                        <div className="ex-info">
                          <div className="ex-name">{ex.name}</div>
                          <div className="ex-tags">
                            <span className="ex-tag reps">{ex.reps[0]}–{ex.reps[1]} reps × {ex.sets}</span>
                            <span className="ex-tag rir">RIR {ex.rir[0] === ex.rir[1] ? ex.rir[0] : `${ex.rir[0]}–${ex.rir[1]}`}</span>
                            <span className="ex-tag tempo">{ex.tempo}</span>
                            {ex.tag.includes("C") && <span className="ex-tag C">COMPOUND</span>}
                            {ex.tag.includes("L") && <span className="ex-tag L">⚡ LENGTHENED</span>}
                            {ex.tag.includes("K") && <span className="ex-tag K">⚠ KNEE</span>}
                          </div>
                        </div>
                        <div className="ex-right">
                          {liveBest > 0 ? <span className="ex-1rm">{Math.round(liveBest)} 1RM</span> : best ? <span className="ex-1rm" style={{ opacity: .5 }}>PB {Math.round(best)}</span> : null}
                          <span className={`ex-chev ${isOpen ? "open" : ""}`}>▾</span>
                        </div>
                      </div>

                      {isOpen && (
                        <>
                          {suggestion && (
                            <div className={`suggest ${suggestion.action === "LOAD UP" ? "loadup" : ""}`}>
                              <span className="suggest-tag">{suggestion.action}</span>
                              <span className="suggest-text">Try <b>{suggestion.weight} lbs × {suggestion.reps}</b>. {suggestion.note}</span>
                            </div>
                          )}
                          <div className={`cue ${ex.tag.includes("K") ? "warn" : ex.tag.includes("L") ? "lml" : ""}`}>{ex.cue}</div>
                          <div className="sets-panel">
                            <div className="set-labels-row"><span className="set-lbl">#</span><span className="set-lbl">LBS</span><span className="set-lbl">REPS</span><span className="set-lbl"> </span></div>
                            {exSets.map((s, i) => {
                              const w = +s.weight;
                              const r = +s.reps;
                              const filledBoth = s.weight && s.reps;
                              const pr = filledBoth && isPR(ex.id, w, r);
                              const weightCls = s.weight ? "has-val" : "";
                              const repsCls = !s.reps ? "" : r < ex.reps[0] ? "below-range" : r > ex.reps[1] ? "above-range" : "has-val";
                              return (
                                <div key={i} className="set-row">
                                  <span className="set-n">{i + 1}</span>
                                  <input className={`set-in ${weightCls} ${pr ? "pr" : ""}`} type="number" inputMode="decimal" placeholder={suggestion && i === 0 ? `${suggestion.weight}` : ""} value={s.weight} onChange={(e) => updateSet(activeDay, ex.id, i, "weight", e.target.value)} />
                                  <input className={`set-in ${repsCls} ${pr ? "pr" : ""}`} type="number" inputMode="decimal" placeholder={`${ex.reps[0]}–${ex.reps[1]}`} value={s.reps} onChange={(e) => updateSet(activeDay, ex.id, i, "reps", e.target.value)} />
                                  <button className="set-x" onClick={() => removeSet(activeDay, ex.id, i)}>×</button>
                                </div>
                              );
                            })}
                            <div className="sets-footer">
                              <button className="add-set" onClick={() => addSet(activeDay, ex.id)}>+ set</button>
                              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                                {vol > 0 && <span className="vol-stat"><b>{vol.toLocaleString()}</b> vol</span>}
                                {liveBest > 0 && best && liveBest > best && <span className="pr-flag">NEW PR</span>}
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  );
                })}
              </>
            );
          })()}

          {tab === "progress" && (
            <>
              <div className="prog-hero"><div className="prog-title">PROGRESS</div><div className="prog-sub">STRENGTH & VOLUME TRAJECTORY</div></div>
              <div className="stats-grid">
                <div className="stat"><div className="stat-n">{Object.keys(data.weeks || {}).length}</div><div className="stat-l">Weeks</div></div>
                <div className="stat"><div className="stat-n">{totalSessions}</div><div className="stat-l">Sessions</div></div>
                <div className="stat"><div className="stat-n">{Math.round(totalVolume / 1000)}<span style={{ color: "var(--muted)", fontSize: 14 }}>k</span></div><div className="stat-l">Total lbs</div></div>
              </div>

              <div className="sec-title">EXERCISE TRACKER</div>
              <div className="ex-chips">
                {Object.values(PROGRAM).flatMap((d) => d.exercises.filter((e) => e.tag.includes("C"))).map((ex) => (
                  <button key={ex.id} className={`ex-chip ${selectedEx === ex.id ? "active" : ""}`} onClick={() => setSelectedEx(selectedEx === ex.id ? null : ex.id)}>{ex.name.split(" ").slice(0, 2).join(" ")}</button>
                ))}
              </div>

              {selectedEx && (() => {
                const ex = Object.values(PROGRAM).flatMap((d) => d.exercises).find((e) => e.id === selectedEx);
                const pts = getProgressData(selectedEx);
                return (
                  <>
                    <div className="chart-box">
                      <div className="chart-hdr">▸ EST. 1RM — {ex?.name}</div>
                      {pts.length < 2 ? <div className="chart-empty">NEED 2+ WEEKS OF DATA</div> : (
                        <ResponsiveContainer width="100%" height={170}>
                          <AreaChart data={pts} margin={{ top: 4, right: 6, bottom: 0, left: -20 }}>
                            <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F2A93C" stopOpacity={0.3} /><stop offset="100%" stopColor="#F2A93C" stopOpacity={0} /></linearGradient></defs>
                            <XAxis dataKey="week" tick={{ fill: "#7A8999", fontSize: 9, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: "#7A8999", fontSize: 9, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                            <Tooltip content={<CustomTip />} />
                            <Area type="monotone" dataKey="est1RM" name="Est. 1RM" stroke="#F2A93C" strokeWidth={2} fill="url(#g1)" dot={{ fill: "#F2A93C", r: 3 }} />
                          </AreaChart>
                        </ResponsiveContainer>
                      )}
                    </div>
                    <div className="chart-box">
                      <div className="chart-hdr">▸ WEEKLY VOLUME</div>
                      {pts.length < 2 ? <div className="chart-empty">NEED 2+ WEEKS OF DATA</div> : (
                        <ResponsiveContainer width="100%" height={150}>
                          <LineChart data={pts} margin={{ top: 4, right: 6, bottom: 0, left: -20 }}>
                            <XAxis dataKey="week" tick={{ fill: "#7A8999", fontSize: 9, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: "#7A8999", fontSize: 9, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
                            <Tooltip content={<CustomTip />} />
                            <Line type="monotone" dataKey="volume" name="Vol" stroke="#3EC1B5" strokeWidth={2} dot={{ fill: "#3EC1B5", r: 3 }} />
                          </LineChart>
                        </ResponsiveContainer>
                      )}
                    </div>
                  </>
                );
              })()}

              <div style={{ height: 20 }} />
              <div className="sec-title">ALL-TIME BESTS</div>
              <div className="pr-list">
                {Object.values(PROGRAM).flatMap((d) => d.exercises.filter((e) => e.tag.includes("C"))).map((ex) => {
                  const best = getBest1RM(ex.id);
                  return <div key={ex.id} className="pr-row"><span className="pr-name">{ex.name.split(" ").slice(0, 3).join(" ")}</span><span className="pr-val">{best ? Math.round(best) : "—"}</span>{best && <span className="pr-delta" style={{ color: "#7A8999" }}>lbs</span>}</div>;
                })}
              </div>
            </>
          )}

          {tab === "science" && (
            <>
              <div className="prog-hero"><div className="prog-title">EVIDENCE</div><div className="prog-sub">PEER-REVIEWED FOUNDATION</div></div>
              <div className="rir-scale">
                <div className="rir-ttl">▸ RIR (REPS IN RESERVE) SCALE</div>
                <div className="rir-bar">
                  {[[0, "FAIL", "max"], [1, "1 LEFT", "opt"], [2, "2 LEFT", "opt"], [3, "BACKOFF", ""], [4, "WARMUP", ""]].map(([n, l, cls]) => (
                    <div key={n} className={`rir-cell ${cls}`}><div className="rir-n">{n}</div><div className="rir-d">{l}</div></div>
                  ))}
                </div>
                <div style={{ fontFamily: "var(--m-mono)", fontSize: 9, color: "var(--muted)", lineHeight: 1.5, letterSpacing: .3 }}>OPTIMAL ZONE: RIR 1–2 for compounds · RIR 0–1 for lengthened-position isolations.</div>
              </div>
              <div className="sci-cat">
                {[ ["volume", "VOLUME"], ["frequency", "FREQ"], ["length", "STRETCH"], ["failure", "FAILURE"], ["knee", "KNEE SAFETY"], ["progression", "PROGRESS"], ["rest", "REST"] ].map(([id, label]) => (
                  <button key={id} className={`sci-chip ${sciCat === id ? "active" : ""}`} onClick={() => setSciCat(id)}>{label}</button>
                ))}
              </div>
              {SCIENCE_CARDS[sciCat].map((card) => (
                <div key={card.title} className="sci-card"><div className="sci-hdr">◆ {card.title}</div><div className="sci-body">{card.body}</div><div className="sci-cite">{card.cite}</div></div>
              ))}
            </>
          )}
        </main>
      </div>
      {toast && <div className="toast">{toast}</div>}
    </>
  );
}
