# MacでClaudeにChromeを操作させる準備（A-028 承認済み 2026-11-29・Maxを待たない）

> 作成: CEO（AI）/ 2026-11-24。公式の情報（Claudeヘルプ・Claude Codeの文書）をもとにした手順。画面の名前が違ったらスクショを送ってください。
> Chromeを操作する機能（Claude in Chrome）は Pro 以上で使える。画面を何度も読み取るので使用量が多く、実際に回すならMaxのほうが止まりにくい。

## できるようになること・ならないこと

- **できる**：noteへの下書きの貼り付け、Xの予約投稿の入力、ココナラの出品の入力など、毎週くり返す入力作業
- **オーナーが続けてやる**：ログイン、2段階認証、本人確認、CAPTCHA（Claudeはそこで止まって、オーナーに頼む）
- **任せる範囲（A-028）**：各サービスの管理画面を見ること（noteの売上・ビュー、Xのアナリティクスと予約一覧、ココナラの管理画面とメッセージ、Cloudflareのアクセス）と、**下書き保存まで**
- **しないこと**：投稿・公開・予約の確定・送信（ココナラのメッセージや見積り提案を含む）・購入・フォロー/いいね/リポスト・アカウントや支払いの設定変更。ボタンを押すのはオーナー
- 操作は非公開リポジトリの `ops/browser-log.md` に記録する

## A. いちばん簡単な方法：Chromeの横に出るClaude（サイドパネル）

1. Chromeウェブストアで「Claude」（Claude in Chrome）を開き、「Chromeに追加」を押す
   - https://chromewebstore.google.com/detail/claude/fcoeoabgfenejglbffodgkkbkcdhcgfn
2. 出てきた画面で、Claudeのアカウントでログインする（いつものClaudeと同じアカウント）
3. パズルのピースのアイコン → 「Claude」の横のピンを押して、ツールバーに固定する
4. **KYOVEL用に Chrome のプロフィールを分ける**（右上の人のアイコン → 追加）。事業用のアカウント（note・X・ココナラ）だけでログインしておく
5. サイドパネルの動き方を **「操作の前に確認する」** に切り替える（最初は自動で進む設定になっているため）
6. 使い方：Chromeのツールバーの Claude のアイコンを押す → CEOが用意した「頼み方の文面」を貼る → 画面の動きを見守る

Claudeのデスクトップアプリには、インストール不要の内蔵ブラウザもある（順次使えるようになっている）。どちらを使うかは、アプリの 設定 → Cowork → Preferred browser で選べる。

## B. CEO（このチャット）から直接動かす方法：Remote Control

1. Claudeのデスクトップアプリ（Mac）を入れて、ログインする
2. 設定 → Claude Code（または Code）で、**「Let your phone and claude.ai start sessions here」をオン**にし、**そのスイッチのすぐ下の一覧**に作業用のフォルダを1つ追加する（おすすめ：ホームの直下に作った「KYOVEL」フォルダ。ホームフォルダそのものは選べない。iCloudで同期している「デスクトップ」「書類」の中は避ける）
   - 同じ画面の「Connect new sessions to Remote Control」は別のスイッチ（Macで始めた会話をほかの端末から見るためのもの）。これだけでは足りない
   - Mac内の Claude Code が **2.1.280 以降** であること。確かめ方：アプリの「Code」タブで、場所を「Local」、フォルダを「KYOVEL」にして `/status` と送り、「Claude Code」の行を見る。古ければ「Claude」→「Check for Updates…」のあと新しいセッションを開く（それでも古ければ、設定 → This computer → System、または 設定 → Desktop app の Release channel を Latest に）
3. CEOに「つないだ」と送る → こちらから接続をお願いする画面がMacに出るので、許可する
4. Macとアプリが起動している間だけ、CEOがMacのブラウザを使える。終わったら、アプリから接続を切れる

### つながらないとき（2026-11-29 に実際に起きた）

CEOの側で「フォルダは一覧にあるが、Macがクラウドのセッションに渡していない（理由は返ってこない）」と出ることがある。よくある原因は次の2つ。**原因は確実ではないので、直しても使えないことがある。**

