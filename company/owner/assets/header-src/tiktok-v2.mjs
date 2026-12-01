// TikTok用の本格版（v2）：「2000〜2008年生まれ、自分の年で止めて」型。1080×1920・30fps・約36秒。
// 映像は1フレームずつ描く（背景のオーロラと光の粒が動き続け、文字は跳ねて出る）。BGMと効果音は tiktok-audio.py で合成。
// ナレーションは、Macの読み上げで作って重ねる前提（声のタイミングは cues.json に書き出す）。
// 使い方: node tiktok-v2.mjs <フォントのフォルダ> <出力フォルダ>
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { calculateKyusei } from "../../../../src/engine.js";
import { INNER_TIDES } from "../../../../src/data.js";

const require = createRequire("/home/user/URASELA/package.json");
const { chromium } = require("playwright");
const F = process.argv[2], OUT = process.argv[3];
mkdirSync(OUT, { recursive: true });
const FRAMES = path.join(OUT, "frames");
rmSync(FRAMES, { recursive: true, force: true });
mkdirSync(FRAMES, { recursive: true });

const FPS = 30, HOOK = 3.2, TITLE_END = 5.0, CARD = 3.0;
// 若い順に見せる（TikTokの利用者に多い世代から）
const YEARS = [2008, 2007, 2006, 2005, 2004, 2003, 2002, 2001, 2000];
const SHORT = { 背負う: "任される年", 受け取る: "ごほうびの年", 組み替える: "節目の年", 照らされる: "注目の年", 満ちる: "充電の年", 根を張る: "準備の年", 声を出す: "始動の年", ひろげる: "ご縁が広がる年", 選び直す: "転換の年" };
const cards = YEARS.map(y => {
  const k = calculateKyusei({ birthdate: `${y}-06-01` }, 2027);
  const keyword = INNER_TIDES[k.flowPalaceNumber].keyword;
  return { year: y, star: k.main.name, label: k.flow.label, keyword, short: SHORT[keyword] };
});
const CTA_START = TITLE_END + CARD * cards.length;
const TOTAL = CTA_START + 4.0;

// ナレーションの台本（開始秒と文）。Macの読み上げで作る
const cues = [
  { at: 0.15, text: "2000年から2008年生まれの人、自分の生まれ年で止めて。" },
  { at: HOOK + 0.1, text: "2027年、あなたの裏の運勢。" },
  ...cards.map((c, i) => ({ at: TITLE_END + i * CARD + 0.25, text: `${c.year}年生まれは、「${c.keyword}」。${c.short}。` })),
  { at: CTA_START + 0.2, text: "表のテーマと勝負の月は、生年月日で無料診断。プロフィールから見てね。" }
];
writeFileSync(path.join(OUT, "cues.json"), JSON.stringify({ total: TOTAL, cues }, null, 1));

