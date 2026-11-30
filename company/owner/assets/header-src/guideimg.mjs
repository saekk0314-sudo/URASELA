// オーナー向けの説明図（Remote Control のMac側の設定）。画面はイメージ。項目名は公式の文書（code.claude.com）に出てくるものだけを使う
// 使い方: node guideimg.mjs <フォントを入れたフォルダ> <出力先>
import { createRequire } from "node:module";
import path from "node:path";
const require = createRequire("/home/user/URASELA/package.json");
const { chromium } = require("playwright");
const F = process.argv[2], OUT = process.argv[3];

const css = `<link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/400.css"><link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/500.css"><link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/700.css"><link rel="stylesheet" href="node_modules/@fontsource/noto-sans-jp/900.css">
<style>
body{margin:0;background:#fff}
#c{width:1000px;box-sizing:border-box;padding:44px 40px 36px;background:#F4F3F8;font-family:"Noto Sans JP",sans-serif;color:#1d1b26}
h1{margin:0 0 22px;font:900 44px/1.3 "Noto Sans JP";display:flex;align-items:center;gap:18px}
h1 .no{flex:none;width:62px;height:62px;border-radius:50%;background:#1d1b26;color:#fff;font:900 36px/62px "Noto Sans JP";text-align:center}
.steps{margin:0 0 28px;padding:0;list-style:none;display:grid;gap:12px}
.steps li{font:700 29px/1.45 "Noto Sans JP";display:flex;gap:12px}
.steps li b{flex:none;color:#D93A3F;font:900 32px/1.35 "Noto Sans JP"}
.steps li small{display:block;font:500 23px/1.5 "Noto Sans JP";color:#5b5868}
.mono{font-family:ui-monospace,Menlo,monospace;background:#1d1b26;color:#fff;border-radius:8px;padding:0 10px;font-weight:700}
kbd{display:inline-block;border:2px solid #9c98ad;border-bottom-width:4px;border-radius:8px;padding:0 10px;font:700 24px/1.4 "Noto Sans JP";background:#fff}
.win{position:relative;background:#fff;border-radius:18px;box-shadow:0 10px 30px rgba(30,20,60,.16);overflow:visible;border:1px solid #d9d6e3}
.bar{height:52px;border-bottom:1px solid #e4e1ec;display:flex;align-items:center;padding:0 18px;gap:9px;position:relative;background:#f7f6fa;border-radius:18px 18px 0 0}
.bar i{width:15px;height:15px;border-radius:50%;background:#ff5f57}.bar i:nth-child(2){background:#febc2e}.bar i:nth-child(3){background:#28c840}
.bar .ttl{position:absolute;left:0;right:0;text-align:center;font:700 22px/52px "Noto Sans JP";color:#55525f;pointer-events:none}
.body{display:grid;grid-template-columns:250px 1fr;min-height:200px}
.side{border-right:1px solid #e4e1ec;padding:20px 16px;display:grid;gap:12px;align-content:start;background:#fbfafd;border-radius:0 0 0 18px}
.g{height:20px;border-radius:6px;background:#e7e4ef}
.g.s{width:70%}
.item{position:relative;font:700 24px/1.3 "Noto Sans JP";padding:10px 12px;border-radius:10px}
.main{padding:22px 26px 24px;display:grid;gap:16px;align-content:start}
.main h3{margin:0;font:900 28px/1.3 "Noto Sans JP"}
.row{position:relative;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px 16px;border-radius:12px;border:1px solid #ebe8f2}
.row b{display:block;font:700 22px/1.35 "Noto Sans JP"}
.row small{display:block;font:500 19px/1.4 "Noto Sans JP";color:#6a6677;margin-top:4px}
.dim{opacity:.55}
.tg{flex:none;width:62px;height:34px;border-radius:17px;background:#cfccd9;position:relative}
.tg:after{content:"";position:absolute;left:4px;top:4px;width:26px;height:26px;border-radius:50%;background:#fff}
.tg.on{background:#2f9e5b}.tg.on:after{left:32px}
.hl{outline:5px solid #D93A3F;outline-offset:3px}
.tag{position:absolute;width:52px;height:52px;border-radius:50%;background:#D93A3F;color:#fff;font:900 30px/52px "Noto Sans JP";text-align:center;box-shadow:0 3px 8px rgba(0,0,0,.25);z-index:3}
.say{position:absolute;background:#D93A3F;color:#fff;font:900 21px/1.3 "Noto Sans JP";padding:6px 12px;border-radius:10px;white-space:nowrap;z-index:3}
.list{position:relative;border:1px solid #ebe8f2;border-radius:12px;padding:12px 16px;display:grid;gap:10px;margin-left:22px}
.f{display:flex;align-items:center;gap:12px;font:700 22px/1.3 "Noto Sans JP"}
.f small{font:500 18px/1.3 "Noto Sans JP";color:#6a6677}
.ico{flex:none;width:30px;height:22px;border-radius:4px;background:#7aa7e8;position:relative;top:2px}
.ico:before{content:"";position:absolute;left:0;top:-5px;width:13px;height:7px;border-radius:3px 3px 0 0;background:#7aa7e8}
.add{font:700 21px/1.3 "Noto Sans JP";color:#3b5fc4}
.seg{position:absolute;left:50%;transform:translateX(-50%);display:flex;background:#e9e6f1;border-radius:11px;padding:4px;gap:4px;z-index:2}
.seg span{font:700 20px/1 "Noto Sans JP";padding:9px 18px;border-radius:8px;color:#55525f}
.seg span.on{background:#fff;color:#1d1b26;box-shadow:0 1px 3px rgba(0,0,0,.15)}
.new{position:relative;font:700 23px/1 "Noto Sans JP";padding:12px 14px;border-radius:10px;background:#fff;border:1px solid #dcd8e6}
.card{position:relative;border:1px solid #e1deea;border-radius:12px;padding:14px 18px;display:grid;gap:10px;background:#fcfcfe}
.card .k{display:flex;justify-content:space-between;font:500 21px/1.3 "Noto Sans JP"}
.card .k b{font-family:ui-monospace,Menlo,monospace;font-weight:700}
.prompt{position:relative;border:2px solid #cfcbdc;border-radius:14px;padding:16px 18px;font:700 26px/1.2 ui-monospace,Menlo,monospace}
.prompt:after{content:"";display:inline-block;width:3px;height:28px;background:#1d1b26;vertical-align:-5px;margin-left:4px}
.chips{position:relative;display:flex;gap:10px;align-items:center}
.chip{font:700 20px/1 "Noto Sans JP";padding:10px 14px;border-radius:9px;border:1px solid #d7d3e2;background:#fff;display:flex;gap:8px;align-items:center}
.chip.g2{width:70px;height:20px;background:#eeecf3;border-color:#eeecf3}
.chip .ico{width:22px;height:16px;top:1px}.chip .ico:before{width:10px;height:5px;top:-4px}
.pc{flex:none;width:24px;height:16px;border:3px solid #55525f;border-radius:3px;position:relative;top:-2px}
.pc:after{content:"";position:absolute;left:-7px;right:-7px;bottom:-8px;height:3px;background:#55525f;border-radius:2px}
.sp{flex:1}
.cap{font:500 19px/1.45 "Noto Sans JP";color:#6a6677}
.send{margin-top:24px;background:#1d1b26;color:#fff;border-radius:14px;padding:16px 20px;font:700 26px/1.45 "Noto Sans JP"}
.send b{color:#FFD27A}
.foot{margin-top:14px;font:500 18px/1.55 "Noto Sans JP";color:#6a6677}
</style>`;

