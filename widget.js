// vitaminki widget
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/widget/widget.ts
var widget_exports = {};
__export(widget_exports, {
  nextLook: () => nextLook,
  run: () => run
});
module.exports = __toCommonJS(widget_exports);

// src/shapes.ts
var ell = (x, y, rx, ry = rx) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
var petal = (n) => Array.from({ length: n }, (_, i) => {
  const a = i / n * Math.PI * 2 - Math.PI / 2;
  return ell(+(Math.cos(a) * 0.5).toFixed(3), +(Math.sin(a) * 0.5).toFixed(3), 0.42);
}).join("");
var SHAPES = {
  bear: [ell(-0.4, -0.76, 0.2), ell(0.4, -0.76, 0.2), ell(0, -0.42, 0.5, 0.46), ell(0, 0.3, 0.52, 0.56), ell(-0.52, 0.12, 0.22), ell(0.52, 0.12, 0.22), ell(-0.36, 0.74, 0.26, 0.24), ell(0.36, 0.74, 0.26, 0.24)].join(""),
  heart: "M0 .92C-.35 .66 -.98 .22 -.98 -.3C-.98 -.66 -.72 -.86 -.46 -.86C-.24 -.86 -.08 -.74 0 -.56C.08 -.74 .24 -.86 .46 -.86C.72 -.86 .98 -.66 .98 -.3C.98 .22 .35 .66 0 .92Z",
  star: "M-.13 -.86Q0 -1.06 .13 -.86L.32 -.42L.8 -.36Q1.04 -.3 .87 -.11L.52 .22L.62 .7Q.64 .95 .42 .85L0 .62L-.42 .85Q-.64 .95 -.62 .7L-.52 .22L-.87 -.11Q-1.04 -.3 -.8 -.36L-.32 -.42Z",
  drop: "M0 -.98C.16 -.7 .78 -.12 .78 .32C.78 .74 .43 1 0 1C-.43 1 -.78 .74 -.78 .32C-.78 -.12 -.16 -.7 0 -.98Z",
  flower: ell(0, 0, 0.5) + petal(5)
};
var FLAVORS = {
  malina: { name: "Малина", shape: "heart", c: "#ee3f6b", dark: "#b81f49" },
  apelsin: { name: "Апельсин", shape: "bear", c: "#ff8a24", dark: "#d45f00" },
  limon: { name: "Лимон", shape: "star", c: "#f8c51c", dark: "#cf9200" },
  laym: { name: "Лайм", shape: "bear", c: "#79bf35", dark: "#4b8a12" },
  myata: { name: "Мята", shape: "drop", c: "#27b3a0", dark: "#0d7f70" },
  chernika: { name: "Черника", shape: "bear", c: "#5a70e2", dark: "#3246ad" },
  vinograd: { name: "Виноград", shape: "flower", c: "#a45bd8", dark: "#7633a8" },
  persik: { name: "Персик", shape: "heart", c: "#ff9f86", dark: "#dc6a4c" }
};

// src/store.ts
var JAR = 30;
var emptyDoc = () => ({ v: 1, rev: 0, items: [], log: {}, nag: 30, remind: true });
var pad = (n) => String(n).padStart(2, "0");
var dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
var hhmm = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
var toDate = (day) => {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(y, m - 1, d, 12);
};
var isoDow = (day) => toDate(day).getDay() || 7;
var doseKey = (id, time) => `${id}@${time}`;
var activeOn = (i, day) => i.from <= day && (!i.to || day <= i.to) && i.days.includes(isoDow(day));
var dosesOn = (doc, day) => doc.items.filter((i) => activeOn(i, day)).flatMap((item) => item.times.map((time) => ({ key: doseKey(item.id, time), item, time }))).sort((a, b) => a.time.localeCompare(b.time) || a.item.name.localeCompare(b.item.name, "ru"));
var plural = (n, one, few, many) => {
  const a = n % 10, b = n % 100;
  return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};
var showTime = (t) => t.replace(/^0/, "");

