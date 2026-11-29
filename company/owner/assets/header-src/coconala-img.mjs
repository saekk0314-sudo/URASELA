// ココナラ出品画像（1220×1240）。上下120pxは切れることがあり、右下はバッジが重なるので、要素は中央寄せ・右下は空ける
import { createRequire } from "node:module";
import path from "node:path";
const require = createRequire("/home/user/URASELA/package.json");
const { chromium } = require("playwright");
const F = process.argv[2], OUT = process.argv[3];
const css = `<link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/900.css"><link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/700.css"><link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/500.css"><link rel="stylesheet" href="node_modules/@fontsource/cormorant-garamond/600.css">
<style>body{margin:0}
#c{position:relative;width:1220px;height:1240px;overflow:hidden;font-family:"Noto Sans JP",sans-serif;color:#fff;background:radial-gradient(ellipse at 30% 25%,#3a2466 0%,#1b1640 45%,#0e0c24 100%)}
.stars{position:absolute;inset:0;background-image:radial-gradient(circle,rgba(255,255,255,.55) 1px,transparent 1.6px);background-size:46px 46px;opacity:.22}
.lab{position:absolute;left:90px;top:140px;font:700 32px/1 "Noto Sans JP";color:#E7C98F;letter-spacing:3px}
.lab b{font:600 40px/1 "Cormorant Garamond",serif;letter-spacing:4px;margin-right:14px;color:#F1DDB0}
.t{position:absolute;left:86px;top:200px;font:900 92px/1.16 "Noto Sans JP";letter-spacing:2px;color:#fff}
.t em{font-style:normal;color:#F3D38F}
.sub{position:absolute;left:90px;top:540px;font:700 37px/1.45 "Noto Sans JP";color:#DCD6F2;width:1040px}
.phone{position:absolute;left:96px;top:690px;width:330px;height:370px;border-radius:38px 38px 0 0;background:#0b0a1c;border:6px solid #E7C98F;border-bottom:none;padding:26px 22px 0;box-sizing:border-box}
.scr{background:linear-gradient(180deg,#fdf8ef,#f1e8ff);border-radius:22px 22px 0 0;height:100%;color:#231b3f;padding:22px 20px;box-sizing:border-box;text-align:center}
.scr small{display:block;font:700 18px/1 "Noto Sans JP";color:#7a6aa8;letter-spacing:2px}
.scr .ty{font:900 30px/1.3 "Noto Sans JP";margin:14px 0 12px;color:#2b1f55}
.bar{height:12px;border-radius:6px;background:#e3d9f7;margin:9px 0;overflow:hidden}.bar i{display:block;height:100%;background:linear-gradient(90deg,#b98bf0,#f0c27a)}
.btn{margin-top:16px;border-radius:30px;background:#2b1f55;color:#fff;font:700 20px/1 "Noto Sans JP";padding:13px 0}
.feats{position:absolute;left:470px;top:705px;width:640px;display:grid;gap:22px}
.f{display:flex;align-items:center;gap:20px;background:rgba(255,255,255,.07);border:2px solid rgba(231,201,143,.55);border-radius:18px;padding:18px 24px;font:900 38px/1.25 "Noto Sans JP"}
.f span{flex:none;width:52px;height:52px;border-radius:50%;background:#E7C98F;color:#1b1640;font:900 30px/52px "Noto Sans JP";text-align:center}
.note{position:absolute;left:90px;top:1076px;font:500 24px/1.5 "Noto Sans JP";color:#B9B2D8}
</style>`;
const page = ({ title, sub, screen, feats }) => `<!DOCTYPE html><html><head><meta charset="utf-8">${css}</head><body><div id="c"><div class="stars"></div>
<div class="lab"><b>URASELA Studio</b>診断コンテンツ制作</div>
<div class="t">${title}</div><div class="sub">${sub}</div>
<div class="phone"><div class="scr">${screen}</div></div>
<div class="feats">${feats.map((x, i) => `<div class="f"><span>${i + 1}</span>${x}</div>`).join("")}</div>
<div class="note">画面はイメージです ｜ 制作にAIを活用しています</div></div></body></html>`;
const bars = (a, b, c) => `<div class="bar"><i style="width:${a}%"></i></div><div class="bar"><i style="width:${b}%"></i></div><div class="bar"><i style="width:${c}%"></i></div>`;
const jobs = [
  ["coconala-1.png", page({ title: "シェアしたくなる<br><em>診断コンテンツ</em><br>作ります", sub: "8タイプ診断とシェア画像を、最短7日で。",
    screen: `<small>診断結果</small><div class="ty">ひらめき<br>冒険家タイプ</div>${bars(82, 64, 46)}<div class="btn">結果をシェア</div>`,
    feats: ["8〜16タイプの診断", "結果のシェア画像つき", "スマホで遊べる画面"] })],
  ["coconala-2.png", page({ title: "占い師さん専用<br><em>集客用の診断</em>を<br>作ります", sub: "生年月日×質問で「あなたの◯◯タイプ」。<br>結果から、あなたのLINE公式・鑑定予約へ。",
    screen: `<small>あなたのタイプ</small><div class="ty">月の<br>やすらぎタイプ</div>${bars(70, 88, 52)}<div class="btn">鑑定を予約する</div>`,
    feats: ["生年月日×質問の診断", "LINE・予約への導線", "鑑定スタイルに合わせた言葉"] })],
  ["coconala-3.png", page({ title: "推しとの<br><em>相性診断</em>を<br>作ります", sub: "ご本人の公式企画に。<br>配信・記念日・周年で、ファンと楽しめる。",
    screen: `<small>推しとの相性</small><div class="ty">最高の<br>相棒タイプ</div>${bars(90, 76, 60)}<div class="btn">結果をシェア</div>`,
    feats: ["ファンが答える質問", "配信で使える結果発表", "記念日に合わせた納期相談"] })],
];
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1220, height: 1240 }, deviceScaleFactor: 1 });
await pg.route("http://local.test/**", r => r.fulfill({ path: path.join(F, decodeURIComponent(new URL(r.request().url()).pathname)) }));
for (const [file, html] of jobs) {
  await pg.route("http://local.test/page.html", r => r.fulfill({ body: html, contentType: "text/html; charset=utf-8" }));
  await pg.goto("http://local.test/page.html"); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(150);
  const over = await pg.evaluate(() => { const o = []; const c = document.getElementById("c").getBoundingClientRect();
    for (const el of document.querySelectorAll(".t,.sub,.feats,.phone,.note,.lab")) { const r = el.getBoundingClientRect(); if (r.top < 120 || r.bottom > 1120) o.push(`${el.className} ${Math.round(r.top)}-${Math.round(r.bottom)}`); if (r.right > 1130 && r.bottom > 1000) o.push(`右下 ${el.className}`); } return o; });
  if (over.length) console.log("WARN", file, over.join(" | "));
  await pg.locator("#c").screenshot({ path: path.join(OUT, file) });
  await pg.unroute("http://local.test/page.html");
}
await b.close(); console.log("images:", jobs.length);
