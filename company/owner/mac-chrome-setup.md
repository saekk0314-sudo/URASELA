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
2. 設定 → Claude Code → Remote Control で、作業用のフォルダを1つ選ぶ（おすすめ：ホームの直下に作った「KYOVEL」フォルダ。ホームフォルダそのものは選べない。iCloudで同期している「デスクトップ」「書類」の中は避ける）
3. CEOに「つないだ」と送る → こちらから接続をお願いする画面がMacに出るので、許可する
4. Macとアプリが起動している間だけ、CEOがMacのブラウザを使える。終わったら、アプリから接続を切れる

### つながらないとき（2026-11-29 に実際に起きた）

CEOの側で「フォルダは一覧にあるが、Macがクラウドのセッションに渡していない（理由は返ってこない）」と出ることがある。よくある原因は次の2つ。**原因は確実ではないので、直しても使えないことがある。**

1. **アプリが古い** → メニューバーの「Claude」→「Check for Updates…」で更新し、アプリを開き直す（起動時にも自動で更新される）
2. **フォルダの場所** → ホームフォルダ直下の「.」で始まる隠しフォルダの中と、「ライブラリ」の中は使えない。iCloud Drive の中も、Macの中ではライブラリの中に置かれている。iCloudの「デスクトップと書類フォルダ」を同期していると、デスクトップと書類もiCloud Driveに置かれる（Finderの左の列で「iCloud」の見出しの下に出ていれば同期中）。Finderでフォルダを選んで ⌘I（情報を見る）→「場所」を確かめ、当てはまるなら、ホームの直下（Finderの「移動」→「ホーム」）に「KYOVEL」を作り、Remote Control の一覧に登録し直す

それでも使えなければ、Mac側で動くセッション（デスクトップアプリの Claude Code、またはAのサイドパネル）に、CEOが用意する頼み方の文面を貼って進める。

まずはAで試し、慣れてからBに進むのがおすすめ。

## 最初の試し（A-028 承認済み）

- **見る**：noteの売上とビュー、Xのアナリティクスと予約一覧、ココナラの管理画面（閲覧数・お気に入り・メッセージ）、Cloudflareのアクセス数を見て、週次経営会議の数字を作る
- **下書き**：AI社長ゼロの12/6以降のX投稿を、Xの「下書き」に入れる（予約の確定と投稿はオーナー）
- ログイン画面や認証コードが出たら止まって、オーナーに頼む

## 公式資料（確認日 2026-11-24）

- [Claude in Chrome をはじめる（Claudeヘルプ）](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome)
- [Claude in Chrome を安全に使う（Claudeヘルプ）](https://support.claude.com/en/articles/12902428-using-claude-in-chrome-safely)
- [Claude Code と Chrome の連携（Claude Codeの文書）](https://code.claude.com/docs/en/chrome)
- [デスクトップアプリ（Claude Codeの文書。更新は Claude → Check for Updates…）](https://code.claude.com/docs/en/desktop)（確認日 2026-11-29）
- [Claude Desktop のインストール（Claudeヘルプ）](https://support.claude.com/en/articles/10065433-install-claude-desktop)（確認日 2026-11-29）
