# SnowLeaf Design System

ブログ UI の見た目・インタラクションの単一ソース。実装は `styles/globals.css` の `@theme` とコンポーネントクラス。見本は `/design`。

## 方針

- ブランドは緑。紫・クリーム・新聞風レイアウトは使わない
- 角は基本スクエア寄り（過度な pill / 多層シャドウは避ける）
- カードは「操作の入れ物」以外では増やさない
- 色・ホバーはハードコードせずトークン経由
- UI は DS クラスを使う（utility で色を直書きしない）

## カラー

| トークン | 値 | 用途 |
|---|---|---|
| `--color-bg` | `#f2f7f4` | ページ背景 |
| `--color-paper` | `#ffffff` | 記事・パネル白面 |
| `--color-paper-soft` | `#f7faf8` | コメント行など薄い面 |
| `--color-text` | `#1a2e22` | 本文 |
| `--color-muted` | `#6b7c72` | 補足文 |
| `--color-faint` | `#b1b1b1` | 日付など最弱 |
| `--color-line` | `#e0e5e1` | 罫線・入力枠 |
| `--color-line-strong` | `#e9e9e9` | タグ枠などやや濃い線 |
| `--color-accent` | `#208f4f` | ブランド・リンク強調・outline 枠 |
| `--color-accent-hover` | `#127a40` | solid ボタン hover |
| `--color-accent-soft` | `#edf7f1` | note / success 背景 |
| `--color-accent-soft-border` | `#c5e6d1` | soft 面の枠 |
| `--color-danger` | `#b42318` | エラー文字 |
| `--color-danger-soft` | `#fef2f2` | エラー背景 |
| `--color-on-accent` | `#ffffff` | 緑塗り上の文字 |

## エレベーション

| トークン | 用途 |
|---|---|
| `--shadow-card` | 記事・目次カード |

## 半径

| トークン | 値 | 用途 |
|---|---|---|
| `--radius-sm` | `0.5rem` | シェアボタンなど |
| `--radius-md` | `0.75rem` | Comment Policy など |

## タイポ

- フォント: `--font-sans`（Avenir / Hiragino 系、ネットワーク読込なし）
- 基準: `html` 16px（480px 以下は 14px）
- 本文行間: 1.6〜2.0（記事本文は長め）

## コンポーネント

### Outline ボタン `.sl-btn.sl-btn--outline`

- 通常: 緑枠・緑文字・白地（字重は継承、太字にしない）
- hover: 緑塗り・白文字（`--color-accent` / `--color-on-accent`）
- サイズ: 高さ `3rem`、幅 `8rem`
- 用途: ページネーション「前へ / 次へ」
- 互換: `.box-link` は同じ見た目のエイリアス

### Solid ボタン `.sl-btn.sl-btn--solid`

- 通常: 緑塗り・白文字・`font-weight: 600`
- hover: `--color-accent-hover`
- 用途: コメント投稿

### Chip `.sl-chip`

- 通常: `--color-line-strong` 枠・`--color-text`・白地
- hover: accent 枠・accent 文字（塗りつぶさない）
- 用途: タグ（`TagCard`）

### Panel `.sl-panel`

- 白地・`--color-line` 枠・`--radius-md`
- 用途: Comment Policy

## Navigation

複数セクション（ご飯／他趣味／制作物など）を増やすときのルール。ヘッダーに方針プレビューあり（ローカル確認用）。

- セクションは別ルートにする（トップ内タブは使わない）
- 想定リンク: 飯ログ / 趣味ログ / 制作物 / About（当面 2〜4、制作物は個人作品への入口）
- **PC**: ハンバーガーにしない。ロゴ＋テキストリンク横並び
- **モバイルのみ**: ハンバーガー／ドロワー
- アクティブ表示は accent の下線または文字色のみ（pill だらけにしない）
- 制作物は自サイト内ページでも、外部ポートフォリオへのリンクでも可（開き方は実装時に決める）

## 目次（記事詳細）

- **PC（2カラム）**: 見出しがなくても右レールに目次枠を出し、中身は「目次なし」
- **1カラム**: 見出しがなければ目次自体を出さない（従来どおり）

## やってはいけないこと

- コンポーネント色を `#208f4f` / `#e9e9e9` など直書きする
- outline と chip の hover 言語を混ぜる（chip を緑塗りにしない）
- SNS ブランド色（X / Facebook）以外で黒塗りボタンを増やす
- DS クラスがあるのに utility で見た目を別定義する

## Works (`/works`)

- 公開制作物は `src/lib/works.ts` に静的に定義する。GitHub API への実行時アクセスは行わない。
- 角のない白地・細い枠で、サイトへの導線とソースコードへの導線を分ける。
- 1 作品 1 行の全幅カード。PC は左に説明・右に実画面、767px 以下は縦積み。画像を用意できない作品はテキストのみ。
- 技術タグは各技術のブランドをイメージした淡色を使用する（ポートフォリオ専用の配色）。非インタラクティブなため hover は付けない。
- プレビュー画像は公開画面または外部サービスに未接続のローカル開発画面を WebP 化し、`public/works/` に配置する。開発画面はキャプションで区別し、非公開データは含めない。
- サイト・GitHubへのリンクは文字ラベルとインライン SVG アイコンで表示する。
- 非公開リポジトリは URL を埋め込まず、「ソース非公開」と明記する。
