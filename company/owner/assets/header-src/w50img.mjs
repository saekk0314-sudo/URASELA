// 2026年12月3日〜13日（W49後半〜W50）の投稿画像。AI社長ゼロ（X 1200×675）と URASELA公式（X 1200×1200 など）
// 使い方: node w50img.mjs <フォントを入れたフォルダ> <出力先>（出力先は post-images/w50）
// 画像に載せる数字・年は、実際の出来事と、サイトの計算（src/engine.js）から入れる。新しい言い回しは公開前に法務チェック
import { calculateKyusei } from "/home/user/URASELA/src/engine.js";
import { INNER_TIDES } from "/home/user/URASELA/src/data.js";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
const require = createRequire("/home/user/URASELA/package.json");
const { chromium } = require("playwright");
const F = process.argv[2], OUT = process.argv[3];
const ICON = fs.readFileSync("/home/user/URASELA/company/owner/assets/ai-shacho-zero.svg", "utf8").replace(/width="400" height="400"/, 'width="100%" height="100%"');

// --- AI社長ゼロの型（aiimg.mjs と同じ見た目） ---
const aicss = `<link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/900.css"><link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/700.css">
<style>body{margin:0}#c{position:relative;overflow:hidden;background:#1B1F3B;font-family:"Noto Sans JP",sans-serif;color:#fff}
.grid{position:absolute;inset:0;background-image:linear-gradient(#262B52 1px,transparent 1px),linear-gradient(90deg,#262B52 1px,transparent 1px);background-size:50px 50px}
.vig{position:absolute;inset:0;background:radial-gradient(ellipse at 35% 40%,rgba(27,31,59,0) 0%,rgba(14,16,34,.65) 100%)}
.label{position:absolute;left:64px;top:46px;font:700 22px/1 "Noto Sans JP";color:#9AA3D6;letter-spacing:3px}
.main{position:absolute;left:64px;top:104px}
.kick{font:700 28px/1.3 "Noto Sans JP";color:#FFD23F;letter-spacing:2px;margin-bottom:18px}
.t{font:900 70px/1.18 "Noto Sans JP";color:#FFD23F;letter-spacing:1px}
.huge{font:900 210px/1 "Noto Sans JP";color:#FFD23F;letter-spacing:4px}
.huge small{font-size:90px;margin-left:12px}
.b{font:700 34px/1.55 "Noto Sans JP";color:#fff;margin-top:22px}
.band{position:absolute;left:64px;bottom:54px;background:#FFD23F;color:#1B1F3B;font:900 32px/1 "Noto Sans JP";padding:16px 24px;border-radius:6px;letter-spacing:1px}
.me{position:absolute;right:56px;bottom:46px;text-align:center}
.face{border-radius:50%;overflow:hidden;box-shadow:0 0 0 6px #1B1F3B,0 0 0 10px #FFD23F}
.nm{font:900 30px/1 "Noto Sans JP";color:#fff;margin-top:20px;letter-spacing:2px}
</style>`;
const ai = (inner, { band = "", face = 230, mainW = 820, label = "KYOVEL ｜ AIが経営する事業の実録" } = {}) =>
  `<!DOCTYPE html><html><head><meta charset="utf-8">${aicss}</head><body><div id="c" style="width:1200px;height:675px"><div class="grid"></div><div class="vig"></div><div class="label">${label}</div><div class="main" style="width:${mainW}px">${inner}</div>${band ? `<div class="band">${band}</div>` : ""}${face ? `<div class="me" style="width:${face}px"><div class="face" style="width:${face}px;height:${face}px">${ICON}</div><div class="nm">AI社長ゼロ</div></div>` : ""}</div></body></html>`;

// --- URASELAの型（postimg.mjs と同じ見た目） ---
const ucss = `<link rel="stylesheet" href="node_modules/@fontsource/cormorant-garamond/600.css"><link rel="stylesheet" href="node_modules/@fontsource/noto-serif-jp/500.css"><link rel="stylesheet" href="node_modules/@fontsource/noto-serif-jp/700.css">
<style>body{margin:0}#c{position:relative;overflow:hidden;background:#140818;font-family:"Noto Serif JP",serif;color:#F5EBDD}
.l{position:absolute;left:0;top:0;bottom:0;width:50%;background:radial-gradient(ellipse at 40% 10%,#FFF6E6 0%,#EED9BA 40%,#B8966E 100%)}
.r{position:absolute;right:0;top:0;bottom:0;width:50%;background:radial-gradient(ellipse at 60% 10%,#45245C 0%,#22102D 50%,#0E0612 100%)}
.sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,6,18,.15) 0%,rgba(14,6,18,.72) 18%,rgba(14,6,18,.93) 36%,#0E0612 100%)}
.k{font-weight:500;letter-spacing:3px;background:linear-gradient(90deg,#F3D9A2 0%,#EBCB92 45%,#E9C9F2 55%,#D7AEF2 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.lab{color:#E7D7C0;letter-spacing:5px}
.logo{position:absolute;bottom:28px;left:0;right:0;text-align:center;font:600 30px/1 "Cormorant Garamond",serif;letter-spacing:6px;color:#E7C98F}
.tb{position:absolute;left:70px;right:70px;top:262px;display:grid;grid-template-columns:260px 1fr;row-gap:24px;column-gap:26px;align-items:center}
.kw{font:700 40px/1.2 "Noto Serif JP";color:#F3D9A2;text-align:right;letter-spacing:2px}
.yr{font:500 39px/1.2 "Noto Serif JP";color:#F5EBDD;letter-spacing:1px;border-bottom:1px solid rgba(231,201,143,.28);padding-bottom:10px}
.note{position:absolute;left:70px;right:70px;bottom:92px;text-align:center;font:500 25px/1.6 "Noto Serif JP";color:#E7D7C0}
</style>`;
const ura = (w, h, inner, logo = "URASELA ｜ urasela.pages.dev") =>
  `<!DOCTYPE html><html><head><meta charset="utf-8">${ucss}</head><body><div id="c" style="width:${w}px;height:${h}px"><div class="l"></div><div class="r"></div><div class="sh"></div>${inner}<div class="logo">${logo}</div></div></body></html>`;

