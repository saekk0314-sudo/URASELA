import { createRequire } from "node:module"; import path from "node:path"; import fs from "node:fs";
const require = createRequire("/home/user/URASELA/package.json"); const { chromium } = require("playwright");
const DIST = "/home/user/URASELA/dist", OUT = process.argv[2];
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const pg = await ctx.newPage();
await pg.route("http://local.test/**", r => { let u = decodeURIComponent(new URL(r.request().url()).pathname); if (u.endsWith("/")) u += "index.html";
  const f = path.join(DIST, u); if (fs.existsSync(f)) r.fulfill({ path: f }); else r.fulfill({ status: 404, body: "" }); });
// 診断の入力と質問
await pg.goto("http://local.test/"); await pg.waitForTimeout(600);
await pg.locator("[data-action=start]:visible").first().click(); await pg.waitForTimeout(800);
await pg.screenshot({ path: `${OUT}/q-1.png` });
const html = await pg.evaluate(() => document.body.innerText.slice(0, 300)); console.log("screen:", html.replace(/\n/g, " / "));
// 年運：結果の上部と月の流れ
await pg.goto("http://local.test/2027/"); await pg.waitForSelector("#year-form");
await pg.screenshot({ path: `${OUT}/y-0.png` });
await pg.fill('#year-form input[name="birthdate"]', "1995-04-12"); await pg.click('#year-form button[type="submit"]');
await pg.waitForSelector(".year-body"); await pg.waitForTimeout(500);
await pg.evaluate(() => document.querySelector("#year-fortune")?.scrollIntoView()); await pg.waitForTimeout(300);
await pg.screenshot({ path: `${OUT}/y-1.png` });
await pg.evaluate(() => window.scrollBy(0, 700)); await pg.waitForTimeout(300);
await pg.screenshot({ path: `${OUT}/y-2.png` });
await b.close(); console.log("ok");
