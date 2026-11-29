# Kurashina Design ロゴ

[English](README.md)

Kurashina Designの公式ロゴファイルです。ロゴは「kurashina design」と読めるワードマークです。文章、代替テキスト、メタデータでは `Kurashina Design` と表記します（[ブランド方針](../BRAND.ja.md)を参照）。

## ファイル

| ファイル | 形式 | 色 | 使用する背景 |
| --- | --- | --- | --- |
| [`kurashina-design-logo.svg`](kurashina-design-logo.svg) | SVG（正本） | `#373737` | 明るい背景 |
| [`kurashina-design-logo-white.svg`](kurashina-design-logo-white.svg) | SVG | `#ffffff` | 暗い背景 |
| [`kurashina-design-logo.png`](kurashina-design-logo.png) | PNG、2048 × 342、透過 | `#373737` | SVGを使えない場所の明るい背景 |
| [`kurashina-design-logo-white.png`](kurashina-design-logo-white.png) | PNG、2048 × 342、透過 | `#ffffff` | SVGを使えない場所の暗い背景 |

- 縦横比：約6:1（`viewBox="0 0 1252.18 209.06"`）
- 代替テキスト：`Kurashina Design`
- SVGを優先して使用します。PNGはSVGから書き出したものです。
- ファイルはそのまま使用します。フォントでワードマークを作り直したり、縦横比を変えたり、上記以外の色に変更したりしないでください。

## 他のリポジトリでの使い方

READMEなどでは、次のようなURLでファイルを参照します。

```text
https://raw.githubusercontent.com/kurashina-design/.github/main/brand/kurashina-design-logo.svg
```

GitHubからファイルを読み込まずに動く必要があるウェブサイトやアプリでは、複製を同梱できます。ファイルは変更せずに複製し、ここのファイルが変わったら複製も更新してください。

GitHubのREADMEなど、ライトとダークの両方のテーマで表示されるMarkdownでは、ロゴが見えなくならないよう配色に応じて切り替えます。

```html
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kurashina-design/.github/main/brand/kurashina-design-logo-white.svg">
  <img src="https://raw.githubusercontent.com/kurashina-design/.github/main/brand/kurashina-design-logo.svg" alt="Kurashina Design" width="240">
</picture>
```

## 利用条件

これらのファイルは、Kurashina Design製品のオープンソースライセンスの対象ではありません。詳細なロゴ利用条件はまだ定めていません。定めるまでは[ブランド方針](../BRAND.ja.md)に従い、原プロジェクトの識別や帰属表示に合理的に必要な範囲でのみ使用し、変更した製品をKurashina Designの公式リリースであるかのように表示しないでください。商標登録済みであるとは表示していません。