// src/widget/widget.ts
var pair = (light, dark) => Color.dynamic(new Color(light), new Color(dark));
var paint = () => ({
  bg: pair("#dfeccb", "#152319"),
  card: pair("#f9fcf1", "#22362a"),
  card2: pair("#edf4de", "#1c2e23"),
  ink: pair("#1f3a28", "#e8f2d9"),
  soft: pair("#55705a", "#a3bba4"),
  go: pair("#cf2a57", "#f0597f"),
  goInk: pair("#ffffff", "#2b0712"),
  ok: pair("#3f8a3a", "#8fcf6f")
});
var C;
var store = () => {
  const fm = FileManager.local();
  return { fm, path: fm.joinPath(fm.documentsDirectory(), "vitaminki-widget.json") };
};
var readBox = () => {
  try {
    const { fm, path } = store(), b = JSON.parse(fm.readString(path));
    return { state: b.state ?? null, ops: Array.isArray(b.ops) ? b.ops : [] };
  } catch {
    return { state: null, ops: [] };
  }
};
var writeBox = (b) => {
  try {
    const { fm, path } = store();
    fm.writeString(path, JSON.stringify(b));
  } catch {
  }
};
var ask = async (key, day, ops) => {
  const r = new Request("https://wryqpyyahiybeciqzskg.supabase.co/rest/v1/rpc/vit_widget");
  r.method = "POST";
  r.timeoutInterval = 10;
  r.headers = { "Content-Type": "application/json", apikey: "sb_publishable_3VUg07O4C_wBLoSZiCh8uQ_DfLtw7Cf" };
  r.body = JSON.stringify({ p_key: key, p_day: day, p_ops: ops });
  const j = await r.loadJSON();
  if (r.response.statusCode !== 200) throw new Error("server " + r.response.statusCode);
  return j;
};
var applyOp = (s, op) => {
  if (!s.doc) return;
  const marks = s.doc.log[op.d] ??= {}, flavor = s.doc.items.find((i) => i.id === op.k.slice(0, op.k.lastIndexOf("@")))?.flavor;
  if (op.at && !marks[op.k]) {
    marks[op.k] = op.at;
    if (flavor) s.jar = [...s.jar.length >= JAR ? [] : s.jar, flavor];
  } else if (!op.at && marks[op.k]) {
    delete marks[op.k];
    const n = flavor ? s.jar.lastIndexOf(flavor) : -1;
    if (n >= 0) s.jar.splice(n, 1);
  }
};
var cache = /* @__PURE__ */ new Map();
var shape = (d, cx, cy, r) => {
  let p = cache.get(d);
  if (!p) {
    const t = d.match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?|[A-Za-z]/g);
    p = [];
    let cmd = "", i = 0;
    const n = (k) => {
      const v = t.slice(i, i + k).map(Number);
      i += k;
      return v;
    };
    while (i < t.length) {
      if (/^[A-Za-z]$/.test(t[i])) cmd = t[i++];
      if (cmd === "Z") p.push(["Z"]);
      else if (cmd === "a") {
        const v = n(7), at2 = p[p.length - 1];
        if (at2[0] === "M") p[p.length - 1] = ["E", at2[1], at2[2] - v[1], v[0] * 2, v[1] * 2];
      } else p.push([cmd, ...n(cmd === "C" ? 6 : cmd === "Q" ? 4 : 2)]);
    }
    cache.set(d, p);
  }
  const path = new Path(), at = (x, y) => new Point(cx + x * r, cy + y * r);
  for (const [c, ...v] of p) {
    if (c === "E") path.addEllipse(new Rect(cx + v[0] * r, cy + v[1] * r, v[2] * r, v[3] * r));
    else if (c === "M") path.move(at(v[0], v[1]));
    else if (c === "L") path.addLine(at(v[0], v[1]));
    else if (c === "Q") path.addQuadCurve(at(v[2], v[3]), at(v[0], v[1]));
    else if (c === "C") path.addCurve(at(v[4], v[5]), at(v[0], v[1]), at(v[2], v[3]));
    else if (p.length > 1 && p[0][0] === "M") path.closeSubpath();
  }
  return path;
};
var fill = (g, path, hex, alpha = 1) => {
  g.addPath(path);
  g.setFillColor(new Color(hex, alpha));
  g.fillPath();
};
var canvas = (w, h) => {
  const g = new DrawContext();
  g.size = new Size(w, h);
  g.opaque = false;
  g.respectScreenScale = true;
  return g;
};
var gummy = (g, flavor, x, y, r) => {
  const f = FLAVORS[flavor] ?? FLAVORS.malina, d = SHAPES[f.shape];
  fill(g, shape(d, x, y + r * 0.1, r), f.dark);
  fill(g, shape(d, x, y, r), f.c);
  g.setFillColor(new Color("#ffffff", 0.5));
  g.fillEllipse(new Rect(x - r * 0.5, y - r * 0.55, r * 0.4, r * 0.22));
};
var icon = (flavor, s) => {
  const g = canvas(s, s);
  gummy(g, flavor, s / 2, s / 2, s * 0.43);
  return g.getImage();
};
var jarImage = (jar, w) => {
  const k = w / 88, h = 100 * k, g = canvas(w, h), body = new Path();
  body.addRoundedRect(new Rect(5 * k, 17 * k, 78 * k, 80 * k), 20 * k, 20 * k);
  fill(g, body, "#ffffff", 0.38);
  jar.forEach((f, i) => {
    const row2 = Math.floor(i / 5), wob = i * 7 % 5 - 2;
    gummy(g, f, (15.5 + i % 5 * 14.2 + (row2 % 2 ? 1.6 : -1.6) + wob * 0.4) * k, (88.5 - row2 * 12.4 + wob * 0.5) * k, 7.1 * k);
  });
  g.addPath(body);
  g.setStrokeColor(new Color("#7f9f83"));
  g.setLineWidth(3 * k);
  g.strokePath();
  const lid = new Path();
  lid.addRoundedRect(new Rect(14 * k, 3 * k, 60 * k, 15 * k), 5 * k, 5 * k);
  fill(g, lid, "#d9436a");
  for (let x = 23; x < 70; x += 8) {
    const rib = new Path();
    rib.addRoundedRect(new Rect(x * k, 6 * k, 2 * k, 9 * k), k, k);
    fill(g, rib, "#a92a4e");
  }
  return g.getImage();
};
var symbol = (name, s) => {
  const y = SFSymbol.named(name);
  y.applyFont(Font.semiboldSystemFont(s));
  return y.image;
};
var text = (box, s, font, color, lines = 1) => {
  const t = box.addText(s);
  t.font = font;
  t.textColor = color;
  t.lineLimit = lines;
  t.minimumScaleFactor = 0.75;
  return t;
};
var picture = (box, img, w, h = w) => {
  const i = box.addImage(img);
  i.imageSize = new Size(w, h);
  return i;
};
var F = { bold: (n) => Font.boldRoundedSystemFont(n), semi: (n) => Font.semiboldRoundedSystemFont(n), text: (n) => Font.mediumRoundedSystemFont(n) };
var look = (s, now) => {
  const doc = s.doc ?? emptyDoc(), day = dayKey(now), clock = hhmm(now), doses = dosesOn(doc, day), marks = doc.log[day] ?? {};
  const left = doses.filter((d) => !marks[d.key]), late = left.filter((d) => d.time <= clock);
  const line = !doc.items.some((i) => !i.to) ? "Добавь витамины в приложении" : !doses.length ? "Сегодня без витаминов" : !left.length ? "На сегодня всё" : late.length ? "Пора пить" : `Следующие в ${showTime(left[0].time)}`;
  return { doc, jar: s.jar, streak: s.streak, day, doses, marks, left, late, line };
};
var onTap = (box, v, d) => {
  const taken = !!v.marks[d.key];
  box.setAction(`${taken ? "Снять отметку" : "Отметить"}: ${d.item.name}, ${showTime(d.time)}`, { id: JSON.stringify([v.day, d.key, !taken]) });
};
var row = (box, v, d, h) => {
  const taken = !!v.marks[d.key], late = v.late.includes(d), s = box.addStack(), big = h >= 40;
  s.centerAlignContent();
  s.backgroundColor = taken ? C.card2 : C.card;
  s.cornerRadius = Math.min(14, h / 2.6);
  s.size = new Size(0, h);
  s.setPadding(0, 9, 0, 9);
  picture(s, icon(d.item.flavor, big ? 28 : 22), big ? 28 : 22);
  s.addSpacer(8);
  text(s, d.item.name, F.semi(big ? 16 : 14), taken ? C.soft : C.ink);
  s.addSpacer();
  text(s, showTime(d.time), F.text(13), late ? C.go : C.soft);
  s.addSpacer(7);
  const mark = picture(s, symbol(taken ? "checkmark.circle.fill" : "circle", big ? 24 : 20), big ? 24 : 20);
  mark.tintColor = taken ? C.ok : late ? C.go : C.soft;
  onTap(s, v, d);
};
var rows = (box, v, max, room) => {
  const n = Math.min(max, v.doses.length), first = v.left.length ? v.doses.indexOf(v.left[0]) : v.doses.length, from = Math.min(first, v.doses.length - n);
  const rest = v.left.filter((d) => v.doses.indexOf(d) >= from + n).length, gap = 4, h = Math.min(46, Math.floor((room - (rest ? 15 : 0) - gap * (n - 1)) / n));
  v.doses.slice(from, from + n).forEach((d, i) => {
    if (i) box.addSpacer(gap);
    row(box, v, d, h);
  });
  if (rest) {
    box.addSpacer(2);
    text(box, `и ещё ${rest} сегодня`, F.text(11), C.soft);
  }
};
var small = (w, v) => {
  const d = v.left[0];
  if (!d) {
    const s = w.addStack();
    s.addSpacer();
    picture(s, jarImage(v.jar, 70), 70, 79.5);
    s.addSpacer();
    w.addSpacer(7);
    const t = text(w, v.line, F.semi(14), C.ink, 2);
    t.centerAlignText();
    return;
  }
  const late = v.late.includes(d), top = w.addStack();
  text(top, late ? "Пора пить" : `В ${showTime(d.time)}`, F.semi(14), late ? C.go : C.soft);
  top.addSpacer();
  text(top, `${v.doses.length - v.left.length}/${v.doses.length}`, F.text(13), C.soft);
  w.addSpacer(3);
  text(w, d.item.name, F.bold(18), C.ink, 2);
  w.addSpacer();
  const low = w.addStack();
  low.bottomAlignContent();
  picture(low, jarImage(v.jar, 48), 48, 54.5);
  low.addSpacer();
  const b = low.addStack();
  b.size = new Size(52, 52);
  b.cornerRadius = 26;
  b.backgroundColor = late ? C.go : C.card;
  b.centerAlignContent();
  picture(b, symbol("checkmark", 22), 24).tintColor = late ? C.goInk : C.ink;
  onTap(b, v, d);
};
var medium = (w, v) => {
  const s = w.addStack();
  s.centerAlignContent();
  const a = s.addStack();
  a.layoutVertically();
  a.size = new Size(80, 0);
  picture(a, jarImage(v.jar, 80), 80, 91);
  a.addSpacer(3);
  const c = a.addStack();
  c.size = new Size(80, 0);
  c.addSpacer();
  text(c, `${v.jar.length} из ${JAR}`, F.text(13), C.soft);
  c.addSpacer();
  s.addSpacer(12);
  const b = s.addStack();
  b.layoutVertically();
  if (v.doses.length > 2) return rows(b, v, 3, 116);
  text(b, v.line, F.bold(v.doses.length ? 15 : 18), v.late.length ? C.go : C.ink, v.doses.length ? 1 : 3);
  if (v.doses.length) {
    b.addSpacer(6);
    rows(b, v, 2, 90);
  } else {
    const pad2 = b.addStack();
    pad2.addSpacer();
  }
};
var large = (w, v, tall) => {
  const s = w.addStack();
  s.centerAlignContent();
  picture(s, jarImage(v.jar, 80), 80, 91);
  s.addSpacer(14);
  const b = s.addStack();
  b.layoutVertically();
  text(b, v.line, F.bold(20), v.late.length ? C.go : C.ink, 2);
  b.addSpacer(4);
  text(b, `${v.streak} ${plural(v.streak, "день", "дня", "дней")} подряд`, F.text(15), C.soft);
  text(b, `${v.jar.length} из ${JAR} в баночке`, F.text(15), C.soft);
  s.addSpacer();
  if (v.doses.length) {
    w.addSpacer(10);
    rows(w, v, Math.floor(tall / 38), tall);
  }
  w.addSpacer();
};
var lock = (w, v, family) => {
  const d = v.left[0], n = `${v.doses.length - v.left.length}/${v.doses.length}`;
  if (family === "accessoryCircular") {
    w.addAccessoryWidgetBackground = true;
    const t2 = w.addText(v.doses.length ? n : "–");
    t2.font = Font.boldRoundedSystemFont(17);
    t2.centerAlignText();
    return;
  }
  const say = d ? `${showTime(d.time)} ${d.item.name}` : v.line;
  if (family === "accessoryInline") {
    w.addText(say);
    return;
  }
  w.addText(d ? v.late.length ? "Пора пить" : "Следующие" : "Витаминки").font = Font.boldRoundedSystemFont(15);
  const t = w.addText(say);
  t.font = Font.mediumRoundedSystemFont(14);
  t.lineLimit = 2;
};
var message = (w, s) => {
  w.addSpacer();
  const t = text(w, s, F.semi(15), C.ink, 6);
  t.centerAlignText();
  w.addSpacer();
};
var nextLook = (v, now) => {
  const at = (t) => {
    const [h, m] = t.split(":").map(Number);
    return new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 5).getTime();
  };
  return new Date(Math.min(now.getTime() + 30 * 6e4, new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 30).getTime(), ...v.left.map((d) => at(d.time)).filter((t) => t > now.getTime())));
};
var run = async (key) => {
  C = paint();
  const now = /* @__PURE__ */ new Date(), box = readBox(), id = args.widgetAction?.id;
  let off = false;
  if (id) {
    try {
      const [d, k, on] = JSON.parse(id), op = { d, k, at: on ? now.toISOString() : null };
      box.ops = [...box.ops, op].slice(-100);
      if (box.state) applyOp(box.state, op);
      writeBox(box);
    } catch {
    }
  }
  try {
    const sent = box.ops.length, r = await ask(key, dayKey(now), box.ops);
    if (r.error) {
      off = true;
      writeBox({ state: null, ops: [] });
    } else {
      box.state = { doc: r.doc, jar: r.jar, streak: r.streak };
      box.ops = box.ops.slice(sent);
      writeBox(box);
    }
  } catch {
  }
  const family = config.widgetFamily ?? "medium", w = new ListWidget();
  if (!family.startsWith("accessory")) {
    w.backgroundColor = C.bg;
    w.setPadding(13, 14, 13, 14);
  }
  if (off) message(w, "Виджет отключён. Открой «Витаминки» и скопируй код заново.");
  else if (!box.state) message(w, "Нет связи с сервером. Виджет попробует ещё раз сам.");
  else {
    const v = look(box.state, now);
    if (family.startsWith("accessory")) lock(w, v, family);
    else if (family === "small") small(w, v);
    else if (family === "medium") medium(w, v);
    else large(w, v, 194);
    w.refreshAfterDate = nextLook(v, now);
  }
  Script.setWidget(w);
  if (config.runsInApp) await w.presentMedium();
};