const css = `<link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/900.css"><link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/700.css"><link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/500.css"><link rel="stylesheet" href="node_modules/@fontsource/cormorant-garamond/600.css">
<style>
body{margin:0;background:#000}
#c{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:"Noto Sans JP",sans-serif;color:#fff;background:#0b0820}
canvas{position:absolute;inset:0}
.layer{position:absolute;left:0;top:0;width:1080px;height:1920px}
.brand{position:absolute;left:0;right:0;top:150px;text-align:center;font:600 44px/1 "Cormorant Garamond",serif;letter-spacing:10px;color:#F1DDB0;opacity:.9}
.hook1{position:absolute;left:60px;right:60px;top:560px;text-align:center;font:900 112px/1.15 "Noto Sans JP";letter-spacing:1px;text-shadow:0 8px 40px rgba(0,0,0,.6)}
.hook1 em{font-style:normal;color:#FFD86B}
.hook2{position:absolute;left:60px;right:60px;top:900px;text-align:center;font:900 76px/1.3 "Noto Sans JP";color:#fff;background:linear-gradient(90deg,#ff3d77,#7a5cff);border-radius:22px;padding:18px 10px}
.title1{position:absolute;left:0;right:0;top:600px;text-align:center;font:700 70px/1.2 "Noto Sans JP";color:#DCD6F2}
.title2{position:absolute;left:0;right:0;top:700px;text-align:center;font:900 190px/1.1 "Noto Sans JP";color:#FFD86B;text-shadow:0 0 50px rgba(255,200,90,.55)}
.dots{position:absolute;left:0;right:0;top:250px;display:flex;justify-content:center;gap:14px}
.dots i{width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.25)}
.dots i.on{background:#FFD86B;box-shadow:0 0 18px #FFD86B}
.card{position:absolute;left:70px;right:70px;top:380px;height:1060px;border-radius:44px;background:linear-gradient(160deg,rgba(255,255,255,.12),rgba(255,255,255,.04));border:3px solid rgba(255,216,107,.55);box-shadow:0 30px 80px rgba(0,0,0,.45)}
.year{position:absolute;left:0;right:0;top:90px;text-align:center;font:900 150px/1 "Noto Sans JP";letter-spacing:2px}
.year small{font-size:70px;margin-left:6px}
.star{position:absolute;left:0;right:0;top:300px;text-align:center}
.star span{display:inline-block;padding:14px 34px;border:3px solid #FFD86B;border-radius:60px;font:900 50px/1 "Noto Sans JP";color:#FFD86B}
.klabel{position:absolute;left:0;right:0;top:430px;text-align:center;font:700 52px/1 "Noto Sans JP";color:#DCD6F2}
.kw{position:absolute;left:0;right:0;top:520px;text-align:center;font:900 200px/1.1 "Noto Sans JP";color:#FFD86B;text-shadow:0 0 60px rgba(255,200,90,.6)}
.short{position:absolute;left:0;right:0;top:800px;text-align:center;font:900 78px/1.2 "Noto Sans JP"}
.note{position:absolute;left:0;right:0;top:960px;text-align:center;font:500 32px/1.4 "Noto Sans JP";color:#B9B2D8}
.cta1{position:absolute;left:60px;right:60px;top:520px;text-align:center;font:900 78px/1.3 "Noto Sans JP"}
.cta2{position:absolute;left:60px;right:60px;top:760px;text-align:center;font:900 130px/1.15 "Noto Sans JP";color:#FFD86B;text-shadow:0 0 50px rgba(255,200,90,.55)}
.cta3{position:absolute;left:0;right:0;top:1090px;text-align:center}
.cta3 span{display:inline-block;padding:20px 40px;border-radius:60px;background:#fff;color:#1b1640;font:900 52px/1 "Noto Sans JP"}
.disc{position:absolute;left:60px;right:60px;top:1300px;text-align:center;font:500 30px/1.5 "Noto Sans JP";color:#B9B2D8}
</style>`;