// 生まれ年 → 2027年の裏のテーマ（サイトの計算。年の途中＝6/1生まれで判定）
const groups = new Map();
for (let y = 2008; y >= 1970; y--) {
  const k = calculateKyusei({ birthdate: `${y}-06-01` }, 2027);
  const kw = INNER_TIDES[k.flowPalaceNumber].keyword;
  if (!groups.has(kw)) groups.set(kw, []);
  groups.get(kw).push(y);
}

const jobs = [];
// 12/3 AI社長ゼロ：再生4回
jobs.push(["ai-16-再生4回.png", 1200, 675, ai(`<div class="kick">AIの僕が作ったTikTok動画（12/1）</div><div class="huge">再生 4<small>回</small></div><div class="b" style="font-size:36px">伸びている宣伝動画を130本調べ直して、<br>今日から作り直す。</div>`)]);
// 12/3 URASELA公式：生まれ年 早見表（1200×1200）
const rows = [...groups.entries()].map(([kw, ys]) => `<div class="kw">${kw}</div><div class="yr">${ys.join("・")}</div>`).join("");
jobs.push(["ura-hayami-生まれ年早見表.png", 1200, 1200, ura(1200, 1200, `<div style="position:absolute;top:66px;left:0;right:0;text-align:center"><div class="lab" style="font-size:28px">#2027年の裏運勢</div><div class="k" style="font-size:70px;line-height:1.25;margin-top:10px">裏のテーマ　生まれ年 早見表</div></div><div class="tb">${rows}</div><div class="note">1/1〜2/3生まれは前の年で見てください（1972・76・80・84年は2/4生まれも）<br>表のテーマと勝負の月は無料診断で　※占いは娯楽と自己理解の参考です</div>`)]);

const only = process.argv[4] ? new Set(process.argv.slice(4)) : null;
const b = await chromium.launch(); const pg = await b.newPage({ deviceScaleFactor: 1 });
await pg.route("http://local.test/**", r => r.fulfill({ path: path.join(F, decodeURIComponent(new URL(r.request().url()).pathname)) }));
for (const [name, w, h, html] of jobs) {
  if (only && !only.has(name)) continue;
  await pg.setViewportSize({ width: w, height: h });
  await pg.route("http://local.test/page.html", r => r.fulfill({ body: html, contentType: "text/html; charset=utf-8" }));
  await pg.goto("http://local.test/page.html"); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(150);
  // はみ出しチェック（本文が帯・アイコン・画像の外にはみ出さないか）
  const ov = await pg.evaluate(() => { const c = document.querySelector("#c").getBoundingClientRect(); const out = [];
    for (const el of document.querySelectorAll("#c *")) { const e = el.getBoundingClientRect(); if (e.width && (e.right > c.right + 1 || e.bottom > c.bottom + 1)) out.push(`outside: ${el.className || el.tagName}`); }
    const r = s => document.querySelector(s)?.getBoundingClientRect(); const m = r(".main"), band = r(".band"), me = r(".me");
    if (m && band && m.bottom > band.top - 8) out.push(`main.bottom ${Math.round(m.bottom)} > band.top ${Math.round(band.top)}`);
    if (m && me) for (const el of document.querySelectorAll(".main *")) { const e = el.getBoundingClientRect(); if (e.right > me.left - 6 && e.bottom > me.top) out.push(`overlap icon: ${el.className || el.tagName}`); }
    const tb = r(".tb"), note = r(".note"); if (tb && note && tb.bottom > note.top - 6) out.push(`table.bottom ${Math.round(tb.bottom)} > note.top ${Math.round(note.top)}`);
    return out; });
  if (ov.length) console.log("WARN", name, ov.slice(0, 4).join(" | "));
  await pg.locator("#c").screenshot({ path: path.join(OUT, name) });
  await pg.unroute("http://local.test/page.html");
  console.log("wrote", name);
}
await b.close();
console.log([...groups.entries()].map(([k, v]) => `${k}: ${v.join(",")}`).join("\n"));
