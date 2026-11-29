import { createRequire } from "node:module"; import path from "node:path";
const require = createRequire("/home/user/URASELA/package.json"); const { chromium } = require("playwright");
const F = process.argv[2], OUT = process.argv[3];
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/900.css"><link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/700.css"><link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/500.css"><link rel="stylesheet" href="node_modules/@fontsource/cormorant-garamond/600.css">
<style>body{margin:0}#c{position:relative;width:1220px;height:1240px;overflow:hidden;font-family:"Noto Sans JP";color:#fff;background:radial-gradient(ellipse at 30% 20%,#3a2466 0%,#1b1640 45%,#0e0c24 100%)}
.lab{position:absolute;left:90px;top:140px;font:700 30px/1 "Noto Sans JP";color:#E7C98F;letter-spacing:3px}.lab b{font:600 38px/1 "Cormorant Garamond";letter-spacing:4px;margin-right:12px;color:#F1DDB0}
.t{position:absolute;left:86px;top:192px;font:900 66px/1.2 "Noto Sans JP"}.t em{font-style:normal;color:#F3D38F}
.sub{position:absolute;left:90px;top:360px;font:700 30px/1.5 "Noto Sans JP";color:#DCD6F2}
.row{position:absolute;left:90px;top:470px;width:1000px;display:flex;justify-content:space-between}
.ph{width:300px;text-align:center}.ph img{width:300px;height:470px;object-fit:cover;object-position:top;border-radius:30px;border:6px solid #E7C98F;box-sizing:border-box;background:#0b0a1c}
.ph span{display:block;margin-top:12px;font:700 25px/1.35 "Noto Sans JP";color:#fff}.ph small{display:block;font:500 19px/1.4 "Noto Sans JP";color:#C8C1E6;margin-top:2px}
.note{position:absolute;left:90px;top:1076px;font:500 24px/1.5 "Noto Sans JP";color:#B9B2D8}</style></head><body><div id="c">
<div class="lab"><b>URASELA Studio</b>制作実績</div>
<div class="t">診断Webアプリ<br><em>「URASELA（ウラセラ）」</em></div>
<div class="sub">5つの占術×24問で、表の自分と裏の自分を診断（256通り）。<br>自前で開発・運営しています。</div>
<div class="row"><div class="ph"><img src="q-1.png"><span>診断の入力</span><small>端末の中だけで計算</small></div><div class="ph"><img src="y-0.png"><span>2027年の運勢</span><small>生年月日だけで出る年運</small></div><div class="ph"><img src="y-1.png"><span>年運の結果</span><small>表と裏のテーマ・12ヶ月の流れ</small></div></div>
<div class="note">実際の画面 ｜ 制作にAIを活用しています</div></div></body></html>`;
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1220, height: 1240 } });
await pg.route("http://local.test/**", r => r.fulfill({ path: path.join(F, decodeURIComponent(new URL(r.request().url()).pathname)) }));
await pg.route("http://local.test/page.html", r => r.fulfill({ body: html, contentType: "text/html; charset=utf-8" }));
await pg.goto("http://local.test/page.html"); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(300);
const over = await pg.evaluate(() => [...document.querySelectorAll(".t,.sub,.row,.note,.lab")].map(e => { const r = e.getBoundingClientRect(); return (r.top < 120 || r.bottom > 1120 || (r.right > 1130 && r.bottom > 1000)) ? `${e.className} ${Math.round(r.top)}-${Math.round(r.bottom)}` : ""; }).filter(Boolean));
if (over.length) console.log("WARN", over.join(" | "));
await pg.locator("#c").screenshot({ path: path.join(OUT, "portfolio-urasela.png") }); await b.close(); console.log("ok");
