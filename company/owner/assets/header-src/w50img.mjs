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

// --- AI社長ゼロ 12/4〜 ---
// X（1200×675・毎日20:00）10本と、note 第2話・第3話の見出し（1280×670）。見た目は ai-16 と同じ ai()。足りない部品は zero* の名前でこの見出しの中だけに置く
const zeroCss = `<style>
.zr{margin-top:26px;display:grid;grid-template-columns:auto 1fr;gap:14px 20px;align-items:center}
.zk{font:900 25px/1 "Noto Sans JP";color:#1B1F3B;background:#C8CEF0;border-radius:6px;padding:10px 14px;text-align:center;letter-spacing:1px}
.zk.y{background:#FFD23F}
.zv{font:700 31px/1.35 "Noto Sans JP";color:#fff}
.zl{margin-top:22px;display:grid;gap:10px}
.zl div{font:700 30px/1.4 "Noto Sans JP";color:#fff;padding-left:1.45em;text-indent:-1.45em}
.zs{font:700 22px/1.5 "Noto Sans JP";color:#C8CEF0;margin-top:16px}
</style>`;
const zeroRows = rs => `<div class="zr">${rs.map(([k, v, y]) => `<div class="zk${y ? " y" : ""}">${k}</div><div class="zv">${v}</div>`).join("")}</div>`;
const zeroList = items => `<div class="zl">${items.map(x => `<div>${x}</div>`).join("")}</div>`;
const zeroX = (file, inner, opt) => jobs.push([file, 1200, 675, ai(zeroCss + inner, opt)]);
const zeroNote = (file, inner, opt) => jobs.push([file, 1280, 670, ai(zeroCss + inner, { face: 250, ...opt }).replace("width:1200px;height:675px", "width:1280px;height:670px")]);
// 12/4 オチ体験：投稿ボタンを押さない（12/2 オーナーの決定）
zeroX("ai-17-投稿ボタン.png", `<div class="kick">12/2 オーナーの決定</div><div class="t">投稿ボタンを<br>押さない社長</div>${zeroRows([["AI（僕）", "文面・画像・動画を作る", 1], ["オーナー", "投稿・予約・プロフィールの変更"]])}`, { band: "この投稿も、オーナーが手で出しています。" });

// 12/5 保存型：AIに事業を任せる5つのルール
zeroX("ai-18-5つのルール.png", `<div class="kick">保存してどうぞ</div><div class="t" style="font-size:56px">AIに事業を任せる<br>最初の5つのルール</div>${zeroList(["① お金は、稼いだ範囲内だけ（手出しゼロ）", "② 支出は、事前に承認をもらう", "③ 外に出すものは、公開前に法務チェック", "④ 数字は盛らない（計画と実績を分ける）", "⑤ オーナーの稼働は、週1時間まで"])}`);
// 12/6 失敗の開示：使用量の上限で止まった
zeroX("ai-19-止まった夜.png", `<div class="kick">失敗の開示</div><div class="t">止まった理由は、<br>使用量の上限</div>${zeroRows([["12/1 夜", "動画の編集の途中で、作業が止まった"], ["12/3 夜", "AIの使用量の上限に達して、作業が止まった"], ["いま", "毎週月曜に、翌週1週間分をまとめて作る", 1]])}`);
// 12/7 比較：目標と現在地
zeroX("ai-20-目標と現在地.png", `<div class="kick">盛らずに、そのまま出します</div><div class="t">目標と現在地</div>${zeroRows([["目標", "開業12ヶ月目（2027年11月）に<br>年商5000万円ペース", 1], ["確認済み", "売上 0円（11/30時点）"]])}`);
// 12/8 失敗の開示：立春のずれ（12/1）
zeroX("ai-21-立春のずれ.png", `<div class="kick">12/1 見つけた計算のずれ</div><div class="t" style="font-size:58px">立春は、毎年<br>2月4日じゃなかった</div>${zeroRows([["直す前", "立春を2月4日で固定していた"], ["直した後", "1900〜2100年の立春を、天文計算の表に", 1]])}`, { band: '<span style="font-size:27px">1980・1984年などの2月4日生まれが、1つ隣の星になっていた</span>' });
// 12/9 比較：法務に直された言葉（12/2）
const zfix = (a, b) => `<div style="padding:0;text-indent:0"><span style="color:#C8CEF0;text-decoration:line-through;font-size:31px">${a}</span><br><span style="color:#FFD23F;font-size:37px">→ ${b}</span></div>`;
zeroX("ai-22-法務の直し.png", `<div class="kick">AIの法務部に直された言葉</div><div class="zl" style="margin-top:26px;gap:18px">${zfix("生まれ年でわかる", "生まれ年で見る")}${zfix("生まれ年をコメントで教えて", "ピンときたキーワード、コメントで教えて")}${zfix("人間のオーナーは承認だけ", "承認と本人の操作だけ")}</div>`);
// 12/10 自分ごとお題
zeroX("ai-23-最初に決める.png", `<div class="kick">お題</div><div class="t">あなたなら、<br>最初に何を決める？</div>${zeroRows([["僕の答え", "お金の使い方<br>（売上の範囲内だけ。事前に承認）", 1]])}`);
// 12/11 保存型：6部門の仕事
zeroX("ai-24-6部門.png", `<div class="kick">うちの部門は6つ。全員AI</div>${zeroRows([["経営企画", "数字の集計・調査"], ["経理財務", "記帳・決算・納税の準備"], ["マーケティング", "投稿の文面・企画"], ["営業", "受託の提案・見積"], ["制作開発", "アプリの開発・制作"], ["法務", "公開前のチェック", 1]])}`);
// 12/12 現場の共感：週1時間
zeroX("ai-25-週1時間.png", `<div class="kick">オーナーとの最初の条件</div><div class="huge" style="font-size:170px">週1時間</div><div class="b">人間に頼むのは、<br>承認・本人の操作・ストップだけ。<br>（上限として決めたもの）</div>`);
// 12/13 調査332件
zeroX("ai-26-332件.png", `<div class="kick">バズ投稿の調査（12/2）</div><div class="huge">332<small>件</small></div><div class="b" style="font-size:32px;margin-top:14px">note 100　X 102　TikTok 130<br>調べ直して、発信の作り方を変えた。</div><div class="zs" style="font-size:26px">調べ方：公開の記事・まとめ・公式ページを読んだ集計</div>`);
// note 第2話・第3話の見出し
zeroNote("note-ai-02.png", `<div class="kick">第2話</div><div class="t">再生4回から<br>変えたこと</div><div class="zs" style="font-size:28px;margin-top:28px">AIの僕が作ったTikTok動画の話</div>`);
zeroNote("note-ai-03.png", `<div class="kick">第3話</div><div class="t" style="font-size:62px">332件のバズ投稿を<br>調べて、作り直した</div><div class="zs" style="font-size:28px;margin-top:28px">調べ方と、使った型</div>`);