1. **アプリが古い** → メニューバーの「Claude」→「Check for Updates…」で更新し、アプリを開き直す（起動時にも自動で更新される）
2. **フォルダの場所** → ホームフォルダ直下の「.」で始まる隠しフォルダの中と、「ライブラリ」の中は使えない。iCloud Drive の中も、Macの中ではライブラリの中に置かれている。iCloudの「デスクトップと書類フォルダ」を同期していると、デスクトップと書類もiCloud Driveに置かれる（Finderの左の列で「iCloud」の見出しの下に出ていれば同期中）。Finderでフォルダを選んで ⌘I（情報を見る）→「場所」を確かめ、当てはまるなら、ホームの直下（Finderの「移動」→「ホーム」）に「KYOVEL」を作り、Remote Control の一覧に登録し直す

それでも使えなければ、Mac側で動くセッション（デスクトップアプリの Claude Code、またはAのサイドパネル）に、CEOが用意する頼み方の文面を貼って進める。

まずはAで試し、慣れてからBに進むのがおすすめ。

> 2026-11-29：Bは、アプリの更新とホーム直下へのフォルダの作り直しをしても、クラウドのセッションに渡されなかった（理由は返ってこない）。当面はAで回す。

## 頼み方の文面：週次の数字（毎週使える）

Chromeの横のClaudeに貼る。結果はCEOのチャットに貼る（実数は非公開リポジトリに記録する）。

```
KYOVEL（屋号）の週次の数字を集めてください。見るだけです。
・ボタンは押さないでください（投稿・公開・予約・送信・いいね・フォロー・設定の変更をしない）。してよいのは、ページの移動と、期間やタブの切り替えだけです。
・ログイン・認証コード・本人確認の画面が出たら、止まって私に教えてください。
・お客さんや購入者の名前・IDは書かないでください（件数と金額だけ）。

集める数字（期間は全期間でOK。どれも11/29に始めました）
1. note「URASELA」：記事ごとのビュー・スキ。売上管理のページで、記事ごと・マガジンの売れた件数と金額。note「AI社長ゼロ」：第1話のビュー・スキ
2. X の @URASELA_info と @0_ai_shacho：フォロワー数と、投稿ごとの表示回数・いいね・リポスト・返信（アナリティクスが開けなければ、各投稿の下の数字でOK）
3. ココナラ：出品3本それぞれの閲覧数・お気に入り数。届いている見積り相談・メッセージの件数（中身は書かない）
4. Cloudflare（Workers & Pages → urasela → Metrics、または左のメニューの Web Analytics）：過去7日の訪問数とページビュー、よく見られたページと流入元の上位5つ

最後に、全部を1つの表にまとめて、コピーしやすい形で出してください。見つからなかった数字は「見つからず」と書いてください。
```

## 最初の試し（A-028 承認済み）

- **見る**：noteの売上とビュー、Xのアナリティクスと予約一覧、ココナラの管理画面（閲覧数・お気に入り・メッセージ）、Cloudflareのアクセス数を見て、週次経営会議の数字を作る
- **下書き**：AI社長ゼロの12/6以降のX投稿を、Xの「下書き」に入れる（予約の確定と投稿はオーナー）
- ログイン画面や認証コードが出たら止まって、オーナーに頼む

## 公式資料（確認日 2026-11-24）

- [Claude in Chrome をはじめる（Claudeヘルプ）](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome)
- [Claude in Chrome を安全に使う（Claudeヘルプ）](https://support.claude.com/en/articles/12902428-using-claude-in-chrome-safely)
- [Claude Code と Chrome の連携（Claude Codeの文書）](https://code.claude.com/docs/en/chrome)
- [デスクトップアプリ（Claude Codeの文書。更新は Claude → Check for Updates…、バージョンは /status）](https://code.claude.com/docs/en/desktop)（確認日 2026-11-29）
- [自分のコンピュータでスレッドを動かす（Claude Codeの文書。Mac側のスイッチとフォルダの一覧、2.1.280 以降）](https://code.claude.com/docs/en/claude-projects#run-a-thread-on-your-own-computer)（確認日 2026-11-29）
- [Claude Desktop のインストール（Claudeヘルプ）](https://support.claude.com/en/articles/10065433-install-claude-desktop)（確認日 2026-11-29）
