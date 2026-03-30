# ogp-gen

ブログ記事タイトルからOGP画像（1200×630px PNG）を生成するCLIツール。

## 特徴

- Satori + Sharp によるOGP画像生成
- 2つのレンダリングモード
  - **ブラウザモード**（デフォルト）: Playwright で3Dパースペクティブ付きカードを描画
  - **軽量モード**: Resvg でブラウザ不要の高速レンダリング
- 日本語対応（Noto Sans JP）
- サブタイトル、タグ、ブログ名のカスタマイズ

## セットアップ

```bash
npm install
npx playwright install chromium  # ブラウザモード使用時のみ
```

または Make を使用:

```bash
make setup
```

## 使い方

### npx でインストールせずに実行

```bash
npx github:tro3373/ogp-gen "記事タイトル"
```

### ローカルで実行

```bash
node generate-ogp.mjs "記事タイトル" [output.png] [options]
```

### オプション

| フラグ | 説明 | デフォルト |
|--------|------|-----------|
| `--subtitle` | サブタイトル | なし |
| `--tags` | カンマ区切りのタグ | なし |
| `--blog-name` | ブログ名（フッターに表示） | なし |
| `--lightweight` | 軽量モード（ブラウザ不要） | false |
| `-h, --help` | ヘルプ表示 | - |

### 例

```bash
# 基本
node generate-ogp.mjs "OGP画像を自動生成する"

# フルオプション
node generate-ogp.mjs "OGP画像を自動生成する" out/my-ogp.png \
  --subtitle "Satori + Playwright で実現" \
  --tags "OGP,Node.js,CLI" \
  --blog-name "My Tech Blog"

# 軽量モード（Playwright 不要）
node generate-ogp.mjs "OGP画像を自動生成する" --lightweight
```

### Make コマンド

```bash
make help            # ヘルプ表示
make generate title="タイトル" subtitle="サブタイトル" tags="tag1,tag2" blog="ブログ名"
make generate-light title="タイトル"   # 軽量モード
make gen-example     # サンプル画像生成
make clean           # 生成画像を削除
```

## テスト

```bash
npm test
# または
make test
```

## 技術スタック

- [Satori](https://github.com/vercel/satori) - JSXオブジェクトからSVGを生成
- [Playwright](https://playwright.dev/) - ブラウザレンダリング
- [@resvg/resvg-js](https://github.com/niconiconainu/resvg-js) - 軽量SVGラスタライズ
- [Sharp](https://sharp.pixelplumbing.com/) - 画像処理・PNG出力
- [Vitest](https://vitest.dev/) - テスト

## ライセンス

MIT