const foot = `<div class="foot">画面はイメージです。公式の文書（code.claude.com、2026-11-29に確認）に出てくる項目名をもとに作図しました。アプリの版や日本語表示によって、見た目や言葉が少し違うことがあります。</div>`;

const p1 = `<div id="c">
<h1><span class="no">1</span>設定で、スイッチをオンにする</h1>
<ol class="steps">
<li><b>①</b><span>Claudeアプリを開いて <kbd>command</kbd> ＋ <kbd>,</kbd>（カンマ）<small>または、画面いちばん上の「Claude」→「Settings…」（設定）</small></span></li>
<li><b>②</b><span>左の列の「Claude Code」（または「Code」）を押す</span></li>
<li><b>③</b><span>「Let your phone and claude.ai start sessions here」をオン</span></li>
<li><b>④</b><span>そのすぐ下の一覧に「KYOVEL」があるか見る<small>なければ「追加」から、ホームの直下の「KYOVEL」を選ぶ</small></span></li>
</ol>
<div class="win">
  <div class="bar"><i></i><i></i><i></i><div class="ttl">Settings（設定）</div></div>
  <div class="body">
    <div class="side">
      <div class="g"></div><div class="g s"></div><div class="g"></div><div class="g s"></div>
      <div class="item hl">Claude Code<div class="tag" style="right:-34px;top:-8px">②</div></div>
      <div class="cap" style="margin-top:-4px">（「Code」の場合も）</div>
      <div class="g s"></div><div class="g"></div>
    </div>
    <div class="main">
      <h3>Claude Code</h3>
      <div class="row dim"><div><b>Connect new sessions to Remote Control</b><small>これは別のスイッチ。これだけでは足りない</small></div><div class="tg"></div></div>
      <div class="row hl"><div><b>Let your phone and claude.ai<br>start sessions here</b><small>これをオン</small></div><div class="tg on"></div><div class="tag" style="right:-26px;top:-30px">③</div></div>
      <div class="list hl">
        <div class="f"><span class="ico"></span>KYOVEL <small>/Users/（あなたの名前）/KYOVEL</small></div>
        <div class="add">＋ フォルダを追加</div>
        <div class="tag" style="right:-26px;top:-24px">④</div>
      </div>
      <div class="row dim"><div><b>Prompt suggestions・Browser tools など</b><small>ほかの項目も、同じ画面に並んでいます</small></div><div class="tg"></div></div>
    </div>
  </div>
</div>
<div class="send">送ってほしいもの：<b>③と④が写った、この画面のスクショ</b></div>
${foot}
</div>`;