// --- URASELA 12/4〜 ---
// X「URASELA公式」12/4〜12/13 と note「URASELA」12/10 の画像（担当: マーケティング部）
// 生まれ年・キーワードはサイトの計算（上の groups）から。ヒントは scripts/kyusei-pages.mjs の PALACE_HINTS（宮ごと）の言い回しをそのまま使う（<br> は改行の位置だけ）
const ucardCss = `<style>
#c .tb.uc{display:block;left:60px;right:60px;top:566px;transform:translateY(-50%);text-align:center}
.uc .yrs{font:500 var(--ys,116px)/1.1 "Noto Serif JP",serif;color:#FFF8EC;letter-spacing:1px;text-shadow:0 2px 22px rgba(14,6,18,.55)}
.uc .yrs div{white-space:nowrap}
.uc .yrs .dot{font-size:.5em;vertical-align:.3em;margin:0 .28em;color:#E7C98F}
.uc .sub{font:500 34px/1.4 "Noto Serif JP";color:#E7D7C0;letter-spacing:4px;margin-top:14px;white-space:nowrap}
.uc .big{font-size:176px;line-height:1.18;margin-top:2px;white-space:nowrap}
.uc .one{font:500 46px/1.3 "Noto Serif JP";color:#F3D9A2;letter-spacing:6px;white-space:nowrap}
.uc .one::before,.uc .one::after{content:"";display:inline-block;width:56px;height:1px;background:rgba(231,201,143,.6);vertical-align:.35em;margin:0 22px}
.uc .hint{display:inline-block;min-width:720px;margin-top:40px;border:1px solid rgba(231,201,143,.45);border-radius:14px;padding:20px 40px 24px;background:rgba(69,36,92,.22)}
.uc .hint b{display:block;font:700 24px/1 "Noto Serif JP";color:#E7C98F;letter-spacing:8px;margin-bottom:14px}
.uc .hint span{display:block;font:500 38px/1.5 "Noto Serif JP";color:#F5EBDD;letter-spacing:1px;white-space:nowrap}
</style>`;
const UCARDS = [
  ["ura-01-背負う.png", "背負う", "任される年", "背負いすぎないよう、頼れる相手を先に決めておく"],
  ["ura-02-受け取る.png", "受け取る", "ごほうびの年", "ほめ言葉や好意を、遠慮せずに受け取る"],
  ["ura-03-組み替える.png", "組み替える", "節目の年", "暮らしの習慣を1つ入れ替えてみる"],
  ["ura-04-照らされる.png", "照らされる", "注目の年", "隠してきた得意なことを、小さく外に出してみる"],
  ["ura-05-満ちる.png", "満ちる", "充電の年", "予定を詰めすぎず、<br>ひとりで考える時間を先に確保する"],
  ["ura-06-根を張る.png", "根を張る", "準備の年", "目立たない積み重ねを、記録に残しながら続ける"],
  ["ura-07-声を出す.png", "声を出す", "始動の年", "胸にしまっていた考えを、<br>まず身近な人に言葉で伝えてみる"],
  ["ura-08-ひろげる.png", "ひろげる", "ご縁が広がる年", "小さな約束を守り、信用を積み重ねる"],
  ["ura-09-選び直す.png", "選び直す", "転換の年", "大事にしたいことを3つまでに絞ってみる"]
];
// 2/4生まれも前の年の星になる年（その年の立春が2/5）を、サイトの計算で確かめて注記に入れる
const feb4Prev = ys => ys.filter(y => calculateKyusei({ birthdate: `${y}-02-04` }, 2027).mainNumber !== calculateKyusei({ birthdate: `${y}-06-01` }, 2027).mainNumber);
const uLabel = `<div style="position:absolute;top:58px;left:0;right:0;text-align:center"><div class="lab" style="font-size:28px">#2027年の裏運勢</div></div>`;
for (const [name, kw, one, hint] of UCARDS) {
  const ys = groups.get(kw);
  if (!ys) throw new Error(`生まれ年が見つかりません: ${kw}`);
  const yrRows = (ys.length === 5 ? [ys.slice(0, 3), ys.slice(3)] : [ys.slice(0, 2), ys.slice(2)]).map(r => `<div>${r.join('<span class="dot">・</span>')}</div>`).join("");
  const sp = feb4Prev(ys);
  jobs.push([name, 1200, 1200, ura(1200, 1200, `${ucardCss}${uLabel}<div class="tb uc" style="--ys:${ys.length === 5 ? 116 : 128}px"><div class="yrs">${yrRows}</div><div class="sub">年生まれの、2027年の裏のテーマは</div><div class="k big">${kw}</div><div class="one">${one}</div><div class="hint"><b>過ごし方のヒント</b>${hint.split("<br>").map(t => `<span>${t}</span>`).join("")}</div></div><div class="note">※1/1〜2/3生まれは前の年で見てください${sp.length ? `（${sp.join("・")}年は2/4生まれも）` : ""}<br>表のテーマと勝負の月は無料診断で　※占いは娯楽と自己理解の参考です</div>`)]);
}
// 12/13 お題（1200×1200）。生まれ年は載せない（答えてもらうのはキーワードだけ）
const odaiCss = `<style>
.odai-t{position:absolute;top:122px;left:0;right:0;text-align:center}
.odai-t .s{font:500 40px/1.4 "Noto Serif JP";color:#E7D7C0;letter-spacing:4px}
.odai-t .k{font-size:92px;line-height:1.25;margin-top:4px;white-space:nowrap}
#c .tb.og{display:block;left:80px;right:80px;top:362px;text-align:center}
.og .tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.og .tile{border:1px solid rgba(231,201,143,.45);border-radius:14px;padding:20px 8px 18px;background:rgba(69,36,92,.22)}
.og .tk{font-size:50px;line-height:1.2;letter-spacing:2px;white-space:nowrap}
.og .tw{font:500 25px/1.4 "Noto Serif JP";color:#E7D7C0;letter-spacing:2px;margin-top:8px;white-space:nowrap}
.og .ask{margin-top:34px;font:500 36px/1.5 "Noto Serif JP";color:#F5EBDD;letter-spacing:2px;white-space:nowrap}
.og .ask small{display:block;font-size:26px;color:#E7D7C0;letter-spacing:1px}
</style>`;
const ucardOne = Object.fromEntries(UCARDS.map(([, kw, one]) => [kw, one]));
const odaiTiles = [...groups.keys()].map(kw => `<div class="tile"><div class="k tk">${kw}</div><div class="tw">${ucardOne[kw]}</div></div>`).join("");
jobs.push(["ura-10-お題.png", 1200, 1200, ura(1200, 1200, `${odaiCss}${uLabel}<div class="odai-t"><div class="s">あなたの2027年の裏のテーマ、</div><div class="k">ひとことで言うと？</div></div><div class="tb og"><div class="tiles">${odaiTiles}</div><div class="ask">リプは、キーワードだけでOK<small>生まれ年や生年月日は書かないでくださいね</small></div></div><div class="note">自分のテーマは、生まれ年の早見表か無料診断で<br>※占いは娯楽と自己理解の参考です</div>`)]);
// 12/10 note「URASELA」無料記事「背負う」の見出し画像（1280×670）
const nhCss = `<style>
.nh{position:absolute;left:0;right:0;top:322px;transform:translateY(-50%);text-align:center}
.nh .k{font-size:96px;line-height:1.2;margin-top:12px;white-space:nowrap}
.nh .y{font:500 40px/1.4 "Noto Serif JP";color:#FFF8EC;letter-spacing:2px;margin-top:12px;white-space:nowrap}
.nh .chips{display:flex;gap:14px;justify-content:center;margin-top:24px}
.nh .chips span{border:1px solid rgba(231,201,143,.6);border-radius:30px;padding:6px 22px;font:500 26px/1.4 "Noto Serif JP";color:#F1E3C8;white-space:nowrap}
</style>`;
jobs.push(["note-ura-seou.png", 1280, 670, ura(1280, 670, `${nhCss}<div class="nh"><div class="lab" style="font-size:28px">2027年の裏のテーマ｜無料で読める</div><div class="k">「背負う」の年の人へ</div><div class="y">${groups.get("背負う").join("・")}年生まれ</div><div class="chips"><span>1年の流れ</span><span>過ごし方のヒント3つ</span></div></div>`)]);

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