const html = `<!DOCTYPE html><html><head><meta charset="utf-8">${css}</head><body><div id="c">
<canvas id="bg" width="1080" height="1920"></canvas>
<div class="brand">URASELA</div>
<div id="hook" class="layer"><div class="hook1"><em>2000〜2008年</em><br>生まれの人</div><div class="hook2">自分の年で止めて👇</div></div>
<div id="title" class="layer"><div class="title1">2027年、あなたの</div><div class="title2">裏の運勢</div></div>
<div id="cards" class="layer"><div class="dots">${cards.map(() => "<i></i>").join("")}</div>
${cards.map((c, i) => `<div class="card" data-i="${i}"><div class="year">${c.year}<small>年生まれ</small></div><div class="star"><span>${c.star}・${c.label}</span></div><div class="klabel">2027年のキーワード</div><div class="kw" ${c.keyword.length >= 5 ? 'style="font-size:165px;top:540px"' : ""}>${c.keyword}</div><div class="short">${c.short}</div><div class="note">※1/1〜2/3生まれは、前の年で見てね</div></div>`).join("")}</div>
<div id="cta" class="layer"><div class="cta1">あなたの表のテーマと<br>勝負の月は？</div><div class="cta2">生年月日で<br>無料診断</div><div class="cta3"><span>urasela.pages.dev/2027</span></div><div class="disc">※占いは娯楽と自己理解のための参考情報です<br>※九星気学の計算をもとに、AIを活用して作成しています</div></div>
</div>
<script>
const T = { HOOK:${HOOK}, TITLE_END:${TITLE_END}, CARD:${CARD}, CTA:${CTA_START}, N:${cards.length} };
const cv = document.getElementById("bg"), g = cv.getContext("2d");
// 光の粒（毎回同じ動きになるよう、乱数は固定）
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const P = Array.from({length: 140}, () => ({ x: rnd()*1080, y: rnd()*1920, r: 1 + rnd()*3.2, v: 18 + rnd()*60, ph: rnd()*6.28 }));
const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
const easeOut = x => 1 - Math.pow(1 - clamp(x,0,1), 3);
const back = x => { x = clamp(x,0,1); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3*Math.pow(x-1,3) + c1*Math.pow(x-1,2); };
function bg(t){
  const grd = g.createLinearGradient(0,0,0,1920); grd.addColorStop(0,"#160f38"); grd.addColorStop(1,"#07051a");
  g.fillStyle = grd; g.fillRect(0,0,1080,1920);
  const blobs = [[540+260*Math.sin(t*0.5), 520+160*Math.cos(t*0.37), 620, "rgba(122,92,255,0.40)"],[300+200*Math.cos(t*0.42), 1300+180*Math.sin(t*0.31), 560, "rgba(255,61,119,0.26)"],[820+160*Math.sin(t*0.29+1), 1000+220*Math.cos(t*0.45), 520, "rgba(255,216,107,0.18)"]];
  for (const [x,y,r,col] of blobs){ const rg = g.createRadialGradient(x,y,0,x,y,r); rg.addColorStop(0,col); rg.addColorStop(1,"rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(0,0,1080,1920); }
  for (const p of P){ const y = (p.y - p.v*t) % 1920; const yy = y < 0 ? y + 1920 : y; const a = 0.35 + 0.65*Math.abs(Math.sin(t*2 + p.ph)); g.beginPath(); g.arc(p.x + 12*Math.sin(t+p.ph), yy, p.r, 0, 6.28); g.fillStyle = "rgba(255,240,210,"+a.toFixed(3)+")"; g.fill(); }
}
function show(el, on){ el.style.display = on ? "block" : "none"; }
window.render = function(t){
  bg(t);
  const hook = document.getElementById("hook"), title = document.getElementById("title"), cardsL = document.getElementById("cards"), cta = document.getElementById("cta");
  show(hook, t < T.HOOK); show(title, t >= T.HOOK && t < T.TITLE_END); show(cardsL, t >= T.TITLE_END && t < T.CTA); show(cta, t >= T.CTA);
  if (t < T.HOOK){
    const h1 = hook.children[0], h2 = hook.children[1];
    const s = 1.6 - 0.6*back(t/0.45); const shake = t < 0.6 ? Math.sin(t*90)*8*(1 - t/0.6) : 0;
    h1.style.transform = "translateX("+shake+"px) scale("+s+")"; h1.style.opacity = clamp(t/0.12,0,1);
    const u = easeOut((t-0.5)/0.35); h2.style.opacity = u; h2.style.transform = "translateY("+(60*(1-u))+"px) scale("+(1+0.04*Math.sin(t*8))+")";
  } else if (t < T.TITLE_END){
    const tt = t - T.HOOK; const a = title.children[0], b = title.children[1];
    a.style.opacity = easeOut(tt/0.3); a.style.transform = "translateY("+(30*(1-easeOut(tt/0.3)))+"px)";
    const s = 0.4 + 0.6*back((tt-0.2)/0.45); b.style.opacity = clamp((tt-0.2)/0.15,0,1); b.style.transform = "scale("+s+")";
  } else if (t < T.CTA){
    const idx = Math.min(T.N-1, Math.floor((t - T.TITLE_END)/T.CARD)); const lt = t - T.TITLE_END - idx*T.CARD;
    [...cardsL.querySelectorAll(".dots i")].forEach((d,i) => d.className = i === idx ? "on" : "");
    cardsL.querySelectorAll(".card").forEach((c,i) => {
      if (i !== idx){ c.style.display = "none"; return; }
      c.style.display = "block";
      const inX = 1200*(1 - easeOut(lt/0.28)); const outX = lt > T.CARD - 0.22 ? -1200*easeOut((lt-(T.CARD-0.22))/0.22) : 0;
      const skew = lt < 0.28 ? -12*(1 - lt/0.28) : (outX ? 12*easeOut((lt-(T.CARD-0.22))/0.22) : 0);
      c.style.transform = "translateX("+(inX+outX)+"px) skewX("+skew+"deg)";
      const kw = c.querySelector(".kw"); const k = back((lt-0.3)/0.4); kw.style.opacity = clamp((lt-0.3)/0.1,0,1); kw.style.transform = "scale("+(0.5+0.5*k)+")";
      kw.style.textShadow = "0 0 "+(40+30*Math.abs(Math.sin(lt*5)))+"px rgba(255,200,90,0.65)";
      const sh = c.querySelector(".short"); const u = easeOut((lt-0.75)/0.3); sh.style.opacity = u; sh.style.transform = "translateY("+(40*(1-u))+"px)";
      const yr = c.querySelector(".year"); yr.style.transform = "scale("+(1 + 0.06*Math.max(0, 1 - lt/0.3))+")";
    });
  } else {
    const tt = t - T.CTA; const [c1,c2,c3,d] = cta.children;
    c1.style.opacity = easeOut(tt/0.3); c2.style.opacity = clamp((tt-0.35)/0.15,0,1); c2.style.transform = "scale("+(0.5+0.5*back((tt-0.35)/0.45))+")";
    c3.style.opacity = easeOut((tt-0.9)/0.3); c3.style.transform = "translateY("+(30*(1-easeOut((tt-0.9)/0.3)))+"px) scale("+(1+0.03*Math.sin(tt*6))+")";
    d.style.opacity = easeOut((tt-1.2)/0.4);
  }
};
</script></body></html>`;