const p2 = `<div id="c">
<h1><span class="no">2</span>「Code」で、版の数字を確かめる</h1>
<ol class="steps">
<li><b>⑤</b><span>「Code」を押す<small>Chat・Cowork と並んでいる切り替えの中にあります</small></span></li>
<li><b>⑥</b><span>「＋ New」で新しいセッションを開く<small>キーボードなら command ＋ N でもOK</small></span></li>
<li><b>⑦</b><span>入力欄の下で、左を「Local」、その隣を「KYOVEL」にする<small>古い見た目のアプリだと、この2つは入力欄の上にあります</small></span></li>
<li><b>⑧</b><span>入力欄に <span class="mono">/status</span> と打って Enter</span></li>
<li><b>⑨</b><span>「Claude Code」の行の数字が <b style="color:#D93A3F;font-size:32px">2.1.280</b> 以上ならOK<small>フォルダを信頼するか聞かれたら「信頼する」（空のフォルダなので大丈夫）。数字が古ければ「Claude」→「Check for Updates…」のあと、⑥からもう一度</small></span></li>
</ol>
<div class="win">
  <div class="bar"><i></i><i></i><i></i>
    <div class="seg"><span>Chat</span><span>Cowork</span><span class="on hl" style="position:relative">Code</span></div>
    <div class="tag" style="left:612px;top:-20px">⑤</div>
  </div>
  <div class="body">
    <div class="side">
      <div class="new hl">＋ New<div class="tag" style="right:-30px;top:-24px">⑥</div></div>
      <div class="g"></div><div class="g s"></div><div class="g"></div><div class="g s"></div><div class="g"></div>
    </div>
    <div class="main">
      <div class="card">
        <div class="k"><span>（/status の結果）</span><span></span></div>
        <div class="k hl" style="border-radius:6px;padding:4px 64px 4px 6px;position:relative"><span><b style="font-family:'Noto Sans JP';font-weight:900">Claude Code</b></span><b>2.1.○○○</b><div class="tag" style="right:-36px;top:-22px">⑨</div></div>
        <div class="g"></div><div class="g s"></div>
      </div>
      <div class="prompt hl">/status<div class="tag" style="right:-26px;top:-26px">⑧</div></div>
      <div class="chips">
        <span class="hl" style="display:flex;gap:10px;border-radius:9px;position:relative">
          <span class="chip"><span class="pc"></span>Local ▾</span>
          <span class="chip"><span class="ico"></span>KYOVEL ▾</span>
          <div class="tag" style="right:-60px;top:-30px">⑦</div>
        </span>
        <span class="chip g2"></span><span class="sp"></span><span class="chip g2"></span>
      </div>
    </div>
  </div>
</div>
<div class="send">送ってほしいもの：<b>⑨の「Claude Code」の行が写ったスクショ</b><br>（数字だけを文字で送ってもらってもOK）</div>
${foot}
</div>`;

const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 1000, height: 800 }, deviceScaleFactor: 2 });
await pg.route("http://local.test/**", r => r.fulfill({ path: path.join(F, decodeURIComponent(new URL(r.request().url()).pathname)) }));
for (const [file, body] of [["remote-control-1-settings.png", p1], ["remote-control-2-status.png", p2]]) {
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8">${css}</head><body>${body}</body></html>`;
  await pg.route("http://local.test/page.html", r => r.fulfill({ body: html, contentType: "text/html; charset=utf-8" }));
  await pg.goto("http://local.test/page.html"); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(200);
  // 番号の丸が文字に重なっていないか・はみ出していないかを確かめる
  const warn = await pg.evaluate(() => {
    const out = []; const c = document.getElementById("c").getBoundingClientRect();
    const tags = [...document.querySelectorAll(".tag")];
    for (const t of tags) {
      const r = t.getBoundingClientRect();
      if (r.left < c.left || r.right > c.right || r.top < c.top) out.push(`はみ出し ${t.textContent}`);
      for (const el of document.querySelectorAll(".row b,.row small,.f,.add,.item,.new,.prompt,.chip,.card .k span,.card .k b,.seg span,.steps li,.ttl")) {
        if (el.contains(t) || t.contains(el)) continue;
        const e = el.getBoundingClientRect();
        // 文字の範囲（要素の中身の幅）で判定
        const range = document.createRange(); range.selectNodeContents(el); const tr = range.getBoundingClientRect();
        if (!tr.width) continue;
        if (r.left < tr.right && r.right > tr.left && r.top < tr.bottom && r.bottom > tr.top) out.push(`重なり ${t.textContent} × ${el.className || el.tagName}:${el.textContent.slice(0, 14)}`);
      }
    }
    return out;
  });
  if (warn.length) console.log("WARN", file, warn.join(" | "));
  await pg.locator("#c").screenshot({ path: path.join(OUT, file) });
  await pg.unroute("http://local.test/page.html");
}
await b.close(); console.log("images: 2");
