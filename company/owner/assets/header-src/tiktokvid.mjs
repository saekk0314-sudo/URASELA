// TikTok用の縦型動画（1080×1920・15秒・無音）を、本命星9タイプ分つくる（A-026）。
// 文言の値（宮・流れ・裏のテーマ）はサイトの計算（src/engine.js・src/data.js）から取るので、サイト・X・九星ページと食い違わない。
// 使い方: node tiktokvid.mjs <フォントを入れたフォルダ> <出力先>
// TikTokの画面の文字やボタンに隠れないよう、文字は上〜中央に置き、下400px・右160pxは空ける。
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { calculateKyusei } from "../../../../src/engine.js";
import { INNER_TIDES } from "../../../../src/data.js";

const require = createRequire("/home/user/URASELA/package.json");
const { chromium } = require("playwright");
const F = process.argv[2], OUT = process.argv[3];
mkdirSync(OUT, { recursive: true });
const YEAR = 2027;

const stars = [];
for (let n = 1; n <= 9; n += 1) {
  for (let y = 1990; y < 2000; y += 1) {
    const k = calculateKyusei({ birthdate: `${y}-06-01` }, YEAR);
    if (k.mainNumber === n) {
      const tide = INNER_TIDES[k.flowPalaceNumber];
      // 裏のテーマの説明文は「心の奥は「◯◯」のモード。」を除いた後半だけを使う
      const tideShort = tide.text.replace(/^心の奥は「[^」]+」のモード。/, "");
      stars.push({ n, name: k.main.name, palace: k.flow.palace, label: k.flow.label, keyword: tide.keyword, tideShort });
      break;
    }
  }
}

const css = `<link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/900.css"><link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/700.css"><link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/500.css"><link rel="stylesheet" href="node_modules/@fontsource/cormorant-garamond/600.css">
<style>
body{margin:0}
#c{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:"Noto Sans JP",sans-serif;color:#fff;background:radial-gradient(ellipse at 30% 20%,#3a2466 0%,#1b1640 45%,#0b0a1e 100%)}
.stars{position:absolute;inset:0;background-image:radial-gradient(circle,rgba(255,255,255,.6) 1.2px,transparent 2px);background-size:54px 54px;opacity:.22}
.brand{position:absolute;left:90px;top:170px;font:600 46px/1 "Cormorant Garamond",serif;letter-spacing:8px;color:#F1DDB0}
.kicker{position:absolute;left:90px;top:300px;font:700 44px/1.3 "Noto Sans JP";color:#E7C98F;letter-spacing:4px}
.big{position:absolute;left:84px;top:390px;width:880px;font:900 128px/1.18 "Noto Sans JP";letter-spacing:2px}
.big em{font-style:normal;color:#F3D38F}
.sub{position:absolute;left:90px;width:860px;font:700 54px/1.5 "Noto Sans JP";color:#DCD6F2}
.pill{display:inline-block;padding:14px 30px;border:3px solid #E7C98F;border-radius:60px;font:900 50px/1 "Noto Sans JP";color:#F3D38F}
.key{position:absolute;left:84px;top:640px;width:880px;font:900 190px/1.1 "Noto Sans JP";color:#F3D38F;letter-spacing:6px}
.note{position:absolute;left:90px;top:1300px;font:500 34px/1.5 "Noto Sans JP";color:#B9B2D8}
</style>`;