const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await pg.route("http://local.test/**", r => r.fulfill({ path: path.join(F, decodeURIComponent(new URL(r.request().url()).pathname)) }));
await pg.route("http://local.test/page.html", r => r.fulfill({ body: html, contentType: "text/html; charset=utf-8" }));
await pg.goto("http://local.test/page.html");
await pg.evaluate(() => document.fonts.ready);
await pg.waitForTimeout(300);
const count = Math.round(TOTAL * FPS);
for (let f = 0; f < count; f += 1) {
  await pg.evaluate(t => window.render(t), f / FPS);
  await pg.locator("#c").screenshot({ path: path.join(FRAMES, `${String(f).padStart(5, "0")}.jpg`), type: "jpeg", quality: 90 });
}
await b.close();
const audio = path.join(OUT, "bgm.wav");
execFileSync("python3", [path.join(path.dirname(new URL(import.meta.url).pathname), "tiktok-audio.py"), audio, String(TOTAL), String(TITLE_END), String(CARD), String(cards.length)], { stdio: "inherit" });
const video = path.join(OUT, "tiktok-v2-noVoice.mp4");
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(FPS), "-i", path.join(FRAMES, "%05d.jpg"), "-i", audio,
  "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", video]);
console.log("video:", video, "frames:", count, "cues:", cues.length);