const scenes = s => [
  `<div class="brand">URASELA</div>
   <div class="kicker">${YEAR}年 本命星別</div>
   <div class="big"><em>${s.name}</em>の<br>人へ</div>
   <div class="sub" style="top:820px">${YEAR}年の<br>“裏のテーマ”、<br>知っていますか？</div>`,
  `<div class="brand">URASELA</div>
   <div class="kicker">${YEAR}年の${s.name}</div>
   <div class="sub" style="top:390px"><span class="pill">${s.palace}・${s.label}</span></div>
   <div class="sub" style="top:540px;font-size:48px;color:#E7C98F">裏のテーマ</div>
   <div class="key"${s.keyword.length >= 5 ? ' style="font-size:160px"' : ""}>${s.keyword}</div>
   <div class="sub" style="top:900px">${s.tideShort}</div>`,
  `<div class="brand">URASELA</div>
   <div class="kicker">表のテーマと勝負の月は</div>
   <div class="big" style="font-size:104px">生年月日で<br><em>無料診断</em></div>
   <div class="sub" style="top:740px">登録不要。<br>urasela.pages.dev/2027/</div>
   <div class="note">※占いは娯楽と自己理解のための参考情報です<br>※九星気学の計算をもとに、AIを活用して作成しています<br>※入力した生年月日は、ブラウザの外に送りません</div>`
];

const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await pg.route("http://local.test/**", r => r.fulfill({ path: path.join(F, decodeURIComponent(new URL(r.request().url()).pathname)) }));
for (const s of stars) {
  const frames = [];
  for (const [i, body] of scenes(s).entries()) {
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8">${css}</head><body><div id="c"><div class="stars"></div>${body}</div></body></html>`;
    await pg.route("http://local.test/page.html", r => r.fulfill({ body: html, contentType: "text/html; charset=utf-8" }));
    await pg.goto("http://local.test/page.html");
    await pg.evaluate(() => document.fonts.ready);
    await pg.waitForTimeout(120);
    // 文字がTikTokの操作ボタン（右下）や説明文（下）に重ならないか
    const warn = await pg.evaluate(() => [...document.querySelectorAll(".brand,.kicker,.big,.sub,.key,.note")]
      .filter(el => { const r = el.getBoundingClientRect(); return r.bottom > 1520 || r.right > 1000; })
      .map(el => el.className));
    const keyOverlap = await pg.evaluate(() => { const k = document.querySelector(".key"); const subs = [...document.querySelectorAll(".sub")]; if (!k) return false; const kr = k.getBoundingClientRect(); return subs.some(el => { const r = el.getBoundingClientRect(); return r.top < kr.bottom && r.bottom > kr.top; }); });
    if (keyOverlap) warn.push("key-overlap");
    if (warn.length) console.log("WARN", s.name, i + 1, warn.join(","));
    const file = path.join(OUT, `frame-${s.n}-${i + 1}.png`);
    await pg.locator("#c").screenshot({ path: file });
    await pg.unroute("http://local.test/page.html");
    frames.push(file);
  }
  // 1枚5秒・ゆっくり寄る・0.5秒でつなぐ・無音の音声トラックつき（再生環境の相性のため）
  const out = path.join(OUT, `tiktok-${s.n}-${s.name}.mp4`);
  const zoom = i => `[${i}:v]scale=1188:2112,zoompan=z='min(zoom+0.0006,1.06)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=165:s=1080x1920:fps=30,setsar=1[v${i}]`;
  const filter = [zoom(0), zoom(1), zoom(2),
    "[v0][v1]xfade=transition=fade:duration=0.5:offset=5[x1]",
    "[x1][v2]xfade=transition=fade:duration=0.5:offset=10,format=yuv420p[v]"].join(";");
  execFileSync("ffmpeg", ["-y", "-loglevel", "error",
    "-loop", "1", "-t", "5.5", "-i", frames[0],
    "-loop", "1", "-t", "5.5", "-i", frames[1],
    "-loop", "1", "-t", "5.5", "-i", frames[2],
    "-f", "lavfi", "-t", "15.5", "-i", "anullsrc=channel_layout=stereo:sample_rate=44100",
    "-filter_complex", filter, "-map", "[v]", "-map", "3:a",
    "-c:v", "libx264", "-preset", "medium", "-crf", "22", "-r", "30", "-c:a", "aac", "-b:a", "96k", "-shortest", "-movflags", "+faststart", out]);
  console.log("video:", path.basename(out));
}
await b.close();
